# ChunkVoice AI – سرویس هوش مصنوعی Railway

این پروژه روی Railway اجرا می‌شود و فقط دو کار دارد:

1. دریافت صدای PCM بازیکن از پلاگین Minecraft.
2. تبدیل زنده صدا به متن با Gemini و پیدا کردن نام بلاک‌ها در هر جای متن.

هیچ‌وقت متن جمله را از نظر معنایی تفسیر نمی‌کند؛ اگر نام بلاک در متن نهایی تشخیص گفتار باشد، همان بلاک‌ها به پلاگین گزارش می‌شوند.

## Deploy

1. این پوشه را به‌عنوان یک پروژه جدا روی GitHub قرار بده.
2. در Railway یک سرویس جدید از همان Repository بساز.
3. Railway به‌صورت خودکار `npm start` را اجرا می‌کند.
4. در Variables این موارد را تنظیم کن. مقدار `PLUGIN_SHARED_SECRET` باید دقیقاً با `gateway-token` در config.yml پلاگین برابر باشد. توکن را با `openssl rand -hex 32` بساز و در هر دو جا وارد کن:

```env
PLUGIN_SHARED_SECRET=خروجی openssl rand -hex 32 که در config.yml پلاگین هم گذاشته‌ای
GEMINI_API_KEY_1=کلید اول Gemini
GEMINI_API_KEY_2=کلید دوم Gemini
GEMINI_API_KEY_3=کلید سوم Gemini
GEMINI_API_KEY_4=کلید چهارم Gemini
GEMINI_MODEL=models/gemini-3.5-transcribe-live
WS_PATH=/voice
MAX_VOICE_SESSIONS=12
LOG_TRANSCRIPTS=false
```

5. در Railway برای سرویس یک Public Domain بساز.
6. دامنه‌ای که Railway می‌دهد را در config.yml پلاگین بگذار:

```yaml
railway-url: "wss://YOUR-RAILWAY-DOMAIN.up.railway.app/voice"
```

برای Health Check:

```text
https://YOUR-RAILWAY-DOMAIN.up.railway.app/health
```

## تشخیص بلاک‌ها

پلاگین هنگام اتصال، فهرست کامل Materialهای بلاک سرور 1.20.4 را می‌فرستد؛ بنابراین نام انگلیسی تمام Materialهای بلاک موجود در سرور در matcher قابل شناسایی است.

مترادف‌های فارسی در `block-aliases.json` هستند و می‌توان آن‌ها را اضافه یا ویرایش کرد. قالب:

```json
{
  "اسم فارسی یا تلفظ": ["MATERIAL_NAME"],
  "دایمند": ["*DIAMOND_FAMILY*"]
}
```

`*DIAMOND_FAMILY*` تمام Materialهایی را انتخاب می‌کند که نامشان شامل `DIAMOND` باشد؛ در Paper 1.20.4 این شامل Diamond Ore، Deepslate Diamond Ore و Block of Diamond است.

تطبیق کلمات با مرز کلمه انجام می‌شود؛ مثلاً `stone bricks` ابتدا با نام چندکلمه‌ای خودش بررسی می‌شود تا `stone` داخل عبارت باعث انتخاب اشتباهی STONE نشود. نام‌ها بدون توجه به جایگاهشان در جمله بررسی می‌شوند.

## نکته‌های فنی

- Gemini Live Transcribe ورودی را به‌صورت PCM16 mono و 16 kHz می‌گیرد.
- سرویس برای هر اتصال بازیکن یک نشست مستقل Gemini می‌سازد.
- صدای ورودی و متن کامل مکالمه در فایل ذخیره نمی‌شود.
- `LOG_TRANSCRIPTS=false` متن خام مکالمه را در لاگ نمی‌نویسد.
- چهار API Key به‌صورت چرخشی برای ایجاد نشست‌ها/اتصال مجدد استفاده می‌شوند؛ چهار کلید در یک پروژه، سهمیه آن پروژه را چهار برابر نمی‌کند.
- برای استفاده از API کلیدهای معتبر Gemini Developer API و دسترسی مدل `gemini-3.5-transcribe-live` لازم است.


## نکات مربوط به کلیدها و سهمیه

چهار متغیر API Key برای چرخش بین کلیدها در زمان ساخت نشست و تلاش مجدد استفاده می‌شوند. اگر هر چهار کلید در یک پروژه Google AI Studio ساخته شده باشند، سهمیه پروژه چهار برابر نمی‌شود؛ برای همین تعداد کلیدها را راهی برای دور زدن محدودیت‌ها در نظر نگیر.
