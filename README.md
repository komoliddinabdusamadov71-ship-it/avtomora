# 🚘 Avtomora — Premium Avtomobillar Saloni

Premium avtomobillar saloni va Telegram bot — **176+ ta premium va elektromobil** katalogi.

## 🌐 Veb-sayt

**Live Demo:** [demoday-d.netlify.app](https://demoday-d.netlify.app)

### Sahifalar
- 🏠 **Bosh sahifa** — Hero sektsiya, mashhur modellar, aksiyalar
- 🚘 **Modellar** — Filtrlash, qidiruv, narx bo'yicha saralash (176+ model)
- 📂 **Toifalar** — Krossover, Sedan, Sport, Elektromobil, GT, Gibrid
- ⚖️ **Taqqoslash** — 2-4 mashinani yonma-yon katta taqqoslash
- 🎁 **Aksiyalar** — 0% EV boshlang'ich, Trade-in bonus
- ℹ️ **Biz haqimizda** — Filiallar, kafolat, aloqa

### Texnologiyalar
- React 19 + Vite 8
- CSS-in-JS (komponent ichida)
- SPA routing (History API)
- localStorage (sevimlilar, taqqoslash)

## 🤖 Telegram Bot

**Bot:** [@avtomora_bot](https://t.me/avtomora_bot)

### Buyruqlar
| Buyruq | Tavsif |
|--------|--------|
| `/start` | Bosh menyu |
| `/katalog` | 176+ model katalogi |
| `/search <nom>` | Tezkor qidiruv |
| `/compare` | 2-4 modelni taqqoslash |
| `/lease` | Lizing kalkulyatori |
| `/tradein` | Trade-in baholash |
| `/ev` | 0% EV aksiyasi |
| `/wiki <model>` | Wikipedia ma'lumoti |
| `/favs` | Saralangan modellar |
| `/contact` | Filiallar va aloqa |
| `/admin` | Owner Admin Panel |

### Bot Xususiyatlari
- 📱 To'liq inline klaviatura navigatsiyasi
- 🏷 Marka, kategoriya, byudjet bo'yicha filtrlash
- ⚖️ 2-4 mashinani batafsil taqqoslash (🏆 eng yaxshi ko'rsatkich)
- 💳 Lizing kalkulyatori (0-50% boshlang'ich, 12-60 oy)
- 🔄 Trade-in taxminiy baholash
- 🌐 Avtomatik Wikipedia xulosa va havolalar
- ❤️ Saralangan avtomobillar ro'yxati
- 📞 Telefon raqam orqali ariza qoldirish
- 👑 Owner Admin Panel (statistika, arizalar, broadcast)
- 🔍 Inline Query — istalgan chatda mashina qidirish

## 👤 Egasi

- **Telegram:** [@komoliddin_2013](https://t.me/komoliddin_2013)
- **Telefon:** +998 90 136 31 33

## 🚀 Ishga tushirish

```bash
# Veb-sayt
npm install
npm run dev      # development server
npm run build    # production build
npm run preview  # preview build

# Telegram bot
cd bot
# .env faylida BOT_TOKEN ni sozlang
node --use-system-ca ../bot/index.js
```

## 📁 Loyiha Tuzilishi

```
├── src/
│   ├── App.jsx              # Asosiy SPA
│   ├── components/          # CarCard, CarModal, Icons, etc.
│   ├── pages/               # Home, Catalog, Compare, About, etc.
│   ├── data/
│   │   ├── cars.js          # 176 ta avtomobil ma'lumotlari
│   │   └── siteConfig.js    # Sayt sozlamalari
│   └── utils/format.js      # Narx formatlash, lizing hisoblash
├── bot/
│   ├── index.js             # Telegram bot (1177 qator)
│   └── .env                 # Bot tokeni (gitda yo'q)
├── public/images/           # Avtomobil rasmlari
├── netlify.toml             # Netlify deploy sozlamalari
└── dist/                    # Build natijasi
```

## 📄 Litsenziya

MIT
