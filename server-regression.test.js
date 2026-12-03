import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = fs.readFileSync(path.join(here, 'server.js'), 'utf8');

test('PlayerVoiceSession transcript callback uses its own pluginSocket (regression for v0.3 crash)', () => {
  const start = source.indexOf('class PlayerVoiceSession');
  const end = source.indexOf('\n  pushAudio(buffer)', start);
  assert.ok(start >= 0 && end > start, 'PlayerVoiceSession source region exists');
  const region = source.slice(start, end);
  assert.match(region, /safeSend\(this\.pluginSocket,\s*\{\s*type:\s*'transcript'/);
  assert.doesNotMatch(region, /this\.owner\.pluginSocket/);
});

test('interim transcription is forwarded but never invokes block matching', () => {
  const start = source.indexOf('  onTranscript(text, isFinal = false)');
  const end = source.indexOf('\n  pushAudio(buffer)', start);
  assert.ok(start >= 0 && end > start, 'onTranscript method exists');
  const method = source.slice(start, end);
  assert.match(method, /if\s*\(!isFinal\)\s*return;/);
  assert.ok(method.indexOf('if (!isFinal) return;') < method.indexOf('findMatches(text, this.matcher)'));
});
