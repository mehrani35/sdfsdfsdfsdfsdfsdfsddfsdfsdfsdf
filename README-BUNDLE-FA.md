# ChunkVoice AI v0.4.0 — راهنمای نصب و تغییرات

## این نسخه چه چیزهایی را اصلاح می‌کند؟

- رفع خطای `Cannot read properties of undefined (reading 'pluginSocket')` در Gateway؛ متن transcript حالا از `PlayerVoiceSession.pluginSocket` ارسال می‌شود.
- متن موقت فقط برای نمایش BossBar است؛ حذف بلاک فقط از متن نهایی Gemini انجام می‌شود تا حدس موقت باعث حذف ناخواسته نشود.
- BossBar شامل نام گوینده و متن تشخیص‌داده‌شده است و به‌صورت پیش‌فرض برای همه بازیکنان آنلاین نمایش داده می‌شود.
- وقتی یک Material شناسایی شود، چت عمومی نام گوینده و بلاک را اعلام می‌کند؛ نمونه: «Mehran گفت: سنگ».
- هر رخداد معتبر، چهار چانک (مربع ۲×۲) اطراف موقعیت تمام بازیکنان آنلاین را هدف می‌گیرد. چانک‌های تکراری یکی می‌شوند و فقط چانک‌هایی که از قبل Loaded هستند اسکن می‌شوند.
- هر گوینده می‌تواند آخرین عملیات مشترک خودش را با `/chunkvoice undo` برگرداند.
- همه شناسه‌های انگلیسی Materialهای بلاکی که از Paper 1.20.4 ارسال می‌شوند به‌صورت خودکار شناخته می‌شوند. برای نام‌های فارسی و فینگلیش، واژه‌نامه دستی و ساخت نام تقریبی از اجزای شناسه وجود دارد؛ برای شکل گفتاری خاص می‌توان `block-aliases.json` را گسترش داد.
- Tuff، Polished Tuff، Tuff Bricks، Chiseled Tuff، انواع Copper، Deepslate و خانواده Diamond در واژه‌نامه پوشش داده شده‌اند.
- جریمه داخل بازی برای واژه‌های فحاشی اختیاری است، پیش‌فرض خاموش می‌ماند و فقط پس از افزودن فهرست مشخص واژه‌ها فعال می‌شود.

## رضایت و اشتراک اثر

صدای هر بازیکن فقط وقتی به Railway فرستاده می‌شود که خودش `/chunkvoice on` را اجرا کند. اگر دوستت هم می‌خواهد حرف‌های خودش باعث حذف بلاک شود، او هم باید جداگانه opt-in کند. صدای بازیکنانی که فعال نکرده‌اند دریافت یا پردازش نمی‌شود.

پس از اینکه یک گوینده رضایت‌داده بلاکی را نام ببرد، نتیجهٔ حذف برای محدودهٔ چهارچانکی اطراف همهٔ بازیکنان آنلاین مشترک است؛ بقیه لازم نیست برای دریافت این اثر، `/chunkvoice on` بزنند.

## ۱) Deploy سرویس Railway

1. ZIP `ChunkVoiceAI-Railway-v0.4.0.zip` را Extract کن.
2. محتویات پوشه را جایگزین سورس Repository متصل به Railway کن.
3. Commit و Push کن تا Railway Deploy کند.
4. متغیرهای فعلی را نگه دار:

```env
PORT=8080
WS_PATH=/voice
PLUGIN_SHARED_SECRET=همان_رمز_فعلی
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

اگر `GEMINI_CUSTOM_VOCABULARY` را قبلاً به‌صورت دستی تنظیم کرده‌ای، حذفش کن تا واژه‌نامهٔ متعادل داخلی استفاده شود. کلیدها و رمز مشترک را در Repository عمومی یا چت قرار نده.

### تست Railway

در Railway → Deploy Logs باید بعد از بالا آمدن ببینی:

```text
[http] ChunkVoice AI gateway listening on 8080
[config] websocket path=/voice, model=models/gemini-3.5-transcribe-live, Gemini keys=4
```

اگر خطای Node یا `TypeError` دیدی، Deploy را فعال فرض نکن.

## ۲) انتقال و نصب پلاگین روی VPS

در PowerShell ویندوز:

```powershell
scp -P 3939 "$env:USERPROFILE\Downloads\ChunkVoiceAI-Server-v0.4.0.zip" root@217.18.90.38:/tmp/
```

در SSH روی VPS:

```bash
unzip -o /tmp/ChunkVoiceAI-Server-v0.4.0.zip -d /opt/
cd /opt/ChunkVoiceAI-Server-v0.4.0
java -version
javac -version
bash deploy-to-mehr-rp.sh
```

اسکریپت ابتدا Build می‌کند و فقط اگر Build موفق بود، سرویس `mehr-rp` را متوقف، JAR قبلی ChunkVoiceAI را Backup، JAR جدید را نصب و سرویس را دوباره روشن می‌کند. Gradle را از PATH یا `/opt/gradle-8.14.3/bin/gradle` پیدا می‌کند.

خروجی JAR:

```text
/opt/ChunkVoiceAI-Server-v0.4.0/build/libs/ChunkVoiceAI-0.4.0.jar
```

لاگ زنده:

```bash
journalctl -u mehr-rp -f
```

## ۳) تنظیمات

فایل تنظیمات قبلی در این مسیر می‌ماند:

```text
/opt/mehr-rp/server/plugins/ChunkVoiceAI/config.yml
```

`saveDefaultConfig()` فایل موجود را بازنویسی نمی‌کند. آدرس Railway و `gateway-token` فعلی را حفظ کن. تنظیمات جدید زیر را در فایل موجود ادغام کن:

```yaml
display:
  transcript-bossbar:
    enabled: true
    show-interim: true
    hide-after-ticks: 80
    max-title-chars: 110
    broadcast-to-all: true

moderation:
  profanity:
    enabled: false
    words: []
    cooldown-ms: 10000
    only-survival: true
```

### جریمه فحاشی (پیش‌فرض خاموش)

برای استفاده، فقط واژه‌ها/عبارت‌های دقیق مدنظرت را در `moderation.profanity.words` وارد کن؛ مثلاً:

```yaml
moderation:
  profanity:
    enabled: false
    words:
      - "عبارت موردنظر اول"
      - "عبارت موردنظر دوم"
    cooldown-ms: 10000
    only-survival: true
```

پس از ذخیرهٔ config، در بازی به‌عنوان OP:

```text
/chunkvoice profanity status
/chunkvoice profanity on
/chunkvoice profanity off
```

اگر فهرست خالی باشد، روشن‌کردن جریمه رد می‌شود. جریمه در بازی شامل افکت صاعقه و حذف جان بازیکن است؛ فقط متن نهایی تشخیص‌داده‌شده بررسی می‌شود. به‌دلیل احتمال خطای تشخیص گفتار، ابتدا در دنیای آزمایشی امتحانش کن.

## ۴) استفاده در بازی

```text
/chunkvoice on
/chunkvoice off
/chunkvoice status
/chunkvoice undo
```

- هر گوینده برای پردازش صدای خودش باید `/chunkvoice on` بزند.
- بازیکنان دیگر برای اینکه محدودهٔ اطرافشان در اثر مشترک لحاظ شود، به opt-in صوتی نیاز ندارند.
- متن زنده روی BossBar همه نمایش داده می‌شود (با `broadcast-to-all: false` فقط گوینده می‌بیند).
- فقط Materialهایی که در متن نهایی تشخیص داده شوند حذف می‌شوند؛ متن interim صرفاً نمایشی است.

## نکات مهم پیش از استفاده

- این نسخه در محیط ساخت فعلی Node.js بررسی شده: `node --check` موفق و ۲۲ تست Node موفق بوده‌اند. فایل‌های JSON و YAML و syntax اسکریپت Deploy هم بررسی شده‌اند.
- کامپایل Java در محیط تولید فایل انجام نشده است؛ اسکریپت روی VPS خودت با Paper API و Gradle واقعی Build می‌کند. تا زمانی که `BUILD SUCCESSFUL` ندیدی، JAR جدید نصب‌شده محسوب نمی‌شود.
- اتصال واقعی Simple Voice Chat، Railway، و تست تخریب در دنیای بازی هنوز باید روی سرور خودت انجام شود.
- پشتیبانی WorldGuard/Claim در این نسخه پیاده‌سازی نشده است. قابلیت حذف مشترک می‌تواند ناحیهٔ اطراف بازیکنان دیگر را تغییر دهد؛ قبل از فعال‌کردن در دنیای اصلی Backup کامل بگیر و اول در دنیای تست امتحان کن.
- فقط چانک‌های Loaded اسکن می‌شوند و پلاگین برای این عملیات چانک جدید را force-load نمی‌کند.
