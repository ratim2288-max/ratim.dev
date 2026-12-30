# পোর্টফোলিও ওয়েবসাইট পরিকল্পনা ও গাইড (RatimDev)

এই প্রজেক্টটি **https://www.alfari.my.id/** এর ডিজাইন, লেআউট, ডার্ক কোবাল্ট রঙ, লিকুইড-গ্লাস ন্যাভবার, ৩ডি ঝুলন্ত ল্যানইয়ার্ড কার্ড, গ্লাস ফোল্ডার, স্পটিফাই প্লেলিস্ট কার্ড ও গেস্টবুকের আদলে তৈরি করা হয়েছে — সাথে আপনার নির্দেশনা অনুযায়ী ২টি বড় পরিবর্তন যুক্ত করা হয়েছে:

1. **২টি ভাষা (English ও বাংলা):** ন্যাভবারের **`বাংলা` / `EN`** বাটনে ক্লিক করে পুরো ওয়েবসাইটের লেখা সাথে সাথে পরিবর্তন করা যাবে।
2. **স্পাইডার-ম্যান বাদ দিয়ে অ্যানিমেটেড মনিটর ও ওয়ার্কস্টেশন:** About সেকশনে স্পাইডার-ম্যান ওভারলে বাদ দিয়ে **ডুয়াল-মনিটর অ্যানিমেটেড কোডিং ওয়ার্কস্টেশন** (লাইভ টাইপিং কোড, `Coding / Building / Live` মোড সুইচ, ব্যাকলিট কীবোর্ড, ধোঁয়া ওঠা কফি মগ ও মাউস প্যারালাক্স টিল্ট) বসানো হয়েছে।

---

## ১. ব্যবহৃত প্রযুক্তি (Tech Stack)

| প্রযুক্তি | কাজ |
| :--- | :--- |
| **React 19 + Vite 6** | দ্রুতগতির মডার্ন SPA আর্কিটেকচার ও প্রজেক্ট ডিটেইল রাউটিং (`#/project/:slug`) |
| **Three.js** | হিরো সেকশনের ইন্টারেক্টিভ ৩ডি ঝুলন্ত আইডি কার্ড (Lanyard) ও পেন্ডুলাম ফিজিক্স |
| **GSAP + ScrollTrigger** | স্মুথ এন্ট্রান্স ও স্ক্রল রিভিল অ্যানিমেশন |
| **Lucide React + কাস্টম SVG** | পরিষ্কার UI আইকন, টেক স্ট্যাক লোগো, প্রজেক্ট মকআপ ও সার্টিফিকেট কার্ড |
| **Web Audio API** | বাহ্যিক অডিও ফাইল ছাড়াই হালকা SFX ক্লিক/ট্যাব/ফোল্ডার সাউন্ড ইফেক্ট |

---

## ২. ফাইল স্ট্রাকচার

```text
ratim12/
├── index.html
├── package.json
├── vite.config.js
├── PORTFOLIO_PLAN.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js         # আপনার নাম, বায়ো, প্রজেক্ট, সার্টিফিকেট ও লিংক (EN/BN)
    ├── lib/
    │   ├── sfx.js                   # SFX সাউন্ড ইঞ্জিন
    │   └── guestbook.js             # কমেন্ট/গেস্টবুক স্টোরেজ (Supabase রেডি)
    └── components/
        ├── Preloader.jsx            # ০–১০০% লোডিং স্ক্রিন
        ├── IsobarBackground.jsx     # টপোগ্রাফিক কন্ট্যুর ক্যানভাস ব্যাকগ্রাউন্ড
        ├── Navbar.jsx               # লিকুইড-গ্লাস ন্যাভবার + EN/বাংলা + SFX + মোবাইল মেনু
        ├── Hero.jsx                 # টাইপরাইটার + বাটন + সোশ্যাল + ৩ডি ল্যানইয়ার্ড
        ├── Lanyard3D.jsx            # Three.js ৩ডি ঝুলন্ত আইডি কার্ড
        ├── AboutSection.jsx         # About + Education ও Experience কার্ড
        ├── DeveloperWorkstation.jsx # অ্যানিমেটেড ডুয়াল-মনিটর কোডিং ওয়ার্কস্টেশন
        ├── GlassFolders.jsx         # ফ্যান-আউট গ্লাস ফোল্ডার (Projects / Certificates / Awards)
        ├── SpotifySection.jsx       # Daily Rotation + Spotify প্লেলিস্ট এম্বেড
        ├── PortfolioSection.jsx     # ৪-ট্যাব (Projects / Certificates / Achievements / Tech Stack)
        ├── ProjectDetail.jsx        # আলাদা প্রজেক্ট ডিটেইল পেজ (#/project/:slug)
        ├── ProjectMockup.jsx        # প্রজেক্ট প্রিভিউ মকআপ
        ├── CertificateCard.jsx      # সার্টিফিকেট ও অ্যাওয়ার্ড ডিজাইন
        ├── CertificateModal.jsx     # ফুলস্ক্রিন লাইটবক্স মডাল
        ├── ContactGuestbook.jsx     # কন্ট্যাক্ট ফর্ম + লাইভ কমেন্ট ও প্রোফাইল ছবি আপলোড
        ├── Footer.jsx               # ফুটার ও Back to Top
        └── BrandIcons.jsx           # সোশ্যাল ও টেক স্ট্যাক SVG আইকন
```

---

## ৩. কীভাবে নিজের তথ্য বসাবেন

শুধু **[src/data/portfolioData.js](file:///c:/Users/User/Documents/ratim12/src/data/portfolioData.js)** ফাইলটি এডিট করলেই পুরো ওয়েবসাইটের সব তথ্য আপডেট হয়ে যাবে:

- **নাম ও ব্র্যান্ড:** `SITE_CONFIG.fullName`, `SITE_CONFIG.brandShort`, `SITE_CONFIG.lanyardBadgeName`
- **৩ডি কার্ডে আপনার ছবি:** [public/images/ratim-badge-front.png](file:///c:/Users/User/Documents/ratim12/public/images/ratim-badge-front.png) এ আপনার আপলোড করা **`SHARIFUL ISLAM RATIM`** আইডি ব্যাজটি সোজা করে ক্রপ করে বসানো হয়েছে এবং এর **পেছনের দিকটি (Back Face)** একই নেভি-ক্রিম থিমে কাস্টমভাবে তৈরি করা হয়েছে (ড্র্যাগ করে ৩৬০° ঘোরানো বা **`Flip / পিছনে দেখুন`** বাটনে ক্লিক করে দেখা যাবে)।
- **সোশ্যাল লিংক ও ইমেইল:** `SITE_CONFIG.email`, `SITE_CONFIG.socials`
- **Spotify প্লেলিস্ট:** `SITE_CONFIG.spotifyPlaylistUrl` ও `SITE_CONFIG.spotifyEmbedUrl`
- **প্রজেক্ট, সার্টিফিকেট, অর্জন, শিক্ষা ও অভিজ্ঞতা:** `PROJECTS`, `CERTIFICATES`, `ACHIEVEMENTS`, `EDUCATION`, `EXPERIENCE`
- **দুই ভাষার লেখা:** `UI_COPY.en` এবং `UI_COPY.bn`

---

## ৪. কীভাবে চালাবেন

```bash
npm install
npm run dev
```

প্রোডাকশন বিল্ড করতে:

```bash
npm run build
```

> **লাইভ Supabase Guestbook চালু করতে চাইলে:** রুট ফোল্ডারে `.env` তৈরি করে `VITE_SUPABASE_URL` এবং `VITE_SUPABASE_ANON_KEY` যুক্ত করলেই হবে (বর্তমানে ব্রাউজারের `localStorage`-এ ডেমো মোডে কাজ করে)।
