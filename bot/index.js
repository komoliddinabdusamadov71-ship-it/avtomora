import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CARS, CATEGORIES, FAQS } from '../src/data/cars.js';
import { SITE_CONFIG } from '../src/data/siteConfig.js';
import {
  calculateLease,
  formatUSD,
  formatUZS,
  getWikipediaUrl,
  fetchWikipediaSummary,
} from '../src/utils/format.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const ENV_PATH = path.join(__dirname, '.env');
const DB_PATH = path.join(__dirname, 'db.json');

// Lightweight .env loader (no external dependencies)
function loadEnv() {
  if (fs.existsSync(ENV_PATH)) {
    const raw = fs.readFileSync(ENV_PATH, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx === -1) continue;
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
  }
}
loadEnv();

const BOT_TOKEN = process.env.BOT_TOKEN;
const OWNER_USERNAME = (process.env.OWNER_USERNAME || SITE_CONFIG.telegramUsername || 'komoliddin_2013')
  .replace(/^@/, '')
  .toLowerCase();
const OWNER_PHONE = process.env.OWNER_PHONE || SITE_CONFIG.phoneDisplay;
const SITE_URL = process.env.SITE_URL || 'https://avtomora.netlify.app';

if (!BOT_TOKEN || BOT_TOKEN === 'your_telegram_bot_token_here') {
  console.error('XATO: BOT_TOKEN topilmadi! bot/.env faylini tekshiring.');
  process.exit(1);
}

const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

// ==================== PERSISTENT JSON DB ====================
function loadDb() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
      return {
        ownerChatId: parsed.ownerChatId || process.env.OWNER_CHAT_ID || null,
        users: parsed.users || {},
        leads: parsed.leads || [],
        states: parsed.states || {},
      };
    }
  } catch {
    // ignore corrupted db and reinit
  }
  return {
    ownerChatId: process.env.OWNER_CHAT_ID || null,
    users: {},
    leads: [],
    states: {},
  };
}

let db = loadDb();

function saveDb() {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('DB saqlash xatosi:', err.message);
  }
}

function isOwner(from) {
  if (!from) return false;
  if (from.username && from.username.toLowerCase() === OWNER_USERNAME) return true;
  if (db.ownerChatId && String(from.id) === String(db.ownerChatId)) return true;
  return false;
}

function ensureUser(from, chatId) {
  if (!from) return null;
  const uid = String(from.id);
  const existing = db.users[uid] || {
    id: from.id,
    chatId,
    username: from.username || '',
    firstName: from.first_name || 'Mijoz',
    currency: 'USD',
    favorites: [],
    compareIds: [CARS[0].id, CARS[7].id],
    views: 0,
    joinedAt: new Date().toISOString(),
  };
  existing.chatId = chatId || existing.chatId;
  existing.username = from.username || existing.username;
  existing.firstName = from.first_name || existing.firstName;
  existing.lastActive = new Date().toISOString();

  if (from.username && from.username.toLowerCase() === OWNER_USERNAME) {
    db.ownerChatId = chatId;
  }

  db.users[uid] = existing;
  saveDb();
  return existing;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function fmtPrice(amountUSD, currency = 'USD') {
  return currency === 'UZS' ? formatUZS(amountUSD) : `${formatUSD(amountUSD)} (${formatUZS(amountUSD)})`;
}

// ==================== TELEGRAM API HELPERS ====================
async function tgCall(method, body = {}, isForm = false) {
  const res = await fetch(`${API_BASE}/${method}`, {
    method: 'POST',
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
    body: isForm ? body : JSON.stringify(body),
  });
  const data = await res.json();
  if (!data.ok) {
    throw new Error(`TG API [${method}]: ${data.description || 'Unknown error'}`);
  }
  return data.result;
}

async function sendText(chatId, text, extra = {}) {
  // Split safely if > 4000 chars
  const chunks = [];
  let remaining = String(text);
  while (remaining.length > 4000) {
    let idx = remaining.lastIndexOf('\n', 3900);
    if (idx < 1000) idx = 3900;
    chunks.push(remaining.slice(0, idx));
    remaining = remaining.slice(idx);
  }
  chunks.push(remaining);

  let lastMsg = null;
  for (let i = 0; i < chunks.length; i++) {
    const payload = {
      chat_id: chatId,
      text: chunks[i],
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      ...(i === chunks.length - 1 ? extra : {}),
    };
    lastMsg = await tgCall('sendMessage', payload);
  }
  return lastMsg;
}

async function sendCarPhoto(chatId, car, caption, replyMarkup) {
  const localImgPath = path.join(ROOT_DIR, 'public', car.image.replace(/^\//, ''));
  if (fs.existsSync(localImgPath)) {
    const form = new FormData();
    const buf = fs.readFileSync(localImgPath);
    const blob = new Blob([buf], { type: 'image/jpeg' });
    form.append('chat_id', String(chatId));
    form.append('photo', blob, path.basename(localImgPath));
    form.append('caption', caption.slice(0, 1020));
    form.append('parse_mode', 'HTML');
    if (replyMarkup) {
      form.append('reply_markup', JSON.stringify(replyMarkup));
    }
    return tgCall('sendPhoto', form, true);
  }
  return sendText(chatId, caption, { reply_markup: replyMarkup });
}

function mainKeyboard(userIsOwner = false) {
  const rows = [
    [{ text: `🚘 Katalog (${CARS.length})` }, { text: '🔍 Qidiruv' }],
    [{ text: '⚖️ Taqqoslash' }, { text: '💳 Lizing Kalkulyatori' }],
    [{ text: '⚡ 0% EV Aksiya' }, { text: '🔄 Trade-in Baholash' }],
    [{ text: '🎲 Tasodifiy Model' }, { text: '🌐 Wikipedia' }],
    [{ text: '❤️ Saralanganlar' }, { text: '💱 Valyuta (USD/UZS)' }],
    [{ text: '📍 Filiallar & Aloqa' }, { text: '❓ Savol-javob' }],
  ];
  if (userIsOwner) {
    rows.push([{ text: '👑 Owner Panel (@komoliddin_2013)' }]);
  }
  return {
    keyboard: rows,
    resize_keyboard: true,
  };
}

// ==================== CAR CARD BUILDER ====================
function buildCarCaption(car, currency = 'USD') {
  const lease36 = calculateLease({
    price: car.price,
    downPct: car.category === 'Elektromobil' ? 0 : 20,
    months: 36,
    annualRate: car.category === 'Elektromobil' ? 0.08 : 0.095,
  });

  return [
    `🚘 <b>${escapeHtml(car.brand)} ${escapeHtml(car.model)}</b> (${car.year})`,
    `🏷 <i>${escapeHtml(car.badge)}</i> · 📂 ${escapeHtml(car.category)} · ⭐ ${car.rating} (${car.reviewsCount})`,
    '',
    `💰 <b>Narx:</b> ${fmtPrice(car.price, currency)}`,
    `💳 <b>Lizing (36 oy):</b> ${formatUSD(lease36.monthlyPayment)}/oy (${car.category === 'Elektromobil' ? '0%' : '20%'} boshlang‘ich)`,
    `🔑 <b>Kunlik ijara:</b> ${formatUSD(car.dailyRent)}/kun`,
    '',
    `⚡ <b>Quvvat:</b> ${escapeHtml(car.specs.power)} | 🔩 <b>Moment:</b> ${escapeHtml(car.specs.torque)}`,
    `🚀 <b>0–100:</b> ${escapeHtml(car.specs.accel)} | 🏁 <b>Maks:</b> ${escapeHtml(car.specs.topSpeed)}`,
    `🔋 <b>Dvigatel/Zaxira:</b> ${escapeHtml(car.specs.rangeOrEngine)} (${escapeHtml(car.specs.fuelType)})`,
    `🛞 <b>Uzatma:</b> ${escapeHtml(car.specs.drive)} | ⚙️ ${escapeHtml(car.specs.transmission)}`,
    `📦 <b>Yukxona:</b> ${escapeHtml(car.specs.trunk)} | ⚖️ ${escapeHtml(car.specs.weight)}`,
    `🛡 <b>Kafolat:</b> ${escapeHtml(car.specs.warranty)}`,
    '',
    `📝 ${escapeHtml(car.shortDesc)}`,
    `✨ <b>Jihozlar:</b> ${escapeHtml(car.features.slice(0, 4).join(', '))}`,
  ].join('\n');
}

function buildCarButtons(car, user) {
  const isFav = user?.favorites?.includes(car.id);
  const isCmp = user?.compareIds?.includes(car.id);
  const cmpCount = user?.compareIds?.length || 0;

  return {
    inline_keyboard: [
      [
        { text: '🧪 Test-drive / Bron', callback_data: `book:${car.id}` },
        { text: '💳 Lizing hisobi', callback_data: `lease:${car.id}:20:36` },
      ],
      [
        {
          text: isCmp ? `✅ Taqqoslashda (${cmpCount}/4)` : `⚖️ Taqqoslashga (${cmpCount}/4)`,
          callback_data: `cmp_toggle:${car.id}`,
        },
        {
          text: isFav ? '💔 Saralangandan olish' : '❤️ Saralangan',
          callback_data: `fav:${car.id}`,
        },
      ],
      [
        { text: '📖 Wikipedia (Xulosa)', callback_data: `wiki:${car.id}` },
        { text: '🌐 Wikipedia Sahifasi', url: getWikipediaUrl(car.wikiTitle, 'en') },
      ],
      [
        { text: `💬 Egasi (@${OWNER_USERNAME})`, url: `https://t.me/${OWNER_USERNAME}` },
        { text: '⚖️ Taqqoslashni ko‘rish', callback_data: 'cmp_view' },
      ],
    ],
  };
}

async function sendCarDetails(chatId, carId, user) {
  const car = CARS.find((c) => c.id === carId);
  if (!car) return sendText(chatId, '❌ Avtomobil topilmadi.');
  user.views = (user.views || 0) + 1;
  saveDb();
  const caption = buildCarCaption(car, user.currency);
  const markup = buildCarButtons(car, user);
  return sendCarPhoto(chatId, car, caption, markup);
}

// ==================== PAGINATED CAR LIST ====================
function filterCarsByKey(filterKey, user = null) {
  if (filterKey === 'all') return CARS;
  if (filterKey === 'favs' && user) {
    return CARS.filter((c) => user.favorites?.includes(c.id));
  }
  if (filterKey.startsWith('search_')) {
    const q = filterKey.slice(7).toLowerCase();
    return CARS.filter((c) =>
      `${c.brand} ${c.model} ${c.category} ${c.specs.rangeOrEngine}`.toLowerCase().includes(q)
    );
  }
  if (filterKey.startsWith('cat_')) {
    const cat = filterKey.slice(4);
    return CARS.filter((c) => c.category === cat || c.tags?.includes(cat));
  }
  if (filterKey.startsWith('brand_')) {
    const brand = filterKey.slice(6);
    return CARS.filter((c) => c.brand === brand);
  }
  if (filterKey === 'budget_under60') return CARS.filter((c) => c.price < 60000);
  if (filterKey === 'budget_60_110') return CARS.filter((c) => c.price >= 60000 && c.price <= 110000);
  if (filterKey === 'budget_110_180') return CARS.filter((c) => c.price > 110000 && c.price <= 180000);
  if (filterKey === 'budget_over180') return CARS.filter((c) => c.price > 180000);
  if (filterKey === 'top_fast') return [...CARS].sort((a, b) => a.specs.accelNum - b.specs.accelNum);
  if (filterKey === 'top_power') return [...CARS].sort((a, b) => b.specs.powerNum - a.specs.powerNum);
  return CARS;
}

async function showCarList(chatId, list, title, filterKey, page = 0, editMsgId = null) {
  const perPage = 8;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const safePage = Math.max(0, Math.min(page, totalPages - 1));
  const slice = list.slice(safePage * perPage, (safePage + 1) * perPage);

  const textLines = [
    `🚘 <b>${escapeHtml(title)}</b>`,
    `Jami: <b>${list.length}</b> ta model · Sahifa <b>${safePage + 1}/${totalPages}</b>`,
    '',
    ...slice.map(
      (c, i) =>
        `${safePage * perPage + i + 1}. <b>${escapeHtml(c.brand)} ${escapeHtml(c.model)}</b> — ${formatUSD(c.price)} (${escapeHtml(c.specs.power)}, ${escapeHtml(c.specs.accel)})`
    ),
  ];

  const inlineKeyboard = slice.map((c) => [
    { text: `${c.brand} ${c.model} — ${formatUSD(c.price)}`, callback_data: `car:${c.id}` },
  ]);

  const navRow = [];
  if (safePage > 0) navRow.push({ text: '⬅️ Oldingi', callback_data: `list:${filterKey}:${safePage - 1}` });
  if (safePage < totalPages - 1) navRow.push({ text: 'Keyingi ➡️', callback_data: `list:${filterKey}:${safePage + 1}` });
  if (navRow.length > 0) inlineKeyboard.push(navRow);
  inlineKeyboard.push([{ text: '📂 Katalog menyusiga qaytish', callback_data: 'menu:catalog' }]);

  const payload = {
    chat_id: chatId,
    text: textLines.join('\n'),
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: inlineKeyboard },
  };

  if (editMsgId) {
    try {
      return await tgCall('editMessageText', { ...payload, message_id: editMsgId });
    } catch {
      // fallback to new message
    }
  }
  return tgCall('sendMessage', payload);
}

// ==================== COMPARISON RENDERER ====================
async function showComparison(chatId, user) {
  const ids = (user.compareIds || []).slice(0, 4);
  const cars = ids.map((id) => CARS.find((c) => c.id === id)).filter(Boolean);
  if (cars.length < 2) {
    return sendText(
      chatId,
      '⚖️ Taqqoslash uchun kamida 2 ta avtomobil tanlang. Katalogdan istalgan mashina ostidagi <b>⚖️ Taqqoslashga</b> tugmasini bosing!',
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🔥 Superkarlar: Porsche vs Ferrari vs Lambo', callback_data: 'cmp_preset:super' }],
            [{ text: '⚡ EV: Tesla vs Zeekr vs BYD', callback_data: 'cmp_preset:ev' }],
            [{ text: '🏔 SUV: Range Rover vs G63 vs Lexus LX', callback_data: 'cmp_preset:suv' }],
          ],
        },
      }
    );
  }

  const minPrice = Math.min(...cars.map((c) => c.price));
  const maxPower = Math.max(...cars.map((c) => c.specs.powerNum));
  const maxTorque = Math.max(...cars.map((c) => c.specs.torqueNum));
  const minAccel = Math.min(...cars.map((c) => c.specs.accelNum));
  const maxSpeed = Math.max(...cars.map((c) => c.specs.topSpeedNum));
  const maxTrunk = Math.max(...cars.map((c) => c.specs.trunkNum));

  const lines = [
    `⚖️ <b>KATTA AVTOMOBIL TAQQOSLASH (${cars.length} TA MODEL)</b>`,
    '🏆 — eng yaxshi ko‘rsatkich',
    '',
  ];

  cars.forEach((c, idx) => {
    const l = calculateLease({ price: c.price, downPct: 20, months: 36 });
    lines.push(
      `<b>${idx + 1}) ${escapeHtml(c.brand)} ${escapeHtml(c.model)}</b> (${c.category})`,
      `   💰 Narx: <b>${formatUSD(c.price)}</b> ${c.price === minPrice ? '🏆' : ''} · Lizing: ${formatUSD(l.monthlyPayment)}/oy`,
      `   ⚡ Quvvat: <b>${escapeHtml(c.specs.power)}</b> ${c.specs.powerNum === maxPower ? '🏆' : ''} · Moment: ${escapeHtml(c.specs.torque)} ${c.specs.torqueNum === maxTorque ? '🏆' : ''}`,
      `   🚀 0–100: <b>${escapeHtml(c.specs.accel)}</b> ${c.specs.accelNum === minAccel ? '🏆' : ''} · Maks: ${escapeHtml(c.specs.topSpeed)} ${c.specs.topSpeedNum === maxSpeed ? '🏆' : ''}`,
      `   🔋 Dvigatel: ${escapeHtml(c.specs.rangeOrEngine)} (${escapeHtml(c.specs.consumption)})`,
      `   🛞 Uzatma: ${escapeHtml(c.specs.drive)} · ${escapeHtml(c.specs.transmission)}`,
      `   📦 Yukxona: ${escapeHtml(c.specs.trunk)} ${c.specs.trunkNum === maxTrunk ? '🏆' : ''} · Vazn: ${escapeHtml(c.specs.weight)} · Klirens: ${escapeHtml(c.specs.clearance)}`,
      `   📖 <a href="${getWikipediaUrl(c.wikiTitle, 'en')}">Wikipedia maqolasi</a>`,
      ''
    );
  });

  const kb = [
    ...cars.map((c) => [
      { text: `🚘 ${c.brand} ${c.model}`, callback_data: `car:${c.id}` },
      { text: '❌ Olish', callback_data: `cmp_rm:${c.id}` },
    ]),
    [
      { text: '🔥 Superkarlar to‘plami', callback_data: 'cmp_preset:super' },
      { text: '⚡ EV to‘plami', callback_data: 'cmp_preset:ev' },
    ],
    [{ text: '🏔 VIP SUV to‘plami', callback_data: 'cmp_preset:suv' }],
  ];

  return sendText(chatId, lines.join('\n'), { reply_markup: { inline_keyboard: kb } });
}

// ==================== LEASE & TRADE-IN ====================
async function showLeaseScreen(chatId, carId, downPct = 20, months = 36, editMsgId = null) {
  const car = CARS.find((c) => c.id === carId) || CARS[0];
  const isEv = car.category === 'Elektromobil' && downPct === 0;
  const lease = calculateLease({
    price: car.price,
    downPct,
    months,
    annualRate: isEv ? 0.08 : 0.095,
  });

  const text = [
    `💳 <b>LIZING KALKULYATORI</b>`,
    `🚘 <b>${escapeHtml(car.brand)} ${escapeHtml(car.model)}</b>`,
    `💰 Narx: <b>${formatUSD(car.price)}</b> (${formatUZS(car.price)})`,
    '',
    `💵 Boshlang‘ich to‘lov (${downPct}%): <b>${formatUSD(lease.downAmount)}</b>`,
    `🏦 Qoldiq kredit: <b>${formatUSD(lease.principal)}</b>`,
    `📅 Muddat: <b>${months} oy</b> (${isEv ? '8% EV Aksiya' : '9.5% yillik'})`,
    `🔥 <b>Oylik to‘lov: ${formatUSD(lease.monthlyPayment)} / oy</b> (${formatUZS(lease.monthlyPayment)})`,
  ].join('\n');

  const markup = {
    inline_keyboard: [
      [0, 15, 20, 30, 50].map((d) => ({
        text: d === downPct ? `✅ ${d}%` : `${d}%`,
        callback_data: `lease:${car.id}:${d}:${months}`,
      })),
      [12, 24, 36, 48, 60].map((m) => ({
        text: m === months ? `✅ ${m} oy` : `${m} oy`,
        callback_data: `lease:${car.id}:${downPct}:${m}`,
      })),
      [{ text: '🧪 Ushbu shartda ariza qoldirish', callback_data: `book:${car.id}` }],
      [{ text: '🔙 Avtomobilga qaytish', callback_data: `car:${car.id}` }],
    ],
  };

  if (editMsgId) {
    try {
      return await tgCall('editMessageText', {
        chat_id: chatId,
        message_id: editMsgId,
        text,
        parse_mode: 'HTML',
        reply_markup: markup,
      });
    } catch {
      // fallback
    }
  }
  return sendText(chatId, text, { reply_markup: markup });
}

// ==================== OWNER NOTIFICATION & ADMIN ====================
async function notifyOwner(text) {
  if (!db.ownerChatId) return;
  try {
    await sendText(db.ownerChatId, text);
  } catch (err) {
    console.error('Ownerga yuborishda xato:', err.message);
  }
}

async function showOwnerPanel(chatId) {
  const userCount = Object.keys(db.users).length;
  const leadsCount = db.leads.length;
  const totalViews = Object.values(db.users).reduce((acc, u) => acc + (u.views || 0), 0);
  const totalFavs = Object.values(db.users).reduce((acc, u) => acc + (u.favorites?.length || 0), 0);

  const text = [
    `👑 <b>OWNER ADMIN PANEL</b> (@${OWNER_USERNAME})`,
    '',
    `👥 Jami foydalanuvchilar: <b>${userCount}</b>`,
    `📋 Kelgan arizalar: <b>${leadsCount}</b>`,
    `🚘 Katalogdagi modellar: <b>${CARS.length}</b>`,
    `👁 Ko‘rishlar soni: <b>${totalViews}</b>`,
    `❤️ Saralanganlar: <b>${totalFavs}</b>`,
    `📞 Asosiy raqam: <b>${OWNER_PHONE}</b>`,
    '',
    'Quyidagi boshqaruv vositalaridan foydalaning:',
  ].join('\n');

  return sendText(chatId, text, {
    reply_markup: {
      inline_keyboard: [
        [{ text: `📋 So‘nggi arizalar (${leadsCount})`, callback_data: 'admin:leads' }],
        [{ text: `👥 Foydalanuvchilar (${userCount})`, callback_data: 'admin:users' }],
        [{ text: '📢 Barchaga xabar yuborish (Broadcast)', callback_data: 'admin:broadcast' }],
        [{ text: '🌐 Saytni ochish', url: SITE_URL }],
      ],
    },
  });
}

// ==================== MENUS ====================
async function showCatalogMenu(chatId) {
  const catButtons = CATEGORIES.filter((c) => c !== 'Barchasi').map((cat) => {
    const count = CARS.filter((c) => c.category === cat || c.tags?.includes(cat)).length;
    return { text: `${cat} (${count})`, callback_data: `list:cat_${cat}:0` };
  });

  const rows = [];
  for (let i = 0; i < catButtons.length; i += 2) {
    rows.push(catButtons.slice(i, i + 2));
  }

  return sendText(
    chatId,
    `🚘 <b>AVTOMORA KATALOGI — ${CARS.length} TA PREMIUM AVTOMOBIL</b>\n\nKuzov turi, marka, byudjet yoki tezlik bo‘yicha tanlang:`,
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: `🔥 Barcha modellar (${CARS.length})`, callback_data: 'list:all:0' }],
          ...rows,
          [
            { text: '🏷 Markalar (42)', callback_data: 'menu:brands:0' },
            { text: '💰 Byudjet bo‘yicha', callback_data: 'menu:budget' },
          ],
          [
            { text: '🚀 Eng tezkor (0–100)', callback_data: 'list:top_fast:0' },
            { text: '⚡ Eng kuchli (HP)', callback_data: 'list:top_power:0' },
          ],
        ],
      },
    }
  );
}

async function showBrandsMenu(chatId, page = 0, editMsgId = null) {
  const brands = Array.from(new Set(CARS.map((c) => c.brand))).sort();
  const perPage = 12;
  const totalPages = Math.ceil(brands.length / perPage);
  const safePage = Math.max(0, Math.min(page, totalPages - 1));
  const slice = brands.slice(safePage * perPage, (safePage + 1) * perPage);

  const kb = [];
  for (let i = 0; i < slice.length; i += 2) {
    const row = slice.slice(i, i + 2).map((b) => ({
      text: `${b} (${CARS.filter((c) => c.brand === b).length})`,
      callback_data: `list:brand_${b}:0`,
    }));
    kb.push(row);
  }
  const nav = [];
  if (safePage > 0) nav.push({ text: '⬅️ Oldingi', callback_data: `menu:brands:${safePage - 1}` });
  if (safePage < totalPages - 1) nav.push({ text: 'Keyingi ➡️', callback_data: `menu:brands:${safePage + 1}` });
  if (nav.length) kb.push(nav);
  kb.push([{ text: '🔙 Katalog', callback_data: 'menu:catalog' }]);

  const payload = {
    chat_id: chatId,
    text: `🏷 <b>Barcha Markalar (${brands.length} ta)</b> — Sahifa ${safePage + 1}/${totalPages}:`,
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: kb },
  };
  if (editMsgId) {
    try {
      return await tgCall('editMessageText', { ...payload, message_id: editMsgId });
    } catch {
      // fallback
    }
  }
  return tgCall('sendMessage', payload);
}

// ==================== MESSAGE HANDLER ====================
async function handleMessage(msg) {
  const chatId = msg.chat.id;
  const user = ensureUser(msg.from, chatId);
  const uid = String(msg.from.id);
  const owner = isOwner(msg.from);
  const text = (msg.text || '').trim();
  const state = db.states[uid];

  // Handle contact sharing (phone number)
  if (msg.contact && state?.step === 'await_phone') {
    const phone = msg.contact.phone_number;
    const car = CARS.find((c) => c.id === state.carId);
    const lead = {
      id: Date.now(),
      userId: uid,
      username: msg.from.username ? `@${msg.from.username}` : msg.from.first_name,
      phone,
      car: car ? `${car.brand} ${car.model}` : 'Umumiy murojaat',
      createdAt: new Date().toISOString(),
    };
    db.leads.unshift(lead);
    delete db.states[uid];
    saveDb();

    await sendText(
      chatId,
      `✅ <b>Arizangiz qabul qilindi!</b>\n\nModel: <b>${escapeHtml(lead.car)}</b>\nRaqam: <b>${escapeHtml(phone)}</b>\n\nTez orada siz bilan bog‘lanamiz yoki bevosita ${OWNER_PHONE} raqamiga qo‘ng‘iroq qilishingiz mumkin!`,
      { reply_markup: mainKeyboard(owner) }
    );

    await notifyOwner(
      `🔔 <b>YANGI ARIZA (TELEGRAM BOT)</b>\n\n👤 Mijoz: ${escapeHtml(msg.from.first_name)} (${escapeHtml(lead.username)})\n📞 Tel: <b>${escapeHtml(phone)}</b>\n🚘 Model: <b>${escapeHtml(lead.car)}</b>`
    );
    return;
  }

  // Handle stateful text inputs
  if (state && text && !text.startsWith('/')) {
    if (state.step === 'await_phone') {
      const lead = {
        id: Date.now(),
        userId: uid,
        username: msg.from.username ? `@${msg.from.username}` : msg.from.first_name,
        phone: text,
        car: state.carTitle || 'Test-drive / Konsultatsiya',
        createdAt: new Date().toISOString(),
      };
      db.leads.unshift(lead);
      delete db.states[uid];
      saveDb();

      await sendText(
        chatId,
        `✅ <b>Rahmat! Arizangiz qabul qilindi.</b>\n\n🚘 <b>${escapeHtml(lead.car)}</b>\n📞 <b>${escapeHtml(text)}</b>\nMenejerimiz tez orada bog‘lanadi!`,
        { reply_markup: mainKeyboard(owner) }
      );
      await notifyOwner(
        `🔔 <b>YANGI ARIZA (TELEGRAM BOT)</b>\n\n👤 Mijoz: ${escapeHtml(msg.from.first_name)} (${escapeHtml(lead.username)})\n📞 Tel: <b>${escapeHtml(text)}</b>\n🚘 Model: <b>${escapeHtml(lead.car)}</b>`
      );
      return;
    }

    if (state.step === 'await_wiki') {
      delete db.states[uid];
      saveDb();
      const summary = await fetchWikipediaSummary(text);
      const url = summary?.url || getWikipediaUrl(text, 'en');
      const reply = summary?.extract
        ? `🌐 <b>Wikipedia (${summary.lang.toUpperCase()}): ${escapeHtml(summary.title)}</b>\n\n${escapeHtml(summary.extract)}\n\n🔗 <a href="${url}">To‘liq maqolani o‘qish</a>`
        : `🌐 <b>Wikipedia havolasi:</b> <a href="${url}">${escapeHtml(text)}</a>`;
      return sendText(chatId, reply);
    }

    if (state.step === 'await_broadcast' && owner) {
      delete db.states[uid];
      saveDb();
      let sent = 0;
      for (const u of Object.values(db.users)) {
        if (!u.chatId) continue;
        try {
          await sendText(u.chatId, `📢 <b>AVTOMORA YANGILIGI</b>\n\n${escapeHtml(text)}`);
          sent++;
        } catch {
          // user blocked bot
        }
      }
      return sendText(chatId, `✅ Xabar <b>${sent}</b> ta foydalanuvchiga muvaffaqiyatli yuborildi!`);
    }

    if (state.step === 'await_search') {
      delete db.states[uid];
      saveDb();
      const q = text.toLowerCase();
      const found = CARS.filter((c) =>
        `${c.brand} ${c.model} ${c.category} ${c.specs.rangeOrEngine}`.toLowerCase().includes(q)
      );
      if (found.length === 0) {
        return sendText(chatId, `😔 "<b>${escapeHtml(text)}</b>" bo‘yicha avtomobil topilmadi. Masalan: <i>Porsche, BYD, Ferrari, Zeekr, Tesla</i> deb yozib ko‘ring.`);
      }
      const key = `search_${q.slice(0, 40)}`;
      return showCarList(chatId, found, `Qidiruv natijalari: "${text}"`, key, 0);
    }
  }

  // Deep link /start car_<id>
  if (text.startsWith('/start')) {
    const parts = text.split(/\s+/);
    if (parts[1]?.startsWith('car_')) {
      const carId = parts[1].slice(4);
      await sendText(
        chatId,
        `Assalomu alaykum, <b>${escapeHtml(msg.from.first_name)}</b>! Avtomora rasmiy botiga xush kelibsiz.`,
        { reply_markup: mainKeyboard(owner) }
      );
      return sendCarDetails(chatId, carId, user);
    }

    const ownerBadge = owner ? `\n\n👑 <b>Siz Owner (@${OWNER_USERNAME}) sifatida tasdiqlandingiz!</b> Barcha sayt va bot arizalari sizga yuboriladi.` : '';
    return sendText(
      chatId,
      [
        `Assalomu alaykum, <b>${escapeHtml(msg.from.first_name)}</b>! 🚘`,
        `<b>Avtomora Motors</b> rasmiy botiga xush kelibsiz!`,
        '',
        `✨ Bizda <b>${CARS.length}</b> dan ortiq premium va elektr avtomobillar mavjud:`,
        `• Katalog va aqlli qidiruv`,
        `• 2–4 mashinani yonma-yon katta taqqoslash`,
        `• Lizing va Trade-in kalkulyatorlari`,
        `• Avtomatik Wikipedia ma’lumotnomasi`,
        `• Tezkor test-drive va bevosita aloqa: ${OWNER_PHONE} · @${OWNER_USERNAME}`,
        ownerBadge,
      ].join('\n'),
      { reply_markup: mainKeyboard(owner) }
    );
  }

  if (text.startsWith('/admin') || text.startsWith('👑 Owner Panel')) {
    if (!owner) {
      return sendText(chatId, `⛔ Bu bo‘lim faqat bot egasi (@${OWNER_USERNAME}) uchun!`);
    }
    return showOwnerPanel(chatId);
  }

  if (text.startsWith('/katalog') || text.startsWith('🚘 Katalog')) {
    return showCatalogMenu(chatId);
  }

  if (text.startsWith('/search') || text === '🔍 Qidiruv') {
    const query = text.replace(/^\/search\s*/i, '').trim();
    if (query && text.startsWith('/search')) {
      const found = CARS.filter((c) =>
        `${c.brand} ${c.model} ${c.category} ${c.specs.rangeOrEngine}`.toLowerCase().includes(query.toLowerCase())
      );
      if (found.length === 0) {
        return sendText(chatId, `😔 "<b>${escapeHtml(query)}</b>" bo‘yicha avtomobil topilmadi.`);
      }
      return showCarList(chatId, found, `Qidiruv: "${query}"`, `search_${query.toLowerCase().slice(0, 40)}`, 0);
    }
    db.states[uid] = { step: 'await_search' };
    saveDb();
    return sendText(chatId, '🔍 Qidirayotgan marka yoki model nomini yozing (masalan: <i>Porsche 911, BYD, Ferrari, Zeekr, Range Rover</i>):');
  }

  if (text === '/random' || text === '🎲 Tasodifiy Model') {
    const pick = CARS[Math.floor(Math.random() * CARS.length)];
    return sendCarDetails(chatId, pick.id, user);
  }

  if (text === '/compare' || text === '⚖️ Taqqoslash') {
    return showComparison(chatId, user);
  }

  if (text === '/lease' || text === '💳 Lizing Kalkulyatori') {
    return showLeaseScreen(chatId, user.compareIds?.[0] || CARS[2].id, 20, 36);
  }

  if (text === '/ev' || text === '⚡ 0% EV Aksiya') {
    const evs = CARS.filter((c) => c.category === 'Elektromobil');
    return showCarList(chatId, evs, '⚡ 0% Boshlang‘ich To‘lov Elektromobillari', 'cat_Elektromobil', 0);
  }

  if (text === '/tradein' || text === '🔄 Trade-in Baholash') {
    return sendText(
      chatId,
      `🔄 <b>TRADE-IN ALMASHTIRISH (+$3,000 BONUS)</b>\n\nJoriy avtomobilingiz toifasini tanlang — taxminiy qiymatni darhol hisoblab beramiz:`,
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🚗 Ekonom sedan (Cobalt/Onix/Gentra)', callback_data: 'trade:18000' }],
            [{ text: '🚙 O‘rta klass (Malibu/K5/Sonata)', callback_data: 'trade:28000' }],
            [{ text: '⚡ Biznes / EV (Camry/BYD Han)', callback_data: 'trade:45000' }],
            [{ text: '🏔 Premium SUV (Prado/BMW/Mercedes)', callback_data: 'trade:78000' }],
            [{ text: '👑 Flagman Luks (LC300/S-Class/RR)', callback_data: 'trade:130000' }],
          ],
        },
      }
    );
  }

  if (text.startsWith('/wiki') || text === '🌐 Wikipedia') {
    const q = text.replace(/^\/wiki\s*/i, '').trim();
    if (q && text.startsWith('/wiki')) {
      const summary = await fetchWikipediaSummary(q);
      const url = summary?.url || getWikipediaUrl(q, 'en');
      return sendText(
        chatId,
        summary?.extract
          ? `🌐 <b>Wikipedia: ${escapeHtml(summary.title)}</b>\n\n${escapeHtml(summary.extract)}\n\n🔗 <a href="${url}">Maqolani ochish</a>`
          : `🌐 <a href="${url}">Wikipedia’da "${escapeHtml(q)}" sahifasini ochish</a>`
      );
    }
    db.states[uid] = { step: 'await_wiki' };
    saveDb();
    return sendText(chatId, '🌐 Wikipedia’dan qaysi avtomobil haqida ma’lumot izlaymiz? Nomini yozing (masalan: <i>Lamborghini Revuelto</i>):');
  }

  if (text === '/favs' || text === '❤️ Saralanganlar') {
    const favCars = CARS.filter((c) => user.favorites?.includes(c.id));
    if (favCars.length === 0) {
      return sendText(chatId, '❤️ Hozircha saralangan avtomobillar yo‘q. Katalogdan yoqqan modelingizga ❤️ bosing!');
    }
    return showCarList(chatId, favCars, '❤️ Sizning Saralangan Modellaringiz', 'favs', 0);
  }

  if (text === '/contact' || text === '📍 Filiallar & Aloqa') {
    const branchLines = SITE_CONFIG.branches.map(
      (b) => `📍 <b>${escapeHtml(b.name)}</b>\n    ${escapeHtml(b.address)} · 🕒 ${escapeHtml(b.hours)}`
    );
    return sendText(
      chatId,
      [
        `📞 <b>BEVOSITA ALOQA VA SHOURUMLAR</b>`,
        '',
        `👤 Mas’ul: <b>@${OWNER_USERNAME}</b>`,
        `📱 Telefon: <b>${OWNER_PHONE}</b>`,
        `🌐 Veb-sayt: ${SITE_URL}`,
        '',
        ...branchLines,
      ].join('\n'),
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: `💬 @${OWNER_USERNAME} ga yozish`, url: `https://t.me/${OWNER_USERNAME}` }],
            [{ text: '📞 Qayta qo‘ng‘iroq so‘rash', callback_data: 'book:general' }],
          ],
        },
      }
    );
  }

  if (text === '/faq' || text === '❓ Savol-javob') {
    const faqText = FAQS.map((f, i) => `<b>${i + 1}. ${escapeHtml(f.q)}</b>\n${escapeHtml(f.a)}`).join('\n\n');
    return sendText(chatId, `❓ <b>KO‘P BERILADIGAN SAVOLLAR</b>\n\n${faqText}`);
  }

  if (text === '💱 Valyuta (USD/UZS)') {
    user.currency = user.currency === 'USD' ? 'UZS' : 'USD';
    saveDb();
    return sendText(chatId, `💱 Valyuta rejimi o‘zgartirildi: <b>${user.currency}</b>`);
  }

  if (text === '/help') {
    return sendText(
      chatId,
      [
        'ℹ️ <b>Buyruqlar ro‘yxati:</b>',
        '/start — Bosh menyu',
        `/katalog — ${CARS.length}+ avtomobil katalogi`,
        '/search <nom> — Tezkor qidiruv',
        '/compare — 2–4 modelni taqqoslash',
        '/lease — Lizing kalkulyatori',
        '/tradein — Trade-in baholash',
        '/ev — 0% EV aksiyasi',
        '/wiki <model> — Wikipedia ma’lumoti',
        '/favs — Saralanganlar',
        '/random — Tasodifiy mashina',
        '/contact — Filiallar va telefon',
        owner ? '/admin — Owner Admin Panel' : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
  }

  // Direct text fallback: try searching cars!
  if (text.length >= 2) {
    const q = text.toLowerCase();
    const found = CARS.filter((c) =>
      `${c.brand} ${c.model} ${c.category} ${c.specs.rangeOrEngine}`.toLowerCase().includes(q)
    );
    if (found.length > 0) {
      return showCarList(chatId, found, `🔍 "${text}" bo‘yicha topildi`, `search_${q.slice(0, 40)}`, 0);
    }
  }

  return sendText(
    chatId,
    `Tushunmadim 😊 Pastdagi menyudan foydalaning yoki qiziqtirgan mashina nomini yozing (masalan: <i>Porsche, BYD, BMW</i>).`
  );
}

// ==================== CALLBACK QUERY HANDLER ====================
async function handleCallback(cq) {
  const chatId = cq.message?.chat?.id;
  const msgId = cq.message?.message_id;
  const user = ensureUser(cq.from, chatId);
  const uid = String(cq.from.id);
  const data = cq.data || '';

  try {
    if (data === 'menu:catalog') {
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return showCatalogMenu(chatId);
    }

    if (data.startsWith('menu:brands:')) {
      const page = Number(data.split(':')[2] || 0);
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return showBrandsMenu(chatId, page, msgId);
    }

    if (data === 'menu:budget') {
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return sendText(chatId, '💰 <b>Byudjet bo‘yicha tanlang:</b>', {
        reply_markup: {
          inline_keyboard: [
            [{ text: '$60,000 gacha', callback_data: 'list:budget_under60:0' }],
            [{ text: '$60,000 – $110,000', callback_data: 'list:budget_60_110:0' }],
            [{ text: '$110,000 – $180,000', callback_data: 'list:budget_110_180:0' }],
            [{ text: '$180,000 dan yuqori', callback_data: 'list:budget_over180:0' }],
            [{ text: '🔙 Katalog', callback_data: 'menu:catalog' }],
          ],
        },
      });
    }

    if (data.startsWith('list:')) {
      const lastColon = data.lastIndexOf(':');
      const filterKey = data.slice(5, lastColon);
      const pageStr = data.slice(lastColon + 1);
      const list = filterCarsByKey(filterKey, user);
      const label = filterKey === 'favs'
        ? 'Saralanganlar'
        : filterKey.startsWith('search_')
        ? `Qidiruv: ${filterKey.slice(7)}`
        : filterKey.replace(/^(cat_|brand_)/, '');
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return showCarList(chatId, list, `Katalog: ${label === 'all' ? 'Barchasi' : label}`, filterKey, Number(pageStr || 0), msgId);
    }

    if (data.startsWith('car:')) {
      const carId = data.slice(4);
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return sendCarDetails(chatId, carId, user);
    }

    if (data.startsWith('fav:')) {
      const carId = data.slice(4);
      const exists = user.favorites.includes(carId);
      user.favorites = exists
        ? user.favorites.filter((x) => x !== carId)
        : [...user.favorites, carId];
      saveDb();
      await tgCall('answerCallbackQuery', {
        callback_query_id: cq.id,
        text: exists ? 'Saralanganlardan olib tashlandi' : '❤️ Saralanganlarga qo‘shildi!',
      });
      const car = CARS.find((c) => c.id === carId);
      if (car && msgId) {
        try {
          await tgCall('editMessageReplyMarkup', {
            chat_id: chatId,
            message_id: msgId,
            reply_markup: buildCarButtons(car, user),
          });
        } catch {
          // ignore
        }
      }
      return;
    }

    if (data.startsWith('cmp_toggle:')) {
      const carId = data.slice(11);
      const exists = user.compareIds.includes(carId);
      if (exists) {
        user.compareIds = user.compareIds.filter((x) => x !== carId);
      } else {
        if (user.compareIds.length >= 4) {
          user.compareIds = [...user.compareIds.slice(1), carId];
        } else {
          user.compareIds = [...user.compareIds, carId];
        }
      }
      saveDb();
      await tgCall('answerCallbackQuery', {
        callback_query_id: cq.id,
        text: exists
          ? `Taqqoslashdan olindi (${user.compareIds.length}/4)`
          : `⚖️ Taqqoslashga qo‘shildi (${user.compareIds.length}/4)!`,
      });
      const car = CARS.find((c) => c.id === carId);
      if (car && msgId) {
        try {
          await tgCall('editMessageReplyMarkup', {
            chat_id: chatId,
            message_id: msgId,
            reply_markup: buildCarButtons(car, user),
          });
        } catch {
          // ignore
        }
      }
      return;
    }

    if (data.startsWith('cmp_rm:')) {
      const carId = data.slice(7);
      user.compareIds = user.compareIds.filter((x) => x !== carId);
      saveDb();
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id, text: 'Olib tashlandi' });
      return showComparison(chatId, user);
    }

    if (data === 'cmp_view') {
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return showComparison(chatId, user);
    }

    if (data.startsWith('cmp_preset:')) {
      const key = data.split(':')[1];
      if (key === 'super') {
        user.compareIds = ['porsche-911-gt3-rs', 'ferrari-296-gtb', 'lamborghini-revuelto', 'mclaren-750s'];
      } else if (key === 'ev') {
        user.compareIds = ['tesla-model-s-plaid', 'zeekr-001-fr', 'byd-yangwang-u9', 'porsche-taycan-turbo-gt'];
      } else {
        user.compareIds = ['range-rover-autobiography', 'mercedes-g63-amg', 'lexus-lx600-vip', 'rolls-cullinan-ii'];
      }
      saveDb();
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return showComparison(chatId, user);
    }

    if (data.startsWith('lease:')) {
      const [, carId, downStr, monthsStr] = data.split(':');
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return showLeaseScreen(chatId, carId, Number(downStr), Number(monthsStr), msgId && cq.message.text ? msgId : null);
    }

    if (data.startsWith('wiki:')) {
      const carId = data.slice(5);
      const car = CARS.find((c) => c.id === carId);
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id, text: 'Wikipedia yuklanmoqda...' });
      if (!car) return;
      const summary = await fetchWikipediaSummary(car.wikiTitle);
      const url = summary?.url || getWikipediaUrl(car.wikiTitle, 'en');
      const reply = summary?.extract
        ? `📖 <b>Wikipedia (${summary.lang.toUpperCase()}): ${escapeHtml(summary.title)}</b>\n\n${escapeHtml(summary.extract)}\n\n🔗 <a href="${url}">Wikipedia’da to‘liq o‘qish</a>`
        : `📖 <a href="${url}">${escapeHtml(car.brand)} ${escapeHtml(car.model)} — Wikipedia maqolasi</a>`;
      return sendText(chatId, reply);
    }

    if (data.startsWith('book:')) {
      const carId = data.slice(5);
      const car = CARS.find((c) => c.id === carId);
      db.states[uid] = {
        step: 'await_phone',
        carId: car?.id || null,
        carTitle: car ? `${car.brand} ${car.model}` : 'Umumiy konsultatsiya',
      };
      saveDb();
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return sendText(
        chatId,
        `📞 <b>${escapeHtml(db.states[uid].carTitle)}</b> bo‘yicha test-drive yoki maslahat olish uchun telefon raqamingizni yuboring (masalan: <code>+998 90 136 31 33</code>) yoki pastdagi tugmani bosing:`,
        {
          reply_markup: {
            keyboard: [
              [{ text: '📱 Telefon raqamimni yuborish', request_contact: true }],
              [{ text: `🚘 Katalog (${CARS.length})` }],
            ],
            resize_keyboard: true,
            one_time_keyboard: true,
          },
        }
      );
    }

    if (data.startsWith('trade:')) {
      const base = Number(data.slice(6));
      const est = Math.round(base * 0.85);
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
      return sendText(
        chatId,
        `🔄 <b>Taxminiy Trade-In baho:</b> ${formatUSD(est)} (+$3,000 bonus bilan <b>${formatUSD(est + 3000)}</b> gacha!)\n\nAniq baholash uchun mutaxassisimiz bilan bog‘laning: <b>${OWNER_PHONE}</b> · @${OWNER_USERNAME}`,
        {
          reply_markup: {
            inline_keyboard: [
              [{ text: '📞 Ariza qoldirish', callback_data: 'book:general' }],
              [{ text: `💬 @${OWNER_USERNAME}`, url: `https://t.me/${OWNER_USERNAME}` }],
            ],
          },
        }
      );
    }

    if (data.startsWith('admin:') && isOwner(cq.from)) {
      const action = data.split(':')[1];
      await tgCall('answerCallbackQuery', { callback_query_id: cq.id });

      if (action === 'leads') {
        if (db.leads.length === 0) {
          return sendText(chatId, '📋 Hozircha yangi arizalar yo‘q.');
        }
        const lines = db.leads.slice(0, 15).map(
          (l, i) => `${i + 1}. <b>${escapeHtml(l.car)}</b>\n   👤 ${escapeHtml(l.username)} · 📞 <code>${escapeHtml(l.phone)}</code>`
        );
        return sendText(chatId, `📋 <b>SO‘NGGI ARIZALAR (${db.leads.length})</b>\n\n${lines.join('\n\n')}`);
      }

      if (action === 'users') {
        const list = Object.values(db.users).slice(0, 25);
        const lines = list.map(
          (u, i) => `${i + 1}. ${escapeHtml(u.firstName)} (${u.username ? '@' + escapeHtml(u.username) : u.id}) — 👁 ${u.views || 0}`
        );
        return sendText(chatId, `👥 <b>FOYDALANUVCHILAR (${Object.keys(db.users).length})</b>\n\n${lines.join('\n')}`);
      }

      if (action === 'broadcast') {
        db.states[uid] = { step: 'await_broadcast' };
        saveDb();
        return sendText(chatId, '📢 Barcha foydalanuvchilarga yuboriladigan e’lon matnini yozing:');
      }
    }

    await tgCall('answerCallbackQuery', { callback_query_id: cq.id });
  } catch (err) {
    console.error('Callback xatosi:', err.message);
  }
}

// ==================== INLINE QUERY HANDLER ====================
async function handleInlineQuery(iq) {
  const q = (iq.query || '').trim().toLowerCase();
  const matches = (q
    ? CARS.filter((c) => `${c.brand} ${c.model} ${c.category}`.toLowerCase().includes(q))
    : CARS
  ).slice(0, 15);

  const results = matches.map((c) => ({
    type: 'article',
    id: c.id,
    title: `${c.brand} ${c.model} — ${formatUSD(c.price)}`,
    description: `${c.category} · ${c.specs.power} · 0–100: ${c.specs.accel} · ${c.specs.rangeOrEngine}`,
    input_message_content: {
      message_text: buildCarCaption(c, 'USD') + `\n\n🌐 <a href="${getWikipediaUrl(c.wikiTitle, 'en')}">Wikipedia</a> · 💬 @${OWNER_USERNAME}`,
      parse_mode: 'HTML',
    },
  }));

  try {
    await tgCall('answerInlineQuery', {
      inline_query_id: iq.id,
      results,
      cache_time: 60,
    });
  } catch (err) {
    console.error('InlineQuery xato:', err.message);
  }
}

// ==================== STARTUP & LONG POLLING ====================
async function start() {
  const me = await tgCall('getMe');
  console.log(`✅ Bot ishga tushdi: @${me.username} (ID: ${me.id})`);
  console.log(`👑 Owner: @${OWNER_USERNAME} | Tel: ${OWNER_PHONE}`);
  console.log(`🚘 Katalog yuklandi: ${CARS.length} ta avtomobil`);

  await tgCall('setMyCommands', {
    commands: [
      { command: 'start', description: 'Bosh menyu va Avtomora saloni' },
      { command: 'katalog', description: `${CARS.length}+ avtomobil katalogi` },
      { command: 'search', description: 'Avtomobil qidirish' },
      { command: 'compare', description: '2–4 mashinani taqqoslash' },
      { command: 'lease', description: 'Lizing kalkulyatori' },
      { command: 'tradein', description: 'Trade-in baholash' },
      { command: 'ev', description: '0% EV aksiyasi modellari' },
      { command: 'wiki', description: 'Wikipedia ma’lumot izlash' },
      { command: 'favs', description: 'Saralangan avtomobillar' },
      { command: 'random', description: 'Tasodifiy avtomobil tavsiyasi' },
      { command: 'contact', description: 'Filiallar va @komoliddin_2013' },
      { command: 'admin', description: 'Owner Admin Panel' },
    ],
  });

  // Check if --verify-only flag is passed (used for automated verification)
  if (process.argv.includes('--verify-only')) {
    console.log('✅ --verify-only muvaffaqiyatli yakunlandi!');
    process.exit(0);
  }

  let offset = 0;
  while (true) {
    try {
      const updates = await tgCall('getUpdates', {
        offset,
        timeout: 25,
        allowed_updates: ['message', 'callback_query', 'inline_query'],
      });
      for (const u of updates) {
        offset = u.update_id + 1;
        if (u.message) await handleMessage(u.message);
        else if (u.callback_query) await handleCallback(u.callback_query);
        else if (u.inline_query) await handleInlineQuery(u.inline_query);
      }
    } catch (err) {
      console.error('Polling xatosi:', err.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

start().catch((err) => {
  console.error('Fatal xato:', err);
  process.exit(1);
});
