# تغییرات v0.4.0 — Railway

- رفع Crash قطعی `TypeError` در `PlayerVoiceSession.onTranscript` با استفاده از `this.pluginSocket` به‌جای فیلد ناموجود `this.owner`.
- مقاوم‌سازی safeSend در برابر WebSocket خالی یا بسته.
- نمایش interim transcript حفظ شد، اما حذف بلاک فقط با final transcript اجرا می‌شود تا حدس‌های موقت Gemini موجب حذف اشتباه نشوند.
- ارسال speaker name، player id و transcript همراه رخداد block_hit.
- ساخت خودکار alias انگلیسی برای تمام block Materialهایی که پلاگین از Paper ارسال می‌کند.
- ساخت alias فارسی/فینگلیش ترکیبی از فرهنگ اجزای نام Material و گسترش Tuff/Mud/Copper/Deepslate.
- متعادل‌سازی custom vocabulary برای کاهش bias روی Stone.
- ۲۲ تست خودکار matcher.
