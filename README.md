# 🌙 লাইলাতুল কদর — ইবাদাত সঙ্গী
### *Laylatul Qadr Ibadah Companion*

> *"লাইলাতুল কদর হাজার মাসের চেয়েও উত্তম।"*
> — সূরা আল-কদর: ৩

A complete, mobile-first Islamic prayer companion web app for the Night of Power (Laylatul Qadr) — the holiest night in the Islamic calendar. Built to help Muslims make the most of the last 10 nights of Ramadan through guided worship, dhikr, duas, Quran recitation, and night planning.

---

## ✨ Built with Vibe Coding

This project was **vibe coded** — meaning the entire app was designed and built through a conversational AI workflow using **Claude (Anthropic)**. No traditional boilerplate, no starter templates. Just a vision, a conversation, and iterative prompting until the app felt right.

The process: describe what the app should feel like → Claude writes the code → review, refine, push. The UI, animations, Arabic font rendering, LocalStorage persistence, interactive counters — all emerged through vibe coding sessions.

---

## 📱 Features

### 🌟 Signs of Laylatul Qadr
- Hadith-referenced signs to identify the blessed night
- Description of the peaceful sunrise the morning after
- The famous hadith on the reward of worship on this night

### 🕐 Night Schedule / Time Planner
- A visual timeline from Isha prayer through to Fajr
- Highlights the most valuable time (last third of the night)
- Step-by-step guidance on how to spend each hour

### 🕌 Salah (Prayer) Guide
- **Tahajjud** — full step-by-step guide with:
  - Arabic niyyah (intention)
  - Dua upon waking
  - How to structure rakats
  - What to recite in sujud (prostration)
- **Witr prayer** — method + full Qunoot dua in Arabic with transliteration and Bengali translation
- **Nafil prayers** — Tahiyyatul Wudu, Tahiyyatul Masjid, Salatul Tasbeeh with fazilat
- All guidance sourced from Bukhari, Muslim, Abu Dawud

### 📿 Digital Tasbih Counter
- 8 dhikr options:
  - সুবহানাল্লাহ
  - আলহামদুলিল্লাহ
  - আল্লাহু আকবার
  - লা ইলাহা ইল্লাল্লাহ
  - আস্তাগফিরুল্লাহ
  - আল্লাহুম্মা ইন্নাকা আফুউন (the special Qadr dua)
  - দরুদ শরীফ
  - হাসবুনাল্লাহ
- Each dhikr shows full Arabic text, Bengali transliteration, and meaning
- Adjustable targets: 33, 100, 500, 1000
- Progress bar with Bangla numeral display
- Sound (Web Audio API beep) and vibration toggles
- Count persists across sessions via LocalStorage
- Milestone alert on completion

### 🤲 Dua (Supplication) Library
- **Featured Dua** — the Prophet's ﷺ recommended dua for Laylatul Qadr with dedicated counter
- **5 tabbed dua categories:**
  - ক্ষমার দুআ (Forgiveness)
  - রিজিকের দুআ (Provision & Livelihood)
  - হিদায়াতের দুআ (Guidance)
  - আখিরাতের দুআ (The Hereafter)
  - পরিবারের দুআ (Family)
- Every dua includes: Arabic text, Bengali transliteration, full meaning, and Quran/hadith source
- 10 reminder cards for additional supplications (Hajj, spouse, children, health, Jannah, etc.)

### 📖 Quran Recitation Section
- **Surah Al-Qadr** — complete with all 5 ayahs in Arabic + full Bengali translation (recitation counter included)
- **Surah Al-Ikhlas** — full Arabic text, 3-recitation counter with progress bar (3x = full Quran reward)
- **Ayatul Kursi** — with fazilat and completion button
- **Surah Al-Baqarah last 2 ayahs** (285-286) — with hadith explanation
- **Surah Al-Falaq & An-Nas** — bedtime protection guidance
- All with supporting hadith references

### 📋 Ibadah Checklist
- 12-item interactive checklist covering the full night's worship
- Checkboxes persist across sessions
- Live counter (e.g. ৫ / ১২ সম্পন্ন)

### ⚡ Last-Minute Guide
- For those who wake up late or have only 15 minutes
- 6 practical steps to still catch the blessing of the night

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, CSS Grid, Flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Noto Serif Bengali, Noto Sans Bengali, Amiri (Arabic) |
| Persistence | LocalStorage |
| Audio | Web Audio API |
| Haptics | Navigator Vibration API |

No frameworks. No build tools. No dependencies. Pure HTML/CSS/JS — runs anywhere, offline-capable.

---

## 🚀 Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/laylatul-qadr-companion.git
cd laylatul-qadr-companion
# Open index.html in any browser — that's it.
```

Or just open `index.html` directly. No server required.

---

## 📂 Project Structure

```
laylatul-qadr-companion/
├── index.html      # Full app structure & content (Arabic, Bengali, English)
├── style.css       # Complete styling — dark navy/gold theme, responsive
└── script.js       # All interactivity — counters, tabs, accordion, storage
```

---

## 🌍 Language

The app is primarily in **Bengali (বাংলা)** — designed for Bangladeshi and Bengali-speaking Muslim communities. Arabic text uses the Amiri font for authentic calligraphic rendering. All hadith sources are cited in-app.

---

## 📲 Roadmap (Mobile App)

This web app is the foundation for a planned React Native / Flutter mobile app. Planned features:

- [ ] Fajr alarm / Tahajjud wake-up reminder
- [ ] Offline Quran audio (Arabic recitation)
- [ ] Push notifications for the last 10 nights
- [ ] Prayer time integration (by location)
- [ ] Multi-language support (English, Urdu, Arabic)
- [ ] Dark/light mode toggle
- [ ] Shareable dhikr progress cards

---

## 🤲 Intention

This app was made with the sincere intention of helping Muslims worship Allah ﷻ more meaningfully on the most blessed night of the year. If it helps even one person connect with Allah on Laylatul Qadr, that is the greatest reward.

> *اللَّهُمَّ بَلِّغْنَا لَيْلَةَ الْقَدْرِ وَتَقَبَّلْ مِنَّا*
>
> "O Allah, allow us to reach Laylatul Qadr and accept our deeds."

---

## 📜 License

MIT License — free to use, modify, and distribute. If you build on this, please keep the intention pure. 🌙
