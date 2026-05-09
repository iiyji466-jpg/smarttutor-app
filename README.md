# SmartTutor X 🧠✦

نظام تعليمي معرفي بالذكاء الاصطناعي — يتعلم كيف تتعلم.

## المشروعان

```
smarttutor-web/     ← الموقع التسويقي (HTML واحد، لا dependencies)
smarttutor-app/     ← التطبيق الكامل (Next.js)
```

---

## 🌐 المشروع الأول: الموقع (smarttutor-web)

ملف HTML واحد كامل، لا يحتاج أي تثبيت.

### رفعه على GitHub Pages:
1. ارفع مجلد `smarttutor-web` على GitHub
2. Settings → Pages → Deploy from branch → main → /root
3. موقعك جاهز على: `https://username.github.io/repo-name`

### رفعه على Vercel:
1. اسحب المجلد لـ Vercel
2. Framework: **Other**
3. انشر — جاهز فوراً

---

## 📱 المشروع الثاني: التطبيق (smarttutor-app)

### المتطلبات
- Node.js 18+
- حساب Anthropic API

### 1. احصل على مفتاح API
- اذهب لـ https://console.anthropic.com
- أنشئ API Key جديد

### 2. ضع المفتاح في .env.local
```bash
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxx
```

### 3. تثبيت محلي
```bash
cd smarttutor-app
npm install
npm run dev
# افتح http://localhost:3000
```

### 4. البناء للإنتاج
```bash
npm run build
npm start
```

---

## 🚀 النشر على Vercel (التطبيق)

### الطريقة الأسهل — Vercel CLI:
```bash
npm install -g vercel
cd smarttutor-app
vercel
# اتبع التعليمات
```

### عبر GitHub:
1. ارفع `smarttutor-app` على GitHub repository جديد
2. اذهب لـ https://vercel.com
3. "New Project" → اختر الـ repo
4. **Framework**: Next.js (يكتشفه تلقائياً)
5. **Environment Variables**: أضف `ANTHROPIC_API_KEY`
6. اضغط Deploy ✓

---

## 📁 هيكل الملفات

```
smarttutor-app/
├── pages/
│   ├── _app.js          ← App wrapper
│   ├── _document.js     ← HTML document
│   ├── index.js         ← التطبيق الكامل
│   └── api/
│       └── chat.js      ← API للتواصل مع Claude
├── components/
│   └── UI.js            ← Orb, Icons, NeuralBg, Wave, Toggle
├── styles/
│   └── globals.css      ← الأنماط العالمية
├── public/              ← الأصول الثابتة
├── .env.local           ← مفتاح API (لا ترفعه!)
├── .gitignore           ← يستثني .env.local
├── next.config.js       ← إعدادات Next.js
└── package.json         ← المكتبات
```

---

## ✨ ميزات التطبيق

| الميزة | الوصف |
|--------|-------|
| 🏠 الرئيسية | لوحة تحكم معرفية مع رؤى AI حية |
| 📚 التعلم | 8 دورات + فلتر + بحث |
| 🎓 جلسة AI | Claude يدرّسك خطوة بخطوة في الوقت الفعلي |
| 🧭 الاستكشاف | AI يبني دورة من أي موضوع تكتبه |
| 📊 التقدم | تحليلات معرفية + رؤية AI مخصصة |
| 👤 الملف | مكتبة الدروس + الملفات الذكية + الإعدادات |
| 🔍 البحث | بحث محلي + إجابة AI فورية (⌘K) |
| 🏗 منشئ الدورات | AI يبني خطة دراسية كاملة |
| 🌍 اللغات | عربي، English، Français، Español، 中文، Deutsch |

---

## 🔒 الأمان

- مفتاح API يعمل **من السيرفر فقط** (API Route)
- لا يُكشف المفتاح للمتصفح أبداً
- `.env.local` مستثنى من Git تلقائياً

---

## 📞 الدعم

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Anthropic Docs: https://docs.anthropic.com
