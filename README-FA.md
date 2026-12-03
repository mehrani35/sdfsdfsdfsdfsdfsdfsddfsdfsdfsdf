# ChunkVoice AI v0.3.0 — سرویس Railway

این سرویس صدای هر بازیکنِ رضایت‌داده را از پلاگین Paper دریافت می‌کند، با Gemini Live به متن زنده تبدیل می‌کند، متن را به پلاگین برمی‌گرداند تا در BossBar نمایش داده شود و نام بلاک‌ها را با واژه‌نامه فارسی/فینگلیش/انگلیسی تطبیق می‌دهد.

## تغییرات v0.3.0

- متن‌های موقت و نهایی به‌صورت پیام `transcript` به پلاگین برگردانده می‌شوند؛ بنابراین BossBar حتی مکالمه‌هایی را که نام بلاک ندارند نشان می‌دهد.
- واژه‌نامه سفارشی Gemini به ۱۰۰ عبارت منتخب و متعادل محدود شده تا اسم Stone نسبت به بقیه اصطلاحات بیش از حد وزن نگیرد. خود matcher همچنان aliasهای بیشتری از این فهرست را می‌شناسد.
- واژه‌نامه فینگلیش برای واژه‌های رایج Minecraft بزرگ‌تر شده است: `sang/sange/sangam/sangaro`، `khak/khaak/khake/khako`، `geras/gras`، `gelas`، `kabeleston`، `daymond/daimond` و موارد دیگر.
- پسوندهای رایج فارسی و فینگلیش وقتی ریشهٔ واژه دقیقاً در واژه‌نامه باشد، نرمال می‌شوند؛ تطبیق زیررشته‌ای آزاد انجام نمی‌شود.
- ۱۳ تست خودکار برای تطبیق واژگان و جلوگیری از مثبت کاذب اضافه شده است.

## Deploy روی Railway

1. محتوای این پوشه را در Repository سرویس Railway جایگزین کن و Push بزن.
2. Railway باید `npm start` را اجرا کند.
3. در Railway → Variables این متغیرها را تنظیم کن (کلیدهای فعلی را حفظ کن):

```env
PLUGIN_SHARED_SECRET=یک_رمز_تصادفی_قوی
GEMINI_API_KEY_1=کلید_اول
GEMINI_API_KEY_2=کلید_دوم
GEMINI_API_KEY_3=کلید_سوم
GEMINI_API_KEY_4=کلید_چهارم
GEMINI_MODEL=models/gemini-3.5-transcribe-live
GEMINI_LANGUAGE_CODES=fa-IR,en-US
GEMINI_VAD_SILENCE_MS=280
MAX_VOICE_SESSIONS=12
LOG_TRANSCRIPTS=false
```

`PLUGIN_SHARED_SECRET` باید با `gateway-token` در فایل config پلاگین برابر باشد. کلیدها و رمز را داخل Repository عمومی نگذار.

4. پس از Deploy، Health check را باز کن: `https://YOUR-RAILWAY-DOMAIN/health`
5. مطمئن شو سرویس Ready است و سپس روی سرور Paper `/chunkvoice on` را اجرا کن.

## فینگلیش و واژه‌نامه

Matcher فقط با مرز کلمه و عبارت کار می‌کند. پسوندهای شناخته‌شده فقط وقتی حذف می‌شوند که ریشه دقیقاً در واژه‌نامه وجود داشته باشد؛ برای نمونه `sangaro` به `sang` و `khake` به `khak` برمی‌گردد، اما `sangin` نباید Stone شناخته شود.

فهرست را می‌توان در `block-aliases.json` توسعه داد. توجه کن که `block-aliases.json` برای تطبیق محلی استفاده می‌شود و مستقل از واژه‌نامه ۱۰۰ عبارتی Gemini است؛ بنابراین حتی aliasهایی که در custom vocabulary نیستند، پس از رونویسی متن توسط matcher بررسی می‌شوند. هر کلید، یک شکل گفتاری است و مقدار آن فهرست شناسه‌های Material در Minecraft 1.20.4 است. برای Diamond از `*DIAMOND_FAMILY*` استفاده شده است تا تمام Materialهایی که نامشان DIAMOND دارد هدف بگیرند.

## تست محلی

با Node.js 20 یا جدیدتر:

```bash
npm install
npm test
npm start
```

## نکات مهم

- هر بازیکن نشست مستقل دارد؛ فقط صدای بازیکنِ consented پردازش می‌شود.
- متن زنده برای نمایش در BossBar به همان پلاگین برگردانده می‌شود؛ در این پروژه متن در دیتابیس ذخیره نمی‌شود.
- `LOG_TRANSCRIPTS=false` متن کامل را در لاگ Railway چاپ نمی‌کند.
- دقت تبدیل گفتار فینگلیش وابسته به ASR است. واژه‌نامه، spelling variationهای متداول را پوشش می‌دهد ولی اگر خود Gemini کلمه را کاملاً غلط بشنود، BossBar متن شنیده‌شده را آشکار می‌کند تا alias درست اضافه شود.
- چهار API Key در یک پروژه سهمیه پروژه را چهار برابر نمی‌کنند.
