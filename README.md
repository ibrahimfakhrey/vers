# شلبي فيرس - Shalabi Verse

منصة تعليمية تفاعلية للمتحدثين بالعربية تهدف إلى تعليم التكنولوجيا والبرمجة والذكاء الاصطناعي.

## المميزات

- **بوابة البرمجة**: تعلم لغات البرمجة المختلفة
- **بوابة الذكاء الاصطناعي**: اكتشف عالم الذكاء الاصطناعي وأدواته
- **بوابة الأمان**: تعلم أساسيات الأمان السيبراني
- **بوابة الإنتاجية**: أدوات وتقنيات لزيادة الإنتاجية

## التقنيات المستخدمة

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, JavaScript
- **Database**: SQLite
- **Styling**: Custom CSS with Arabic RTL support
- **Animations**: CSS animations and JavaScript

## التشغيل المحلي

1. استنساخ المشروع:
```bash
git clone <repository-url>
cd verse
```

2. إنشاء البيئة الافتراضية:
```bash
python3 -m venv venv
source venv/bin/activate  # على macOS/Linux
# أو
venv\Scripts\activate  # على Windows
```

3. تثبيت المتطلبات:
```bash
pip install -r requirements.txt
```

4. تشغيل التطبيق:
```bash
python app.py
```

5. فتح المتصفح على: `http://localhost:5000`

## هيكل المشروع

```
verse/
├── app.py              # التطبيق الرئيسي
├── models.py           # نماذج قاعدة البيانات
├── requirements.txt    # متطلبات Python
├── static/            # الملفات الثابتة
│   ├── css/          # ملفات التنسيق
│   └── js/           # ملفات JavaScript
├── templates/         # قوالب HTML
│   ├── base.html     # القالب الأساسي
│   ├── index.html    # الصفحة الرئيسية
│   └── verses/       # صفحات البوابات
└── verses/           # وحدات البوابات
```

## المساهمة

نرحب بالمساهمات! يرجى:

1. عمل Fork للمشروع
2. إنشاء فرع جديد للميزة
3. إجراء التغييرات
4. إرسال Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة MIT.

## التواصل

للأسئلة والاستفسارات، يرجى التواصل معنا.