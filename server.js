import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileMatcher, findMatches, normalizeText, defaultAliases } from './matcher.js';
import WebSocket, { WebSocketServer } from 'ws';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8080);
const PATH = process.env.WS_PATH || '/voice';
const MODEL = process.env.GEMINI_MODEL || 'models/gemini-3.5-transcribe-live';
const LANGUAGE_CODES = (process.env.GEMINI_LANGUAGE_CODES || 'fa-IR,en-US')
  .split(',').map(value => value.trim()).filter(Boolean);
const DEFAULT_CUSTOM_VOCABULARY = [
  'stone', 'dirt', 'grass block', 'sand', 'gravel', 'glass',
  'cobblestone', 'tuff', 'polished tuff', 'tuff bricks', 'deepslate', 'diamond',
  'diamond ore', 'deepslate diamond ore', 'diamond block', 'iron ore', 'gold ore', 'copper ore',
  'coal ore', 'emerald ore', 'lapis lazuli', 'redstone ore', 'obsidian', 'netherrack',
  'bedrock', 'bricks', 'clay', 'ice', 'blue ice', 'sandstone',
  'basalt', 'magma block', 'end stone', 'mud', 'mud bricks', 'calcite',
  'dripstone', 'soul sand', 'packed ice', 'سنگ', 'خاک', 'شن',
  'ریگ', 'چمن', 'علف', 'شیشه', 'قلوه سنگ', 'تاف',
  'تاف صیقلی', 'دایمند', 'دایموند', 'الماس', 'آهن', 'طلا',
  'زغال', 'زمرد', 'لاپیس', 'رداستون', 'کوارتز', 'بازالت',
  'ماگما', 'گلو استون', 'یخ آبی', 'چوب', 'آجر', 'گرانیت',
  'دیوریت', 'آندزیت', 'کلسیت', 'گل', 'سنگ معدن', 'sang',
  'sange', 'khak', 'khaak', 'shen', 'riig',
  'chaman', 'alaf', 'shishe', 'taaf', 'toof', 'daymond',
  'almas', 'ahan', 'tala', 'zoghal', 'zomorod', 'lapis',
  'redstone', 'koartz', 'bazalt', 'choob', 'ajor', 'gel',
  'yakh', 'barf'
];
const CUSTOM_VOCABULARY = (process.env.GEMINI_CUSTOM_VOCABULARY || DEFAULT_CUSTOM_VOCABULARY.join('|'))
  .split('|').map(value => value.trim()).filter(Boolean).slice(0, 100); // best-practice cap for recognition bias
const rawVadSilenceMs = Number(process.env.GEMINI_VAD_SILENCE_MS || 280);
const VAD_SILENCE_MS = Number.isFinite(rawVadSilenceMs)
  ? Math.max(180, Math.min(1200, rawVadSilenceMs))
  : 280;
const SHARED_SECRET = process.env.PLUGIN_SHARED_SECRET || '';
const MAX_CLIENTS = Number(process.env.MAX_VOICE_SESSIONS || 12);
const LOG_TRANSCRIPTS = String(process.env.LOG_TRANSCRIPTS || 'false').toLowerCase() === 'true';
const KEYS = [
  process.env.GEMINI_API_KEY_1,
  process.env.GEMINI_API_KEY_2,
  process.env.GEMINI_API_KEY_3,
  process.env.GEMINI_API_KEY_4,
].map(v => (v || '').trim()).filter(Boolean);

function loadAliases() {
  const file = path.join(__dirname, 'block-aliases.json');
  try {
    const custom = JSON.parse(fs.readFileSync(file, 'utf8'));
    return { ...defaultAliases, ...custom };
  } catch (error) {
    console.warn('[aliases] block-aliases.json could not be loaded; using built-in aliases:', error.message);
    return defaultAliases;
  }
}
const ALIASES = loadAliases();


function safeSend(ws, payload) {
  if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(payload));
}

function timingSafeSecretMatch(headerValue) {
  if (!SHARED_SECRET || !headerValue) return false;
  const expected = Buffer.from(`Bearer ${SHARED_SECRET}`);
  const actual = Buffer.from(headerValue);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

let keyCursor = 0;
function nextApiKey() {
  if (KEYS.length === 0) return null;
  const key = KEYS[keyCursor % KEYS.length];
  keyCursor += 1;
  return key;
}

class GeminiTranscriber {
  constructor(owner) {
    this.owner = owner;
    this.gemini = null;
    this.ready = false;
    this.closed = false;
    this.reconnectTimer = null;
    this.pending = [];
    this.retryCount = 0;
    this.sessionStartedAt = 0;
  }

  connect() {
    if (this.closed || this.gemini || !KEYS.length) return;
    const key = nextApiKey();
    if (!key) return;
    const endpoint = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${encodeURIComponent(key)}`;
    const ws = new WebSocket(endpoint, { perMessageDeflate: false, handshakeTimeout: 15000 });
    this.gemini = ws;
    this.ready = false;

    ws.on('open', () => {
      this.sessionStartedAt = Date.now();
      ws.send(JSON.stringify({
        setup: {
          model: MODEL,
          generationConfig: { responseModalities: ['TEXT'] },
          realtimeInputConfig: {
            automaticActivityDetection: {
              startOfSpeechSensitivity: 'START_SENSITIVITY_HIGH',
              endOfSpeechSensitivity: 'END_SENSITIVITY_HIGH',
              prefixPaddingMs: 80,
              silenceDurationMs: VAD_SILENCE_MS
            }
          },
          inputAudioTranscription: {
            mode: 'VERBATIM',
            languageCodes: LANGUAGE_CODES,
            customVocabulary: CUSTOM_VOCABULARY
          }
        }
      }));
    });

    ws.on('message', raw => {
      let message;
      try { message = JSON.parse(raw.toString()); }
      catch { return; }

      if (message.setupComplete) {
        this.ready = true;
        this.retryCount = 0;
        this.flushPending();
        console.log(`[gemini] transcription session ready for ${this.owner.playerName}`);
        safeSend(this.owner.pluginSocket, { type: 'status', status: 'gemini_ready' });
        return;
      }

      if (message.error) {
        const detail = message.error.message || JSON.stringify(message.error);
        console.warn(`[gemini] API error for ${this.owner.playerName}: ${detail}`);
        this.rotateAndReconnect();
        return;
      }

      const serverContent = message.serverContent;
      const interimText = serverContent?.interimInputTranscription?.text;
      if (typeof interimText === 'string' && interimText.trim()) {
        this.owner.onTranscript(interimText.trim(), false);
      }

      const finalText = serverContent?.inputTranscription?.text;
      if (typeof finalText === 'string' && finalText.trim()) {
        this.owner.onTranscript(finalText.trim(), true);
      }
    });

    ws.on('error', error => {
      console.warn(`[gemini] connection error for ${this.owner.playerName}: ${error.message}`);
    });

    ws.on('close', (code, reason) => {
      if (this.gemini === ws) this.gemini = null;
      this.ready = false;
      if (!this.closed) {
        const message = reason?.toString() || '';
        console.warn(`[gemini] session closed for ${this.owner.playerName}: ${code} ${message}`);
        this.scheduleReconnect();
      }
    });
  }

  pushAudio(buffer) {
    if (this.closed) return;
    if (!this.gemini) this.connect();
    if (this.pending.length >= 100) this.pending.shift();
    this.pending.push(Buffer.from(buffer));
    this.flushPending();
  }

  flushPending() {
    if (!this.ready || !this.gemini || this.gemini.readyState !== WebSocket.OPEN) return;
    while (this.pending.length && this.gemini?.readyState === WebSocket.OPEN) {
      const pcm = this.pending.shift();
      this.gemini.send(JSON.stringify({
        realtimeInput: {
          audio: {
            mimeType: 'audio/pcm;rate=16000',
            data: pcm.toString('base64')
          }
        }
      }));
    }
  }

  rotateAndReconnect() {
    if (this.gemini && this.gemini.readyState < WebSocket.CLOSING) {
      this.gemini.close(1012, 'rotate API key');
    }
    this.gemini = null;
    this.ready = false;
    this.retryCount += 1;
    this.scheduleReconnect(300 + (this.retryCount * 700));
  }

  scheduleReconnect(delay) {
    if (this.closed || this.reconnectTimer) return;
    const wait = delay ?? Math.min(15000, 1000 * (2 ** Math.min(this.retryCount, 4)));
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, wait);
  }

  close() {
    this.closed = true;
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.pending = [];
    if (this.gemini) {
      try { this.gemini.close(1000, 'plugin session ended'); } catch { }
    }
    this.gemini = null;
  }
}

class PlayerVoiceSession {
  constructor(pluginSocket) {
    this.pluginSocket = pluginSocket;
    this.playerId = '';
    this.playerName = 'unknown';
    this.materials = [];
    this.matcher = null;
    this.transcriber = null;
    this.started = false;
    this.turnMatchedMaterials = new Set();
    this.lastFinalHash = '';
    this.lastFinalAt = 0;
    this.lastTranscriptSent = '';
    this.turnResetTimer = null;
  }

  start(payload) {
    if (this.started) return;
    this.started = true;
    this.playerId = String(payload.playerId || '');
    this.playerName = String(payload.playerName || this.playerId || 'unknown').slice(0, 48);
    this.materials = Array.isArray(payload.blocks)
      ? payload.blocks.filter(value => typeof value === 'string' && /^[A-Z0-9_]+$/.test(value))
      : [];
    this.matcher = compileMatcher(this.materials, ALIASES);

    if (!this.playerId || this.materials.length === 0) {
      safeSend(this.pluginSocket, { type: 'error', message: 'Player metadata or block registry missing.' });
      this.pluginSocket.close(1008, 'bad start metadata');
      return;
    }
    if (!KEYS.length) {
      safeSend(this.pluginSocket, { type: 'error', message: 'No Gemini API keys configured on Railway.' });
      this.pluginSocket.close(1011, 'Gemini keys missing');
      return;
    }

    this.transcriber = new GeminiTranscriber(this);
    this.transcriber.connect();
    console.log(`[voice] player session started: ${this.playerName} (${this.playerId}), ${this.materials.length} block types`);
    safeSend(this.pluginSocket, { type: 'status', status: 'listening' });
  }

  onTranscript(text, isFinal = false) {
    const normalized = normalizeText(text);
    if (!normalized) return;

    const now = Date.now();
    const displayText = String(text).replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 280);
    if (displayText && (displayText !== this.lastTranscriptSent || isFinal)) {
      safeSend(this.pluginSocket, { type: 'transcript', playerName: this.playerName, text: displayText, final: Boolean(isFinal) });
      this.lastTranscriptSent = isFinal ? '' : displayText;
    }
    // Interim hypotheses are display-only. Matching them caused transient ASR
    // guesses (often 'stone') to trigger destructive changes before Gemini corrected
    // the sentence. Only stable final transcriptions may trigger block changes.
    if (!isFinal) return;

    const hash = crypto.createHash('sha1').update(normalized).digest('hex');
    if (hash === this.lastFinalHash && now - this.lastFinalAt < 1600) return;
    this.lastFinalHash = hash;
    this.lastFinalAt = now;

    const matches = findMatches(text, this.matcher);
    const freshMatches = matches.filter(material => !this.turnMatchedMaterials.has(material));
    for (const material of freshMatches) this.turnMatchedMaterials.add(material);

    if (freshMatches.length) {
      const kind = isFinal ? 'final' : 'interim';
      if (LOG_TRANSCRIPTS) {
        console.log(`[match:${kind}] ${this.playerName}: "${text.slice(0, 180)}" -> ${freshMatches.join(', ')}`);
      } else {
        console.log(`[match:${kind}] ${this.playerName}: ${freshMatches.join(', ')}`);
      }
      safeSend(this.pluginSocket, { type: 'block_hit', playerName: this.playerName, playerId: this.playerId, transcript: displayText, materials: freshMatches });
    }

    // Keep one trigger per Material during this final utterance, then reset for the next utterance.
    if (isFinal) {
      if (this.turnResetTimer) clearTimeout(this.turnResetTimer);
      this.turnResetTimer = setTimeout(() => {
        this.turnMatchedMaterials.clear();
        this.turnResetTimer = null;
      }, 450);
      this.turnResetTimer.unref?.();
    }
  }

  pushAudio(buffer) {
    if (!this.started || !this.transcriber) return;
    this.transcriber.pushAudio(buffer);
  }

  close() {
    if (this.turnResetTimer) clearTimeout(this.turnResetTimer);
    this.turnResetTimer = null;
    if (this.transcriber) this.transcriber.close();
  }
}

const httpServer = http.createServer((request, response) => {
  const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  if (url.pathname === '/health' || url.pathname === '/') {
    const body = JSON.stringify({
      ok: true,
      service: 'chunkvoice-ai-gateway',
      model: MODEL,
      geminiKeysConfigured: KEYS.length,
      activeVoiceSessions: activeSessions.size
    });
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    response.end(body);
    return;
  }
  response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  response.end('Not found');
});

const wss = new WebSocketServer({ noServer: true, maxPayload: 256 * 1024, perMessageDeflate: false });
const activeSessions = new Set();

httpServer.on('upgrade', (request, socket, head) => {
  const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  if (url.pathname !== PATH) {
    socket.write('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }
  if (!timingSafeSecretMatch(request.headers.authorization)) {
    socket.write('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }
  if (activeSessions.size >= MAX_CLIENTS) {
    socket.write('HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }
  wss.handleUpgrade(request, socket, head, ws => wss.emit('connection', ws, request));
});

wss.on('connection', ws => {
  const session = new PlayerVoiceSession(ws);
  activeSessions.add(session);
  let started = false;

  ws.on('message', (data, isBinary) => {
    if (isBinary) {
      if (started) session.pushAudio(Buffer.from(data));
      return;
    }
    let payload;
    try { payload = JSON.parse(data.toString()); }
    catch { return; }
    if (payload.type === 'start' && !started) {
      started = true;
      session.start(payload);
    }
  });

  ws.on('close', () => {
    session.close();
    activeSessions.delete(session);
    console.log(`[voice] player session closed: ${session.playerName}`);
  });

  ws.on('error', error => {
    console.warn(`[voice] plugin websocket error: ${error.message}`);
  });
});

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`[http] ChunkVoice AI gateway listening on ${PORT}`);
  console.log(`[config] websocket path=${PATH}, model=${MODEL}, Gemini keys=${KEYS.length}, languages=${LANGUAGE_CODES.join(',')}, VAD silence=${VAD_SILENCE_MS}ms`);
  if (!SHARED_SECRET) console.warn('[security] PLUGIN_SHARED_SECRET is empty. Plugin connections will be rejected.');
  if (!KEYS.length) console.warn('[gemini] No GEMINI_API_KEY_1..4 variables are set.');
});

function shutdown() {
  for (const session of activeSessions) session.close();
  wss.close();
  httpServer.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
