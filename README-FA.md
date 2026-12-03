# ChunkVoice AI v0.4.0 — سرویس AI روی Railway

## اصلاح مهم خطای نسخه 0.3.0

در نسخه قبلی، `PlayerVoiceSession.onTranscript()` به `this.owner.pluginSocket` دسترسی داشت، در حالی که `PlayerVoiceSession` فیلد `pluginSocket` دارد و اصلاً `owner` ندارد. همین باعث `TypeError` و Crash شدن Node بعد از اولین متن Gemini می‌شد. در v0.4.0 این ارجاع اصلاح شده و `safeSend` نیز برای WebSocket بسته/خالی مقاوم‌تر است.

## تغییرات v0.4.0

- رفع Crash مربوط به `this.owner.pluginSocket`.
- متن‌های interim همچنان برای نمایش زنده ارسال می‌شوند، اما فقط متن نهایی Gemini می‌تواند عملیات حذف بلاک را فعال کند؛ این کار جلوی حذف ناشی از حدس موقت ASR مثل تبدیل اشتباه یک تکه جمله به `stone` را می‌گیرد.
- ارسال نام بازیکن و متن جمله همراه رخداد `block_hit`.
- شناسایی تمام Materialهای بلاکی‌ای که پلاگین Paper 1.20.4 به Gateway می‌فرستد: نام انگلیسی هر Material به‌صورت خودکار از شناسه Bukkit ساخته می‌شود.
- تولید alias فارسی و فینگلیش برای ترکیب‌هایی که اجزای آن‌ها در فرهنگ داخلی وجود دارد، همراه aliasهای دستی در `block-aliases.json`.
- پوشش اضافه برای Tuff، Polished Tuff، Chiseled Tuff، Tuff Bricks، Mud، Mud Bricks، انواع Copper و Deepslate.
- واژه‌نامه Gemini متعادل‌تر شده تا بیش از حد روی Stone متمرکز نباشد.
- ۲۲ تست matcher برای انگلیسی، فارسی، فینگلیش، Tuff و نمونه‌های منفی.

## Deploy روی Railway

1. فایل ZIP را Extract کن.
2. محتویات پوشه `ChunkVoiceAI-Railway-v0.4.0` را جایگزین سورس Repository متصل به Railway کن.
3. Commit و Push انجام بده تا Railway Deploy کند.
4. متغیرهای فعلی را حفظ کن:

```env
PORT=8080
WS_PATH=/voice
PLUGIN_SHARED_SECRET=همان_رمز_مشترک_فعلی
GEMINI_API_KEY_1=
GEMINI_API_KEY_2=
GEMINI_API_KEY_3=
GEMINI_API_KEY_4=
GEMINI_MODEL=models/gemini-3.5-transcribe-live
GEMINI_LANGUAGE_CODES=fa-IR,en-US
GEMINI_VAD_SILENCE_MS=280
MAX_VOICE_SESSIONS=12
LOG_TRANSCRIPTS=false
```

کلیدهای Gemini و `PLUGIN_SHARED_SECRET` را در چت یا Repository عمومی قرار نده.

## تست محلی Gateway

با Node.js 20 یا جدیدتر:

```bash
npm install
npm test
npm start
```

## افزودن نام فارسی یا فینگلیش یک بلاک خاص

فایل `block-aliases.json` را ویرایش کن. قالب آن یک JSON object است که کلید، شکل گفتاری و مقدار، شناسه Materialهای Bukkit است. نمونه:

```json
{
  "اسم فارسی یا فینگلیش": ["TUFF"],
  "شکل گفتاری دیگر": ["POLISHED_TUFF", "TUFF_BRICKS"]
}
```

شناسه‌ها باید دقیقاً نام Material در Bukkit باشند. نام انگلیسی تمام Materialهای بلاکی بدون این فایل هم به‌صورت خودکار پوشش داده می‌شود.

## محدودیت دقت گفتار

تشخیص گفتار فارسی/فینگلیش به خروجی Gemini وابسته است. واژه‌نامه و matcher، متن تشخیص‌داده‌شده را به Material تبدیل می‌کنند؛ آن‌ها نمی‌توانند اشتباه خود مدل گفتار را به‌طور قطعی اصلاح کنند. در v0.4.0 فقط متن نهایی برای حذف استفاده می‌شود تا حدس‌های موقت سبب حذف اشتباه نشوند.
