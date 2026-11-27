export const CATEGORIES = [
  'Barchasi',
  'Elektromobil',
  'Krossover',
  'Sedan',
  'Sport',
  'Gran Turismo',
  'Gibrid',
];

export const PURPOSES = ['Sotib olish', 'Lizing', 'Ijara'];

export const BUDGET_RANGES = [
  { label: 'Barcha narxlar', value: 'all' },
  { label: '$60,000 gacha', value: 'under-60' },
  { label: '$60,000 – $110,000', value: '60-110' },
  { label: '$110,000 – $180,000', value: '110-180' },
  { label: '$180,000 – $300,000', value: '180-300' },
  { label: '$300,000 dan yuqori', value: 'over-300' },
];

export const VALUE_PROPS = [
  {
    id: 'warranty',
    icon: 'shield',
    title: '5 Yillik Rasmiy Kafolat',
    desc: 'Barcha avtomobillar zavod kafolati va to\u2018liq texnik nazorat bilan taqdim etiladi.',
  },
  {
    id: 'experts',
    icon: 'experts',
    title: 'Tajribali Ekspertlar',
    desc: 'Shaxsiy avto-maslahatchilar sizga mos modelni tanlashda yordam beradi.',
  },
  {
    id: 'pricing',
    icon: 'price',
    title: 'Eng Qulay Narx Kafolati',
    desc: 'Yashirin to\u2018lovlarsiz shaffof shartnoma, qulay lizing va trade-in imkoniyati.',
  },
  {
    id: 'support',
    icon: 'support',
    title: '24/7 Yo\u2018l Yordami',
    desc: 'Istalgan vaqtda tezkor servis, evakuator va masofaviy qo\u2018llab-quvvatlash.',
  },
];

const COLOR_PALETTES = {
  sport: [
    { name: 'Chalk Oq', hex: '#E4E2DC' },
    { name: 'Bazalt Qora', hex: '#1F2326' },
    { name: 'Rosso Qizil', hex: '#B81D24' },
  ],
  luxury: [
    { name: 'Obsidian Qora', hex: '#181A1D' },
    { name: 'Selenit Kulrang', hex: '#71767C' },
    { name: 'Olmos Oq', hex: '#F3F2EE' },
  ],
  ev: [
    { name: 'Carrara Oq', hex: '#F2F3F0' },
    { name: 'Mat Zumrad', hex: '#1C352B' },
    { name: 'Dolomit Kumush', hex: '#B4BAC0' },
  ],
  suv: [
    { name: 'Batumi Oltin', hex: '#C2A882' },
    { name: 'Santorini Qora', hex: '#1C1E21' },
    { name: 'Charente Kulrang', hex: '#63615C' },
  ],
};

const FEATURES_BY_CAT = {
  Elektromobil: ['800V Tezkor Quvvat', 'Issiqlik Nasosi', 'Avtopilot Pro', '360° HD Kamera', 'Havo Tozalash HEPA'],
  Krossover: ['Pnevmatik Osma', '4-Zona Iqlim', 'Matrix LED Chiroqlar', 'Massajli O\u2018rindiqlar', '360° Off-Road Kamera'],
  Sedan: ['Pnevmatik Osma', 'Burmester / Harman Audio', 'Orqa Executive Paket', 'Shovqin Izolyatsiya', 'Tungi Ko\u2018rish Tizimi'],
  Sport: ['Karbon-Keramik Tormoz', 'Launch Control', 'Aktiv Aerodinamika', 'Sport Egzoz Tizimi', 'Alcantara Rul'],
  'Gran Turismo': ['Qo\u2018lda Tikilgan Charm', 'Moslashuvchan Shassi', 'Hi-Fi Reference Audio', 'Panoramali Tom', 'Kechki Kruiz Nazorati'],
  Gibrid: ['Plug-in Gibrid Tizim', 'Elektr Shahar Rejimi', 'Pnevmatik Osma', 'Head-Up Displey', 'Adaptiv Kruiz'],
};

function makeCar([
  id,
  brand,
  model,
  category,
  price,
  powerNum,
  torqueNum,
  accelNum,
  topSpeedNum,
  rangeOrEngine,
  fuelType,
  consumption,
  drive,
  transmission,
  seats,
  trunkNum,
  weightNum,
  lengthNum,
  clearanceNum,
  image,
  wikiTitle,
  badge,
  shortDesc,
  year = 2026,
  tagsExtra = [],
  rating = 4.8,
  reviewsCount = 95,
]) {
  const tags = Array.from(new Set([category, ...tagsExtra]));
  const paletteKey =
    category === 'Elektromobil' || category === 'Gibrid'
      ? 'ev'
      : category === 'Krossover'
      ? 'suv'
      : category === 'Sport'
      ? 'sport'
      : 'luxury';

  return {
    id,
    brand,
    model,
    year,
    category,
    tags,
    purposes: ['Sotib olish', 'Lizing', 'Ijara'],
    price,
    dailyRent: Math.max(95, Math.round((price * 0.0026) / 5) * 5),
    rating,
    reviewsCount,
    badge,
    shortDesc,
    image,
    imgPosition: 'center center',
    wikiTitle,
    features: FEATURES_BY_CAT[category] || FEATURES_BY_CAT.Sedan,
    specs: {
      power: `${powerNum.toLocaleString('en-US')} ot kuchi`,
      powerNum,
      torque: `${torqueNum.toLocaleString('en-US')} Nm`,
      torqueNum,
      accel: `${accelNum} s`,
      accelNum,
      topSpeed: `${topSpeedNum} km/soat`,
      topSpeedNum,
      rangeOrEngine,
      fuelType,
      consumption,
      drive,
      transmission,
      seats,
      trunk: `${trunkNum} L`,
      trunkNum,
      weight: `${weightNum.toLocaleString('en-US')} kg`,
      weightNum,
      length: `${lengthNum.toLocaleString('en-US')} mm`,
      lengthNum,
      clearance: `${clearanceNum} mm`,
      clearanceNum,
      warranty: category === 'Elektromobil' ? '8 yil batareya / 5 yil kuzov' : '5 yil / 150,000 km',
      safety: '5★ Euro NCAP · 10 xavfsizlik yostig\u2018i',
    },
    colors: COLOR_PALETTES[paletteKey],
  };
}

const RAW_CARS = [
  // ==================== PORSCHE (7) ====================
  ['porsche-911-carrera-s', 'Porsche', '911 Carrera S', 'Sport', 148500, 450, 530, 3.5, 308, '3.0L Twin-Turbo', 'Benzin', '10.1 L/100km', 'Orqa (RWD)', '8-bosqich PDK', '2+2 o\u2018rindiq', 132, 1515, 4519, 108, '/images/car-porsche.jpg', 'Porsche 911', 'Flagman Sport', 'Afsonaviy muvozanat, 450 ot kuchi va zamonaviy sport dinamikasi.', 2026, ['Gran Turismo'], 4.9, 184],
  ['porsche-911-gt3-rs', 'Porsche', '911 GT3 RS', 'Sport', 289000, 525, 465, 3.2, 296, '4.0L Atmosfera F6', 'Benzin', '13.4 L/100km', 'Orqa (RWD)', '7-bosqich PDK', '2 o\u2018rindiq', 112, 1450, 4572, 100, '/images/car-porsche-gt3.jpg', 'Porsche 911 GT3', 'Trek Afsonasi', '9,000 rpm atmosfera dvigatel va DRS faol orqa qanot.', 2026, [], 5.0, 142],
  ['porsche-taycan-cross', 'Porsche', 'Taycan 4S Cross Turismo', 'Elektromobil', 118500, 598, 710, 3.8, 240, '615 km (WLTP)', 'Elektro', '20.4 kWh/100km', 'Dual Motor AWD', '2-bosqich EV', '5 o\u2018rindiq', 446, 2280, 4974, 146, '/images/car-zeekr.jpg', 'Porsche Taycan', '0% Boshlang\u2018ich', '615 km elektr zaxira, pnevmatik osma va barcha yo\u2018llar uchun universallik.', 2026, ['Krossover'], 4.9, 192],
  ['porsche-taycan-turbo-gt', 'Porsche', 'Taycan Turbo GT', 'Elektromobil', 232000, 1034, 1240, 2.2, 305, '555 km (WLTP)', 'Elektro', '21.6 kWh/100km', 'Dual Motor AWD', '2-bosqich EV', '4 o\u2018rindiq', 366, 2220, 4968, 120, '/images/hero-car.jpg', 'Porsche Taycan', 'Eng Tezkor Porsche', '1,034 ot kuchli trekka tayyor elektr super sedan.', 2026, ['Sport', 'Sedan'], 5.0, 118],
  ['porsche-cayenne-turbo-gt', 'Porsche', 'Cayenne Turbo GT', 'Krossover', 198000, 659, 850, 3.3, 305, '4.0L V8 Twin-Turbo', 'Benzin', '14.1 L/100km', 'All-Wheel Drive', '8-bosqich Tiptronic', '4 o\u2018rindiq', 576, 2220, 4932, 185, '/images/car-suv-clean.jpg', 'Porsche Cayenne', 'Super SUV', 'Nyurburgring rekordchisi bo\u2018lgan eng tezkor kupe-krossover.', 2026, ['Sport'], 4.9, 156],
  ['porsche-panamera-turbo-e', 'Porsche', 'Panamera Turbo E-Hybrid', 'Gibrid', 191000, 680, 930, 3.2, 315, '4.0L V8 + E-Motor', 'Plug-in Gibrid', '3.1 L/100km', 'All-Wheel Drive', '8-bosqich PDK', '4 o\u2018rindiq', 421, 2360, 5054, 132, '/images/car-porsche.jpg', 'Porsche Panamera', 'Gibrid Biznes', 'Aktiv osma va 91 km sof elektr yurish masofasiga ega biznes liftbek.', 2026, ['Sedan', 'Gran Turismo'], 4.9, 134],
  ['porsche-macan-electric', 'Porsche', 'Macan Turbo Electric', 'Elektromobil', 105000, 639, 1130, 3.3, 260, '591 km (WLTP)', 'Elektro', '18.8 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 480, 2405, 4784, 184, '/images/car-ev-charge.jpg', 'Porsche Macan', 'Yangi EV SUV', '800V arxitektura va 21 daqiqada 10-80% quvvatlanish.', 2026, ['Krossover'], 4.8, 121],

  // ==================== MERCEDES-BENZ & MAYBACH (10) ====================
  ['mercedes-s580', 'Mercedes-Benz', 'S 580 4MATIC Executive', 'Sedan', 159000, 503, 700, 4.4, 250, '4.0L V8 Biturbo', 'Benzin', '10.6 L/100km', '4MATIC To\u2018liq', '9G-TRONIC', '5 o\u2018rindiq', 540, 2095, 5289, 128, '/images/car-mercedes.jpg', 'Mercedes-Benz S-Class', 'Biznes Klass', 'Sokin salon, pnevmatik osma va mutlaq hashamat namunasi.', 2026, [], 4.9, 245],
  ['mercedes-maybach-s680', 'Mercedes-Maybach', 'S 680 V12 Haute Voiture', 'Sedan', 245000, 621, 900, 4.5, 250, '6.0L V12 Biturbo', 'Benzin', '13.9 L/100km', '4MATIC To\u2018liq', '9G-TRONIC', '4 o\u2018rindiq', 495, 2350, 5469, 130, '/images/car-maybach.jpg', 'Mercedes-Maybach S-Class', 'Ultra Premium', 'V12 dvigatel, 2-rangli kuzov va shampan sovutgichli qirollik saloni.', 2026, ['Gran Turismo'], 5.0, 168],
  ['mercedes-g63-amg', 'Mercedes-AMG', 'G 63 Magno Edition', 'Krossover', 218000, 585, 850, 4.4, 220, '4.0L V8 Biturbo', 'Benzin', '14.7 L/100km', '4MATIC To\u2018liq', '9G AMG SPEEDSHIFT', '5 o\u2018rindiq', 667, 2560, 4873, 241, '/images/car-gclass.jpg', 'Mercedes-Benz G-Class', 'Kult Yo\u2018ltanlamas', 'Mat qora kuzov, 3 ta differensial blokirovkasi va AMG ovozi.', 2026, [], 4.9, 312],
  ['mercedes-eqs-580', 'Mercedes-Benz', 'EQS 580 4MATIC Sedan', 'Elektromobil', 132000, 544, 858, 4.1, 210, '717 km (WLTP)', 'Elektro', '18.9 kWh/100km', 'Dual Motor 4MATIC', '1-bosqich EV', '5 o\u2018rindiq', 610, 2585, 5216, 134, '/images/car-mercedes.jpg', 'Mercedes-Benz EQS', '717 km Zaxira', 'MBUX Hyperscreen 56 dyuymli shisha panel va rekord aerodinamika.', 2026, ['Sedan'], 4.8, 144],
  ['mercedes-amg-gt63', 'Mercedes-AMG', 'GT 63 S E-Performance', 'Gran Turismo', 212000, 816, 1420, 2.8, 320, '4.0L V8 + E-Motor', 'Plug-in Gibrid', '8.2 L/100km', '4MATIC+ AWD', '9G MCT', '2+2 o\u2018rindiq', 321, 2195, 4728, 112, '/images/car-audi.jpg', 'Mercedes-AMG GT', '816 Ot Kuchi', 'F1 texnologiyasidagi gibrid kupe — 2.8 soniyada 100 km/soat.', 2026, ['Sport', 'Gibrid'], 4.9, 129],
  ['mercedes-gls-600-maybach', 'Mercedes-Maybach', 'GLS 600 Night Series', 'Krossover', 196000, 557, 730, 4.9, 250, '4.0L V8 Mild-Hybrid', 'Gibrid', '12.4 L/100km', '4MATIC To\u2018liq', '9G-TRONIC', '4 o\u2018rindiq', 520, 2785, 5205, 215, '/images/car-maybach.jpg', 'Mercedes-Maybach GLS', 'VIP Krossover', 'Orqa o\u2018rindiqlarda to\u2018liq yotish burchagi va E-ACTIVE BODY CONTROL.', 2026, [], 4.9, 138],
  ['mercedes-e53-amg', 'Mercedes-AMG', 'E 53 Hybrid 4MATIC+', 'Gibrid', 102000, 585, 750, 3.8, 280, '3.0L I6 + E-Motor', 'Plug-in Gibrid', '2.4 L/100km', '4MATIC+ AWD', '9G TCT', '5 o\u2018rindiq', 490, 2240, 4949, 130, '/images/car-mercedes.jpg', 'Mercedes-Benz E-Class', 'Tejamkor Sport', '100 km sof elektr yurish va 585 ot kuchi kombinatsiyasi.', 2026, ['Sedan'], 4.8, 112],
  ['mercedes-cle-53', 'Mercedes-AMG', 'CLE 53 Coupé 4MATIC+', 'Gran Turismo', 96000, 449, 600, 4.2, 270, '3.0L I6 Twin-Scroll', 'Gibrid', '9.3 L/100km', '4MATIC+ AWD', '9G TCT', '4 o\u2018rindiq', 410, 1925, 4853, 122, '/images/car-cockpit.jpg', 'Mercedes-Benz CLE', 'Zamonaviy Kupe', 'Keng g\u2018ildirak bazasi va orqa o\u2018q burilish tizimi.', 2026, ['Sport'], 4.8, 88],
  ['mercedes-eqg-580', 'Mercedes-Benz', 'G 580 with EQ Technology', 'Elektromobil', 184000, 587, 1164, 4.7, 180, '473 km (WLTP)', 'Elektro', '27.7 kWh/100km', 'Quad-Motor AWD', '4x Mustaqil EV', '5 o\u2018rindiq', 555, 3085, 4624, 250, '/images/car-gclass.jpg', 'Mercedes-Benz G-Class', 'Elektr Gelik', 'G-Turn funksiyasi bilan joyida 360° aylanuvchi elektr afsona.', 2026, ['Krossover'], 4.9, 165],
  ['mercedes-sl63-amg', 'Mercedes-AMG', 'SL 63 Roadster', 'Sport', 189000, 585, 800, 3.6, 315, '4.0L V8 Biturbo', 'Benzin', '12.7 L/100km', '4MATIC+ AWD', '9G MCT', '2+2 o\u2018rindiq', 240, 1970, 4705, 115, '/images/car-ferrari-roma.jpg', 'Mercedes-AMG SL', 'Ochiq Tom', '15 soniyada ochiladigan mato tom va biturbo V8 quvvati.', 2026, ['Gran Turismo'], 4.8, 94],

  // ==================== BMW & BMW M (9) ====================
  ['bmw-m5-g90', 'BMW', 'M5 Competition Hybrid', 'Sedan', 125000, 727, 1000, 3.5, 305, '4.4L V8 + E-Motor', 'Plug-in Gibrid', '3.5 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '5 o\u2018rindiq', 466, 2435, 5096, 128, '/images/car-bmw-m5.jpg', 'BMW M5', 'Sport Sedan', '727 ot kuchli M Hybrid sportiv sedan — kuch va hashamat uyg\u2018unligi.', 2026, ['Sport', 'Gibrid'], 4.9, 204],
  ['bmw-m4-csl', 'BMW', 'M4 Competition xDrive', 'Sport', 108000, 530, 650, 3.5, 290, '3.0L I6 Twin-Turbo', 'Benzin', '10.1 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '4 o\u2018rindiq', 440, 1775, 4801, 120, '/images/car-bmw.jpg', 'BMW M4', 'Kuchli Kupe', 'Karbon tom, M Drift Analyzer va lazer faralar.', 2026, ['Gran Turismo'], 4.9, 179],
  ['bmw-x7-m60i', 'BMW', 'X7 M60i xDrive', 'Krossover', 142000, 530, 750, 4.7, 250, '4.4L V8 Twin-Turbo', 'Gibrid', '12.1 L/100km', 'xDrive AWD', '8-bosqich Sport', '7 o\u2018rindiq', 750, 2600, 5181, 221, '/images/car-bmw-x7.jpg', 'BMW X7', '7 O\u2018rindiqli SUV', 'Katta oila uchun Crystal Headlights va Bower & Wilkins audio.', 2026, [], 4.8, 189],
  ['bmw-i7-m70', 'BMW', 'i7 M70 xDrive', 'Elektromobil', 169000, 659, 1100, 3.7, 250, '560 km (WLTP)', 'Elektro', '20.8 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 500, 2695, 5391, 136, '/images/car-bmw-clean.jpg', 'BMW i7', '31" Kinoteatr', 'Orqa yo\u2018lovchilar uchun 8K 31.3 dyuymli Theatre Screen ekrani.', 2026, ['Sedan'], 4.9, 146],
  ['bmw-xm-label', 'BMW', 'XM Label Red', 'Gibrid', 185000, 748, 1000, 3.8, 290, '4.4L V8 + E-Motor', 'Plug-in Gibrid', '2.8 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '5 o\u2018rindiq', 527, 2720, 5110, 220, '/images/car-bmw-x7.jpg', 'BMW XM', 'Eng Kuchli M', 'BMW M tarixidagi eng kuchli seriyali model — 748 ot kuchi.', 2026, ['Krossover'], 4.8, 118],
  ['bmw-m8-gran-coupe', 'BMW', 'M8 Competition Gran Coupé', 'Gran Turismo', 152000, 625, 750, 3.2, 305, '4.4L V8 Twin-Turbo', 'Benzin', '11.4 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '5 o\u2018rindiq', 440, 1980, 5098, 126, '/images/car-bmw-m5.jpg', 'BMW M8', '4-Eshikli GT', 'Uzoq safarlar va trek tezligini birlashtirgan flagman gran kupe.', 2026, ['Sedan', 'Sport'], 4.9, 132],
  ['bmw-ix-m60', 'BMW', 'iX M60 xDrive', 'Elektromobil', 114000, 619, 1100, 3.8, 250, '561 km (WLTP)', 'Elektro', '21.9 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 500, 2584, 4953, 202, '/images/car-ev-charge.jpg', 'BMW iX', 'Futuristik EV', 'O\u2018z-o\u2018zini tiklovchi old panjara va Shy Tech interyer.', 2026, ['Krossover'], 4.7, 109],
  ['bmw-x5-m-comp', 'BMW', 'X5 M Competition', 'Krossover', 134000, 625, 750, 3.9, 290, '4.4L V8 Twin-Turbo', 'Gibrid', '12.9 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '5 o\u2018rindiq', 650, 2400, 4948, 214, '/images/car-bmw-x7.jpg', 'BMW X5', 'Dinamik SUV', '48V yumshoq gibrid yordamchi va trekka moslashgan M shassi.', 2026, ['Sport'], 4.8, 164],
  ['bmw-i5-m60', 'BMW', 'i5 M60 xDrive', 'Elektromobil', 86500, 601, 820, 3.8, 230, '516 km (WLTP)', 'Elektro', '18.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 490, 2305, 5060, 138, '/images/car-bmw-clean.jpg', 'BMW i5', 'Elektr Biznes', 'AirConsole o\u2018yin platformasi va Veganza ekologik charm salon.', 2026, ['Sedan'], 4.8, 97],

  // ==================== AUDI (8) ====================
  ['audi-rs-etron-gt', 'Audi', 'RS e-tron GT Performance', 'Elektromobil', 136000, 925, 1027, 2.5, 250, '609 km (WLTP)', 'Elektro', '18.7 kWh/100km', 'quattro Electric', '2-bosqich EV', '4 o\u2018rindiq', 350, 2320, 4989, 125, '/images/car-audi.jpg', 'Audi e-tron GT', 'Elektr Sport', '2.5 soniyada 100 km/soat tezlikka chiquvchi 925 ot kuchli gran-turismo.', 2026, ['Sport', 'Gran Turismo'], 4.9, 148],
  ['audi-r8-v10-gt', 'Audi', 'R8 V10 Performance GT', 'Sport', 254000, 620, 565, 3.4, 320, '5.2L V10 FSI', 'Benzin', '14.9 L/100km', 'Orqa (RWD)', '7-bosqich S tronic', '2 o\u2018rindiq', 112, 1570, 4429, 105, '/images/car-audi-r8.jpg', 'Audi R8', 'V10 Afsona', 'Markaziy joylashgan 5.2L V10 dvigatelli oxirgi avlod superkari.', 2026, [], 5.0, 137],
  ['audi-rs6-avant-gt', 'Audi', 'RS 6 Avant Performance', 'Gran Turismo', 139000, 630, 850, 3.4, 305, '4.0L V8 TFSI', 'Gibrid', '12.2 L/100km', 'quattro AWD', '8-bosqich tiptronic', '5 o\u2018rindiq', 565, 2090, 4995, 138, '/images/car-audi.jpg', 'Audi RS 6', 'Super Universal', 'Oila yukxonasi bilan superkar tezligini taqdim etuvchi afsona.', 2026, ['Sport'], 4.9, 198],
  ['audi-rs-q8-perf', 'Audi', 'RS Q8 Performance', 'Krossover', 146000, 640, 850, 3.6, 305, '4.0L V8 TFSI', 'Gibrid', '13.1 L/100km', 'quattro AWD', '8-bosqich tiptronic', '5 o\u2018rindiq', 605, 2275, 5022, 210, '/images/car-suv-clean.jpg', 'Audi Q8', 'Nyurburgring SUV', '640 ot kuchi va pnevmatik sport osma bilan jihozlangan krossover.', 2026, ['Sport'], 4.9, 151],
  ['audi-a8-l-horch', 'Audi', 'A8 L Horch Founder Edition', 'Sedan', 154000, 460, 660, 4.4, 250, '4.0L V8 TFSI', 'Gibrid', '10.9 L/100km', 'quattro AWD', '8-bosqich tiptronic', '4 o\u2018rindiq', 505, 2180, 5450, 132, '/images/car-mercedes.jpg', 'Audi A8', 'Luks Limuzin', 'Orqa oyoq massaji, OLED chiroqlar va aktiv yo\u2018l skaneri.', 2026, [], 4.8, 92],
  ['audi-q6-etron', 'Audi', 'SQ6 e-tron quattro', 'Elektromobil', 92000, 517, 820, 4.3, 230, '598 km (WLTP)', 'Elektro', '17.5 kWh/100km', 'quattro Electric', '1-bosqich EV', '5 o\u2018rindiq', 526, 2350, 4771, 185, '/images/car-ev-charge.jpg', 'Audi Q6 e-tron', 'PPE Platforma', '270 kW tezlikda quvvatlanuvchi yangi avlod elektr krossoveri.', 2026, ['Krossover'], 4.8, 84],
  ['audi-rs7-perf', 'Audi', 'RS 7 Sportback Performance', 'Sedan', 135000, 630, 850, 3.4, 305, '4.0L V8 TFSI', 'Gibrid', '12.1 L/100km', 'quattro AWD', '8-bosqich tiptronic', '5 o\u2018rindiq', 535, 2065, 5009, 128, '/images/car-audi.jpg', 'Audi RS7', 'Sport Fastback', 'Agresiv dizayn, lazer faralar va 630 ot kuchi.', 2026, ['Gran Turismo'], 4.9, 141],
  ['audi-q8-etron', 'Audi', 'SQ8 e-tron Sportback', 'Elektromobil', 98500, 503, 973, 4.5, 210, '513 km (WLTP)', 'Elektro', '22.8 kWh/100km', 'Tri-Motor quattro', '1-bosqich EV', '5 o\u2018rindiq', 528, 2650, 4915, 176, '/images/car-zeekr.jpg', 'Audi Q8 e-tron', '3 Motorli EV', 'Har bir orqa g\u2018ildirak uchun alohida elektr motorli vektorlash tizimi.', 2026, ['Krossover'], 4.7, 79],

  // ==================== RANGE ROVER & LAND ROVER (6) ====================
  ['range-rover-autobiography', 'Range Rover', 'Autobiography LWB', 'Krossover', 168000, 530, 750, 4.6, 250, '4.4L V8 Twin-Turbo', 'Benzin', '11.8 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 818, 2585, 5252, 295, '/images/car-rangerover.jpg', 'Range Rover', 'Eng Ommabop', 'Har qanday yo\u2018lda qirollik darajasidagi qulaylik va kuch.', 2026, [], 4.9, 276],
  ['range-rover-sv', 'Range Rover', 'SV Carmel Edition', 'Krossover', 248000, 615, 750, 4.4, 261, '4.4L V8 Mild-Hybrid', 'Gibrid', '11.6 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '4 o\u2018rindiq', 725, 2690, 5252, 295, '/images/car-rangerover.jpg', 'Range Rover', 'Bespok SV', 'Seramik tugmalar, elektr stolik va shaxsiy bar muzlatgichi.', 2026, [], 5.0, 91],
  ['range-rover-sport-sv', 'Range Rover', 'Sport SV Edition Two', 'Krossover', 182000, 635, 800, 3.8, 290, '4.4L V8 Mild-Hybrid', 'Gibrid', '11.9 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 647, 2485, 4946, 281, '/images/car-suv-clean.jpg', 'Range Rover Sport', 'Dinamik Flagman', '6D Dynamics gidravlik osma va karbon g\u2018ildiraklar.', 2026, ['Sport'], 4.9, 148],
  ['range-rover-velar-phev', 'Range Rover', 'Velar P400e Autobiography', 'Gibrid', 88000, 404, 640, 5.4, 209, '2.0L + E-Motor', 'Plug-in Gibrid', '2.1 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 503, 2280, 4797, 251, '/images/car-suv-clean.jpg', 'Range Rover Velar', 'Minimalist Dizayn', 'Avangard kuzov va 64 km sof elektr yurish imkoniyati.', 2026, ['Krossover'], 4.7, 114],
  ['defender-110-v8', 'Land Rover', 'Defender 110 OCTA', 'Krossover', 156000, 635, 750, 4.0, 250, '4.4L V8 Twin-Turbo', 'Gibrid', '13.2 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 786, 2510, 5018, 323, '/images/car-landcruiser.jpg', 'Land Rover Defender', 'Ekstremal Off-Road', '323 mm klirens va 1 metrgacha suvdan o\u2018tish qobiliyati.', 2026, [], 4.9, 162],
  ['range-rover-electric', 'Range Rover', 'Electric Flagship AWD', 'Elektromobil', 174000, 580, 880, 4.3, 230, '560 km (WLTP)', 'Elektro', '22.0 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 818, 2720, 5052, 295, '/images/car-rangerover.jpg', 'Range Rover', 'Birinchi EV RR', 'Mutlaqo jimjit va 800V tezkor quvvatlanishga ega elektr Range Rover.', 2026, ['Krossover'], 4.9, 86],

  // ==================== FERRARI (6) ====================
  ['ferrari-roma-spider', 'Ferrari', 'Roma Spider', 'Gran Turismo', 275000, 620, 760, 3.4, 320, '3.9L V8 Twin-Turbo', 'Benzin', '11.4 L/100km', 'Orqa (RWD)', '8-bosqich F1 DCT', '2+2 o\u2018rindiq', 255, 1556, 4656, 110, '/images/car-ferrari-roma.jpg', 'Ferrari Roma', 'Italiya Nafosati', 'Italiya go\u2018zalligi, 620 ot kuchi va 13.5 soniyada ochiluvchi tom.', 2026, ['Sport'], 5.0, 95],
  ['ferrari-296-gtb', 'Ferrari', '296 GTB', 'Sport', 342000, 830, 740, 2.9, 330, '3.0L V6 + E-Motor', 'Plug-in Gibrid', '6.4 L/100km', 'Orqa (RWD)', '8-bosqich F1 DCT', '2 o\u2018rindiq', 180, 1470, 4565, 105, '/images/car-ferrari-clean.jpg', 'Ferrari 296 GTB', '830 Ot Kuchi', 'Gibrid V6 superkar — F1 darajasidagi tezkor reaksiya.', 2026, ['Gibrid'], 5.0, 112],
  ['ferrari-purosangue', 'Ferrari', 'Purosangue V12', 'Krossover', 415000, 725, 716, 3.3, 310, '6.5L V12 Atmosfera', 'Benzin', '17.3 L/100km', '4RM-S AWD', '8-bosqich F1 DCT', '4 o\u2018rindiq', 473, 2033, 4973, 185, '/images/car-ferrari-clean.jpg', 'Ferrari Purosangue', 'V12 Krossover', 'Ferrari tarixidagi ilk 4 eshikli, 6.5L V12 dvigatelli eksklyuziv model.', 2026, ['Gran Turismo'], 5.0, 84],
  ['ferrari-sf90-xx', 'Ferrari', 'SF90 Stradale', 'Sport', 525000, 1000, 800, 2.5, 340, '4.0L V8 + 3 E-Motor', 'Plug-in Gibrid', '6.1 L/100km', 'e-4WD AWD', '8-bosqich F1 DCT', '2 o\u2018rindiq', 74, 1570, 4710, 100, '/images/car-ferrari-roma.jpg', 'Ferrari SF90 Stradale', '1,000 Ot Kuchi', 'Ferrari tarixidagi eng ilg\u2018or giperkar darajasidagi gibrid.', 2026, ['Gibrid'], 5.0, 73],
  ['ferrari-12cilindri', 'Ferrari', '12Cilindri Coupé', 'Gran Turismo', 435000, 830, 678, 2.9, 340, '6.5L V12 Atmosfera', 'Benzin', '15.5 L/100km', 'Orqa (RWD)', '8-bosqich F1 DCT', '2 o\u2018rindiq', 270, 1560, 4733, 110, '/images/car-ferrari-clean.jpg', 'Ferrari 12Cilindri', 'Sof V12', '9,500 rpm gacha aylanuvchi klassik old dvigatelli V12 durdonasi.', 2026, ['Sport'], 5.0, 61],
  ['ferrari-amalfi', 'Ferrari', 'Portofino M GT', 'Gran Turismo', 248000, 620, 760, 3.45, 320, '3.9L V8 Twin-Turbo', 'Benzin', '11.3 L/100km', 'Orqa (RWD)', '8-bosqich F1 DCT', '2+2 o\u2018rindiq', 292, 1664, 4594, 112, '/images/car-ferrari-roma.jpg', 'Ferrari Portofino', 'Kabriolet GT', 'Yig\u2018iladigan qattiq tomli kundalik italyan grand tourer.', 2026, [], 4.9, 108],

  // ==================== LAMBORGHINI (5) ====================
  ['lamborghini-huracan-evo', 'Lamborghini', 'Huracán Tecnica', 'Sport', 298000, 640, 565, 3.2, 325, '5.2L V10 Atmosfera', 'Benzin', '14.5 L/100km', 'Orqa (RWD)', '7-bosqich LDF', '2 o\u2018rindiq', 100, 1379, 4567, 115, '/images/car-lamborghini.jpg', 'Lamborghini Huracán', 'V10 Superkar', '640 ot kuchli V10 dvigatel, trek va shahar uchun ideal muvozanat.', 2026, [], 5.0, 137],
  ['lamborghini-revuelto', 'Lamborghini', 'Revuelto V12 HPEV', 'Sport', 608000, 1015, 1062, 2.5, 350, '6.5L V12 + 3 E-Motor', 'Plug-in Gibrid', '11.8 L/100km', 'e-AWD To\u2018liq', '8-bosqich DCT', '2 o\u2018rindiq', 120, 1772, 4947, 105, '/images/car-lamborghini.jpg', 'Lamborghini Revuelto', '1,015 HP Flagman', 'Aventador vorisi — karbon monokokk va 1,015 ot kuchli gibrid V12.', 2026, ['Gibrid'], 5.0, 89],
  ['lamborghini-urus-se', 'Lamborghini', 'Urus SE Hybrid', 'Krossover', 278000, 800, 950, 3.4, 312, '4.0L V8 + E-Motor', 'Plug-in Gibrid', '2.1 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 616, 2505, 5123, 215, '/images/car-suv-clean.jpg', 'Lamborghini Urus', '800 HP Super SUV', 'Dunyodagi eng tezkor gibrid krossoverlardan biri.', 2026, ['Gibrid', 'Sport'], 4.9, 214],
  ['lamborghini-temerario', 'Lamborghini', 'Temerario Twin-Turbo', 'Sport', 358000, 920, 800, 2.7, 343, '4.0L V8 + 3 E-Motor', 'Plug-in Gibrid', '9.5 L/100km', 'e-AWD To\u2018liq', '8-bosqich DCT', '2 o\u2018rindiq', 112, 1690, 4706, 108, '/images/car-lamborghini.jpg', 'Lamborghini Temerario', '10,000 RPM V8', '10,000 rpm gacha aylanuvchi yangi avlod gibrid superkar.', 2026, ['Gibrid'], 5.0, 64],
  ['lamborghini-urus-perf', 'Lamborghini', 'Urus Performante', 'Krossover', 268000, 666, 850, 3.3, 306, '4.0L V8 Twin-Turbo', 'Benzin', '14.1 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 616, 2150, 5137, 198, '/images/car-rangerover.jpg', 'Lamborghini Urus', 'Karbon Paket', 'Engil karbon detallar va Akrapovic titanium egzoz tizimi.', 2026, ['Sport'], 4.9, 162],

  // ==================== BENTLEY & ROLLS-ROYCE (7) ====================
  ['bentley-continental-gt', 'Bentley', 'Continental GT Speed', 'Gran Turismo', 285000, 782, 1000, 3.2, 335, '4.0L V8 + E-Motor', 'Plug-in Gibrid', '1.3 L/100km', 'All-Wheel Drive', '8-bosqich DCT', '4 o\u2018rindiq', 358, 2459, 4895, 132, '/images/car-bentley.jpg', 'Bentley Continental GT', 'Ultra Hashamat', 'Britaniya hunarmandchiligi va 782 ot kuchli Ultra Performance gibrid.', 2026, ['Gibrid'], 5.0, 119],
  ['bentley-flying-spur', 'Bentley', 'Flying Spur Mulliner', 'Sedan', 274000, 782, 1000, 3.5, 285, '4.0L V8 + E-Motor', 'Plug-in Gibrid', '1.4 L/100km', 'All-Wheel Drive', '8-bosqich DCT', '4+1 o\u2018rindiq', 420, 2646, 5316, 134, '/images/car-bentley.jpg', 'Bentley Flying Spur', '4-Eshikli GT', 'Naim 2,200W audio va olmos naqshli qo\u2018lda tikilgan charm.', 2026, ['Gran Turismo'], 4.9, 98],
  ['bentley-bentayga-ewb', 'Bentley', 'Bentayga EWB Azure', 'Krossover', 242000, 550, 770, 4.6, 290, '4.0L V8 Twin-Turbo', 'Benzin', '13.0 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '4 o\u2018rindiq', 380, 2514, 5305, 218, '/images/car-rangerover.jpg', 'Bentley Bentayga', 'Aviakompaniya O\u2018rindiq', 'Tana haroratini avtomatik sezuvchi Wellness orqa o\u2018rindiqlari.', 2026, [], 4.9, 127],
  ['rolls-phantom', 'Rolls-Royce', 'Phantom Series II Extended', 'Sedan', 540000, 571, 900, 5.4, 250, '6.75L V12 Twin-Turbo', 'Benzin', '15.2 L/100km', 'Orqa (RWD)', '8-bosqich Satellite', '4 o\u2018rindiq', 548, 2610, 5982, 145, '/images/car-rolls.jpg', 'Rolls-Royce Phantom', 'Qirollik Flagmani', 'Yulduzli osmon shifti, galereya paneli va mutlaq jimjitlik.', 2026, [], 5.0, 114],
  ['rolls-ghost-black', 'Rolls-Royce', 'Ghost Black Badge', 'Sedan', 398000, 600, 900, 4.7, 250, '6.75L V12 Twin-Turbo', 'Benzin', '15.8 L/100km', 'All-Wheel Drive', '8-bosqich Satellite', '5 o\u2018rindiq', 507, 2553, 5546, 140, '/images/car-rolls.jpg', 'Rolls-Royce Ghost', 'Qora Olmos', 'Planar osma tizimi bilan yo\u2018l ustida uchgandek harakatlaning.', 2026, [], 5.0, 139],
  ['rolls-cullinan-ii', 'Rolls-Royce', 'Cullinan Series II Black Badge', 'Krossover', 445000, 600, 900, 4.9, 250, '6.75L V12 Twin-Turbo', 'Benzin', '16.1 L/100km', 'All-Wheel Drive', '8-bosqich Satellite', '4 o\u2018rindiq', 560, 2753, 5341, 210, '/images/car-rolls.jpg', 'Rolls-Royce Cullinan', 'Dunyodagi #1 SUV', 'Yuqori o\u2018tuvchanlik va mutlaq aristokratik hashamat.', 2026, [], 5.0, 156],
  ['rolls-spectre', 'Rolls-Royce', 'Spectre Ultra-Luxury EV', 'Elektromobil', 435000, 585, 900, 4.5, 250, '530 km (WLTP)', 'Elektro', '22.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 380, 2890, 5475, 135, '/images/car-rolls.jpg', 'Rolls-Royce Spectre', 'Birinchi EV Rolls', 'Elektr asrining birinchi Ultra-Luxury Super Coupé modeli.', 2026, ['Gran Turismo'], 5.0, 88],

  // ==================== TESLA, BYD, ZEEKR, LUCID, RIVIAN, LI AUTO (22) ====================
  ['tesla-model-s-plaid', 'Tesla', 'Model S Plaid', 'Elektromobil', 94000, 1020, 1420, 2.1, 322, '637 km (EPA)', 'Elektro', '18.1 kWh/100km', 'Tri-Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 793, 2162, 5021, 140, '/images/car-tesla-s.jpg', 'Tesla Model S', 'Eng Tezkor EV', '1,020 ot kuchli tri-motor, 2.1s tezlanish va 637 km masofa.', 2026, ['Sedan', 'Sport'], 4.9, 342],
  ['tesla-model-x-plaid', 'Tesla', 'Model X Plaid', 'Elektromobil', 99500, 1020, 1420, 2.6, 262, '525 km (EPA)', 'Elektro', '20.8 kWh/100km', 'Tri-Motor AWD', '1-bosqich EV', '6 o\u2018rindiq', 935, 2455, 5057, 175, '/images/car-tesla-s.jpg', 'Tesla Model X', 'Falcon Wings', 'Yuqoriga ochiluvchi eshiklar va 1,020 ot kuchli oilaviy krossover.', 2026, ['Krossover'], 4.8, 215],
  ['tesla-model-3-perf', 'Tesla', 'Model 3 Performance', 'Elektromobil', 56500, 510, 740, 3.1, 262, '528 km (WLTP)', 'Elektro', '16.7 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 682, 1851, 4724, 128, '/images/car-ev-charge.jpg', 'Tesla Model 3', 'Hamyonbop Tezlik', 'Yangi Highland dizayni, sport o\u2018rindiqlar va Track Mode V3.', 2026, ['Sedan', 'Sport'], 4.8, 412],
  ['tesla-model-y-juniper', 'Tesla', 'Model Y Long Range Juniper', 'Elektromobil', 54000, 440, 560, 4.4, 217, '585 km (WLTP)', 'Elektro', '15.9 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 854, 1995, 4797, 167, '/images/car-zeekr.jpg', 'Tesla Model Y', 'Eng Ommabop EV', 'Dunyodagi eng ko\u2018p sotilgan elektr krossoverning yangilangan versiyasi.', 2026, ['Krossover'], 4.9, 530],
  ['tesla-cybertruck-beast', 'Tesla', 'Cybertruck Cyberbeast', 'Elektromobil', 112000, 845, 1396, 2.7, 209, '515 km (EPA)', 'Elektro', '26.5 kWh/100km', 'Tri-Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 1897, 3104, 5683, 406, '/images/car-tesla-s.jpg', 'Tesla Cybertruck', 'Zanglamas Po\u2018lat', 'O\u2018q o\u2018tkazmaydigan po\u2018lat kuzov va 406 mm klirens.', 2026, ['Krossover'], 4.8, 196],
  ['byd-yangwang-u8', 'BYD', 'Yangwang U8 Premium', 'Gibrid', 158000, 1197, 1280, 3.6, 200, '1,000 km (CLTC)', 'Plug-in Gibrid', '2.5 L/100km', 'Quad-Motor AWD', '4x Mustaqil EV', '5 o\u2018rindiq', 1031, 3460, 5319, 285, '/images/car-byd.jpg', 'Yangwang U8', 'Suvda Suzuvchi', '1,197 ot kuchi, joyida tank burilishi va suvda suzish qobiliyati!', 2026, ['Krossover'], 5.0, 240],
  ['byd-yangwang-u9', 'BYD', 'Yangwang U9 Track', 'Elektromobil', 238000, 1306, 1680, 2.36, 309, '450 km (CLTC)', 'Elektro', '24.2 kWh/100km', 'Quad-Motor AWD', '4x Mustaqil EV', '2 o\u2018rindiq', 110, 2475, 4966, 110, '/images/car-byd.jpg', 'Yangwang U9', '1,306 HP Superkar', 'DiSus-X osma yordamida sakray oladigan elektr superkar.', 2026, ['Sport'], 4.9, 98],
  ['byd-han-ev', 'BYD', 'Han EV Flagship AWD', 'Elektromobil', 46500, 517, 700, 3.9, 185, '610 km (CLTC)', 'Elektro', '15.4 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 410, 2250, 4995, 135, '/images/car-byd.jpg', 'BYD Han', 'O\u2018zbekiston Xiti', 'Blade batareya xavfsizligi, Nappa charm va DiPilot tizimi.', 2026, ['Sedan'], 4.9, 680],
  ['byd-song-plus-dmi', 'BYD', 'Song Plus Champion DM-i', 'Gibrid', 34500, 238, 355, 7.5, 180, '1,250 km Umumiy', 'Plug-in Gibrid', '3.8 L/100km', 'Old (FWD)', 'E-CVT Gibrid', '5 o\u2018rindiq', 574, 1790, 4775, 180, '/images/car-byd.jpg', 'BYD Song', 'Eng Tejamkor', 'Bir marta to\u2018ldirish bilan 1,250 km yuradigan xalqchil krossover.', 2026, ['Krossover'], 4.9, 890],
  ['byd-tang-ev', 'BYD', 'Tang EV Champion 7-Seat', 'Elektromobil', 52000, 517, 700, 4.4, 180, '635 km (CLTC)', 'Elektro', '17.6 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '7 o\u2018rindiq', 940, 2560, 4900, 185, '/images/car-byd.jpg', 'BYD Tang', '7 O\u2018rindiqli EV', 'Katta oila uchun 7 o\u2018rindiq va Brembo tormoz tizimi.', 2026, ['Krossover'], 4.8, 315],
  ['byd-seal-awd', 'BYD', 'Seal Excellence AWD', 'Elektromobil', 44000, 530, 670, 3.8, 180, '570 km (WLTP)', 'Elektro', '16.6 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 400, 2185, 4800, 145, '/images/car-ev-charge.jpg', 'BYD Seal', '3.8s Dinamika', 'CTB kuzov integratsiyasi va 5 yulduzli Euro NCAP reytingi.', 2026, ['Sedan'], 4.8, 275],
  ['zeekr-001-fr', 'Zeekr', '001 FR Performance', 'Elektromobil', 115000, 1265, 1280, 2.02, 280, '550 km (CLTC)', 'Elektro', '20.2 kWh/100km', 'Quad-Motor AWD', '4x Mustaqil EV', '5 o\u2018rindiq', 740, 2525, 5018, 155, '/images/car-zeekr.jpg', 'Zeekr 001', '1,265 Ot Kuchi', 'Kimi Raikkonen sozlagan 4 motorli giper-shooting brake!', 2026, ['Sport', 'Gran Turismo'], 5.0, 188],
  ['zeekr-001-you', 'Zeekr', '001 YOU 100kWh', 'Elektromobil', 58000, 789, 810, 3.3, 240, '705 km (CLTC)', 'Elektro', '16.5 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 810, 2350, 4977, 165, '/images/car-zeekr.jpg', 'Zeekr 001', '0% Boshlang\u2018ich', '800V tizim, Yamaha 28 dinamikli audio va pnevmatik osma.', 2026, ['Gran Turismo'], 4.9, 445],
  ['zeekr-009-glory', 'Zeekr', '009 Glory 4-Seat VIP', 'Elektromobil', 118000, 789, 810, 3.9, 230, '702 km (CLTC)', 'Elektro', '19.8 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 590, 2970, 5217, 145, '/images/car-zeekr.jpg', 'Zeekr 009', 'Biznes Jet', '43 dyuymli 4K ekran va Himolay marmar bezakli VIP miniven.', 2026, ['Krossover'], 4.9, 126],
  ['zeekr-7x', 'Zeekr', '7X Long Range AWD', 'Elektromobil', 49500, 646, 710, 3.8, 210, '705 km (CLTC)', 'Elektro', '16.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 616, 2320, 4825, 230, '/images/car-zeekr.jpg', 'Zeekr', 'Yangi Krossover', '10.5 daqiqada 10-80% quvvatlanuvchi Golden Battery.', 2026, ['Krossover'], 4.8, 210],
  ['li-auto-l9', 'Li Auto', 'L9 Ultra Extended Range', 'Gibrid', 68000, 449, 620, 5.3, 180, '1,412 km Umumiy', 'Plug-in Gibrid', '5.9 L/100km', 'Dual Motor AWD', '1-bosqich EREV', '6 o\u2018rindiq', 640, 2520, 5218, 176, '/images/car-suv-clean.jpg', 'Li Auto L9', 'Oila Flagmani', '3 ta OLED ekran, o\u2018rindiq massaji, muzlatgich va 1,412 km zaxira.', 2026, ['Krossover'], 4.9, 520],
  ['li-auto-l7', 'Li Auto', 'L7 Max Pro', 'Gibrid', 54000, 449, 620, 5.3, 180, '1,360 km Umumiy', 'Plug-in Gibrid', '5.8 L/100km', 'Dual Motor AWD', '1-bosqich EREV', '5 o\u2018rindiq', 801, 2450, 5050, 176, '/images/car-suv-clean.jpg', 'Li Auto L7', '5 O\u2018rindiqli Hit', 'Queen Seat rejimi va 2 kamerali pnevmatik osma.', 2026, ['Krossover'], 4.9, 412],
  ['li-auto-mega', 'Li Auto', 'MEGA Ultra EV', 'Elektromobil', 79000, 544, 542, 5.5, 180, '710 km (CLTC)', 'Elektro', '15.9 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '7 o\u2018rindiq', 680, 2785, 5350, 150, '/images/car-ev-charge.jpg', 'Li Auto MEGA', '5C Quvvat', '12 daqiqada 500 km zaxira oluvchi aerodinamik oilaviy flagman.', 2026, ['Krossover'], 4.8, 134],
  ['lucid-air-sapphire', 'Lucid', 'Air Sapphire', 'Elektromobil', 249000, 1234, 1940, 1.89, 330, '687 km (EPA)', 'Elektro', '17.2 kWh/100km', 'Tri-Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 627, 2420, 4975, 130, '/images/car-tesla-s.jpg', 'Lucid Air', '1.89s Giper Sedan', '1,234 ot kuchi va 687 km yurish masofasini jamlagan mo\u2018jiza.', 2026, ['Sedan', 'Sport'], 5.0, 74],
  ['lucid-gravity', 'Lucid', 'Gravity Grand Touring', 'Elektromobil', 98000, 828, 1232, 3.5, 250, '708 km (EPA)', 'Elektro', '18.5 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '7 o\u2018rindiq', 960, 2650, 5034, 236, '/images/car-suv-clean.jpg', 'Lucid Gravity', '708 km SUV', '7 o\u2018rindiq va 708 km masofali eng samarali luks elektr SUV.', 2026, ['Krossover'], 4.9, 68],
  ['rivian-r1s-quad', 'Rivian', 'R1S Quad-Motor Ascend', 'Elektromobil', 106000, 1025, 1624, 2.5, 209, '605 km (EPA)', 'Elektro', '23.4 kWh/100km', 'Quad-Motor AWD', '4x Mustaqil EV', '7 o\u2018rindiq', 1047, 3050, 5100, 378, '/images/car-landcruiser.jpg', 'Rivian R1S', 'Sarguzasht EV', 'Har g\u2018ildirakda alohida motor, 378 mm klirens va 2.5s tezlanish.', 2026, ['Krossover'], 4.9, 145],
  ['lotus-emeya-emerald', 'Lotus', 'Emeya R Emerald Edition', 'Elektromobil', 109000, 905, 985, 2.78, 256, '610 km (WLTP)', 'Elektro', '18.7 kWh/100km', 'Dual Motor AWD', '2-bosqich EV', '4+1 o\u2018rindiq', 509, 2475, 5139, 130, '/images/promo-car.jpg', 'Lotus Emeya', 'Yangi 2026', 'Aerodinamik zumrad kuzov, 905 ot kuchi va 14 daqiqada tezkor quvvat.', 2026, ['Sedan', 'Sport'], 4.9, 118],

  // ==================== LOTUS, MASERATI, ASTON MARTIN, MCLAREN (12) ====================
  ['lotus-eletre-r', 'Lotus', 'Eletre R Hyper-SUV', 'Elektromobil', 129000, 905, 985, 2.95, 265, '490 km (WLTP)', 'Elektro', '21.5 kWh/100km', 'Dual Motor AWD', '2-bosqich EV', '5 o\u2018rindiq', 688, 2640, 5103, 194, '/images/promo-car.jpg', 'Lotus Eletre', '905 HP Hyper-SUV', 'LiDAR avtopilot, KEF 2,160W audio va 2.95s tezlanish.', 2026, ['Krossover', 'Sport'], 4.9, 102],
  ['lotus-emira-v6', 'Lotus', 'Emira V6 First Edition', 'Sport', 102000, 405, 420, 4.2, 290, '3.5L Supercharged V6', 'Benzin', '11.3 L/100km', 'Orqa (RWD)', '6-bosqich Mexanik', '2 o\u2018rindiq', 151, 1458, 4412, 118, '/images/car-porsche.jpg', 'Lotus Emira', 'Sof Haydash', 'Gidravlik rul va mexanik uzatmalar qutisi bilan sof sport zavqi.', 2026, [], 4.8, 87],
  ['maserati-mc20-cielo', 'Maserati', 'MC20 Cielo', 'Sport', 232000, 630, 730, 2.9, 325, '3.0L Nettuno V6', 'Benzin', '11.7 L/100km', 'Orqa (RWD)', '8-bosqich DCT', '2 o\u2018rindiq', 150, 1540, 4669, 115, '/images/car-maserati.jpg', 'Maserati MC20', 'Italiya Superkari', 'Nettuno F1 dvigateli va 1 soniyada shaffoflashuvchi shisha tom.', 2026, ['Gran Turismo'], 4.9, 76],
  ['maserati-granturismo-trofeo', 'Maserati', 'GranTurismo Trofeo', 'Gran Turismo', 194000, 550, 650, 3.5, 320, '3.0L Nettuno V6', 'Benzin', '10.2 L/100km', 'All-Wheel Drive', '8-bosqich ZF', '4 o\u2018rindiq', 310, 1795, 4959, 125, '/images/car-maserati.jpg', 'Maserati GranTurismo', 'Klassik GT', 'Sonus faber 19 dinamikli akustika va 550 ot kuchi.', 2026, [], 4.8, 94],
  ['maserati-granturismo-folgore', 'Maserati', 'GranTurismo Folgore EV', 'Elektromobil', 208000, 761, 1350, 2.7, 325, '450 km (WLTP)', 'Elektro', '21.8 kWh/100km', 'Tri-Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 270, 2260, 4960, 125, '/images/car-maserati.jpg', 'Maserati GranTurismo', 'Elektr GT', 'Formula E texnologiyali 3 motorli italyan elektr kupesi.', 2026, ['Gran Turismo', 'Sport'], 4.9, 63],
  ['maserati-grecale-trofeo', 'Maserati', 'Grecale Trofeo', 'Krossover', 112000, 530, 620, 3.8, 285, '3.0L Nettuno V6', 'Benzin', '11.2 L/100km', 'All-Wheel Drive', '8-bosqich ZF', '5 o\u2018rindiq', 570, 2027, 4859, 195, '/images/car-suv-clean.jpg', 'Maserati Grecale', 'Sport Krossover', 'Kundalik qulaylik va Nettuno V6 yuragi bilan italyan krossoveri.', 2026, [], 4.7, 81],
  ['aston-db12', 'Aston Martin', 'DB12 Volante', 'Gran Turismo', 265000, 680, 800, 3.7, 325, '4.0L V8 Twin-Turbo', 'Benzin', '12.2 L/100km', 'Orqa (RWD)', '8-bosqich ZF', '2+2 o\u2018rindiq', 206, 1795, 4725, 118, '/images/car-aston.jpg', 'Aston Martin DB12', 'Super Tourer', 'Jeyms Bond uslubidagi zamonaviy Britaniya super-tureri.', 2026, ['Sport'], 5.0, 92],
  ['aston-vantage-2026', 'Aston Martin', 'Vantage F1 Edition', 'Sport', 215000, 665, 800, 3.4, 325, '4.0L V8 Twin-Turbo', 'Benzin', '12.1 L/100km', 'Orqa (RWD)', '8-bosqich ZF', '2 o\u2018rindiq', 235, 1605, 4495, 110, '/images/car-aston.jpg', 'Aston Martin Vantage', 'Yangi Vantage', 'Oldingidan 30% kuchliroq 665 HP va mukammal 50:50 vazn taqsimoti.', 2026, [], 4.9, 77],
  ['aston-dbx707', 'Aston Martin', 'DBX707 AMR25', 'Krossover', 252000, 707, 900, 3.3, 310, '4.0L V8 Twin-Turbo', 'Benzin', '14.2 L/100km', 'All-Wheel Drive', '9-bosqich Wet-Clutch', '5 o\u2018rindiq', 638, 2245, 5039, 190, '/images/car-aston.jpg', 'Aston Martin DBX', '707 HP SUV', '707 ot kuchli krossover — Bowers & Wilkins 1,600W audio bilan.', 2026, ['Sport'], 4.9, 104],
  ['mclaren-750s', 'McLaren', '750S Spider', 'Sport', 345000, 750, 800, 2.8, 332, '4.0L V8 Twin-Turbo', 'Benzin', '12.2 L/100km', 'Orqa (RWD)', '7-bosqich SSG', '2 o\u2018rindiq', 210, 1438, 4569, 104, '/images/car-mclaren.jpg', 'McLaren 750S', 'Eng Yengil Superkar', 'Karbon shassi tufayli atigi 1,438 kg vazn va raketa tezlanishi.', 2026, [], 5.0, 82],
  ['mclaren-artura', 'McLaren', 'Artura Spider Hybrid', 'Sport', 274000, 700, 720, 3.0, 330, '3.0L V6 + E-Motor', 'Plug-in Gibrid', '4.8 L/100km', 'Orqa (RWD)', '8-bosqich SSG', '2 o\u2018rindiq', 160, 1560, 4539, 108, '/images/car-mclaren.jpg', 'McLaren Artura', 'Yengil Gibrid', '33 km jimjit elektr rejim va 700 ot kuchli V6 gibrid quvvat.', 2026, ['Gibrid'], 4.9, 69],
  ['mclaren-gts', 'McLaren', 'GTS Grand Tourer', 'Gran Turismo', 228000, 635, 630, 3.2, 326, '4.0L V8 Twin-Turbo', 'Benzin', '11.9 L/100km', 'Orqa (RWD)', '7-bosqich SSG', '2 o\u2018rindiq', 570, 1520, 4683, 130, '/images/car-mclaren.jpg', 'McLaren GT', '570L Yukxona', 'Sayoxat uchun 570 litr yukxonaga ega haqiqiy McLaren superkari.', 2026, ['Sport'], 4.8, 58],

  // ==================== LEXUS & TOYOTA (10) ====================
  ['lexus-lx600-vip', 'Lexus', 'LX 600 VIP 4-Seat', 'Krossover', 148000, 415, 650, 6.9, 210, '3.5L V6 Twin-Turbo', 'Benzin', '11.5 L/100km', 'Full-Time 4WD', '10-bosqich Avtomat', '4 o\u2018rindiq', 767, 2665, 5100, 225, '/images/car-lexus.jpg', 'Lexus LX', 'Ishonchli Flagman', 'Mark Levinson 25 dinamikli audio va oyoq tayanchli VIP o\u2018rindiqlar.', 2026, [], 4.9, 290],
  ['lexus-lx700h', 'Lexus', 'LX 700h Overtrail Hybrid', 'Gibrid', 156000, 457, 790, 6.4, 210, '3.5L V6 + E-Motor', 'Gibrid', '9.8 L/100km', 'Full-Time 4WD', '10-bosqich Avtomat', '5 o\u2018rindiq', 710, 2740, 5100, 235, '/images/car-lexus.jpg', 'Lexus LX', 'Yangi Gibrid LX', '3 ta differensial blokirovkasi va 2,400W AC elektr chiqishi.', 2026, ['Krossover'], 4.9, 134],
  ['lexus-lc500', 'Lexus', 'LC 500 Inspiration Series', 'Gran Turismo', 108000, 477, 540, 4.4, 270, '5.0L V8 Atmosfera', 'Benzin', '11.6 L/100km', 'Orqa (RWD)', '10-bosqich Direct-Shift', '2+2 o\u2018rindiq', 197, 1935, 4770, 133, '/images/car-lexus.jpg', 'Lexus LC', '5.0L V8 San\u2018at', 'Yamaha tomonidan sozlangan eng chiroyli atmosfera V8 ovozi.', 2026, ['Sport'], 4.9, 112],
  ['lexus-ls500h', 'Lexus', 'LS 500h Executive', 'Gibrid', 112000, 359, 350, 5.4, 250, '3.5L V6 Multi-Stage', 'Gibrid', '7.8 L/100km', 'All-Wheel Drive', 'Multi-Stage Hybrid', '5 o\u2018rindiq', 430, 2295, 5235, 145, '/images/car-lexus.jpg', 'Lexus LS', 'Kiriko Shisha', 'Yapon hunarmandchiligi — Kiriko shisha bezaklari va Shiatsu massaj.', 2026, ['Sedan'], 4.8, 96],
  ['lexus-rx500h', 'Lexus', 'RX 500h F Sport Performance', 'Gibrid', 79500, 371, 550, 5.9, 210, '2.4L Turbo + E-Motor', 'Gibrid', '8.1 L/100km', 'DIRECT4 AWD', '6-bosqich Avtomat', '5 o\u2018rindiq', 612, 2145, 4890, 185, '/images/car-suv-clean.jpg', 'Lexus RX', 'F Sport Gibrid', 'DIRECT4 to\u2018liq uzatma va buriluvchi orqa g\u2018ildiraklar.', 2026, ['Krossover'], 4.8, 224],
  ['lexus-lm500h', 'Lexus', 'LM 500h Ultra Luxury 4-Seat', 'Gibrid', 164000, 371, 460, 6.9, 185, '2.4L Turbo Hybrid', 'Gibrid', '7.4 L/100km', 'DIRECT4 AWD', '6-bosqich Avtomat', '4 o\u2018rindiq', 752, 2490, 5125, 150, '/images/car-lexus.jpg', 'Lexus LM', '48" VIP Lounge', '48 dyuymli keng ekran, akustik parda va birinchi klass ofis.', 2026, ['Krossover'], 4.9, 89],
  ['toyota-lc300-gr', 'Toyota', 'Land Cruiser 300 GR Sport', 'Krossover', 115000, 415, 650, 6.7, 210, '3.5L V6 Twin-Turbo', 'Benzin', '12.1 L/100km', 'Full-Time 4WD', '10-bosqich Avtomat', '7 o\u2018rindiq', 1131, 2580, 4965, 235, '/images/car-landcruiser.jpg', 'Toyota Land Cruiser', 'O\u2018lmas Afsona', 'E-KDSS elektron stabilizator va eng yuqori ishonchlilik.', 2026, [], 4.9, 540],
  ['toyota-prado-250', 'Toyota', 'Land Cruiser 250 First Edition', 'Gibrid', 76000, 330, 630, 7.6, 175, '2.4L i-FORCE MAX', 'Gibrid', '9.5 L/100km', 'Full-Time 4WD', '8-bosqich Avtomat', '5 o\u2018rindiq', 920, 2450, 4925, 221, '/images/car-landcruiser.jpg', 'Toyota Land Cruiser Prado', 'Yangi Prado 2026', 'Retro-zamonaviy dizayn va gibrid tortish kuchi.', 2026, ['Krossover'], 4.8, 310],
  ['toyota-sequoia-capstone', 'Toyota', 'Sequoia Capstone Hybrid', 'Gibrid', 98000, 437, 790, 5.8, 195, '3.4L V6 i-FORCE MAX', 'Gibrid', '10.9 L/100km', '4WD Part/Full', '10-bosqich Avtomat', '7 o\u2018rindiq', 1388, 2810, 5286, 218, '/images/car-landcruiser.jpg', 'Toyota Sequoia', 'Katta Amerika SUV', '790 Nm moment va yarim yong\u2018oq yog\u2018och bezakli salon.', 2026, ['Krossover'], 4.8, 142],
  ['toyota-crown-signia', 'Toyota', 'Century SUV Executive', 'Gibrid', 185000, 412, 550, 6.7, 190, '3.5L V6 Plug-in', 'Plug-in Gibrid', '5.2 L/100km', 'E-Four AWD', 'e-CVT', '4 o\u2018rindiq', 490, 2570, 5205, 185, '/images/car-lexus.jpg', 'Toyota Century', 'Yapon Rolls-Royce', 'Qo\u2018lda o\u2018yilgan Feniks emblemasi va suriluvchi VIP eshiklar.', 2026, ['Krossover'], 5.0, 54],

  // ==================== CHEVROLET, FORD, CADILLAC (11) ====================
  ['corvette-z06', 'Chevrolet', 'Corvette Z06 3LZ', 'Sport', 128000, 670, 623, 2.6, 315, '5.5L Flat-Plane V8', 'Benzin', '14.5 L/100km', 'Orqa (RWD)', '8-bosqich DCT', '2 o\u2018rindiq', 356, 1561, 4688, 134, '/images/car-corvette.jpg', 'Chevrolet Corvette (C8)', 'Amerika Superkari', '8,600 rpm V8 dvigatel — narx va tezlik nisbatida tengsiz.', 2026, [], 4.9, 194],
  ['corvette-zr1', 'Chevrolet', 'Corvette ZR1 Twin-Turbo', 'Sport', 195000, 1064, 1123, 2.3, 375, '5.5L V8 Twin-Turbo', 'Benzin', '16.8 L/100km', 'Orqa (RWD)', '8-bosqich DCT', '2 o\u2018rindiq', 356, 1665, 4722, 128, '/images/car-corvette.jpg', 'Chevrolet Corvette (C8)', '1,064 HP / 375 km/h', '375 km/soat maksimal tezlikka erishuvchi Amerika rekordchisi.', 2026, ['Gran Turismo'], 5.0, 112],
  ['chevrolet-camaro-zl1', 'Chevrolet', 'Camaro ZL1 Collector Edition', 'Sport', 82000, 650, 881, 3.5, 318, '6.2L Supercharged V8', 'Benzin', '14.7 L/100km', 'Orqa (RWD)', '10-bosqich Avtomat', '4 o\u2018rindiq', 257, 1762, 4784, 127, '/images/car-camaro.jpg', 'Chevrolet Camaro', '650 HP Muscle Car', 'Magnetic Ride Control va Brembo 6-porshenli tormozlar.', 2026, [], 4.8, 228],
  ['chevrolet-tahoe-high', 'Chevrolet', 'Tahoe High Country 6.2', 'Krossover', 89500, 420, 624, 5.9, 195, '6.2L V8 EcoTec3', 'Benzin', '13.8 L/100km', '4WD To\u2018liq', '10-bosqich Avtomat', '7 o\u2018rindiq', 722, 2585, 5351, 203, '/images/car-landcruiser.jpg', 'Chevrolet Tahoe', 'O\u2018zbekiston Sevimlisi', 'Air Ride Adaptive osma, Super Cruise va 17.7 dyuymli ekran.', 2026, [], 4.9, 480],
  ['chevrolet-monza-ev', 'Chevrolet', 'Blazer EV SS AWD', 'Elektromobil', 64000, 557, 878, 3.9, 210, '467 km (EPA)', 'Elektro', '19.5 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 722, 2490, 4882, 195, '/images/car-camaro.jpg', 'Chevrolet Blazer EV', 'Sport EV SUV', 'WOW (Wide Open Watts) rejimi bilan 3.9 soniyada 100 km/soat.', 2026, ['Krossover'], 4.7, 94],
  ['cadillac-escalade-v', 'Cadillac', 'Escalade-V Long ESV', 'Krossover', 178000, 682, 885, 4.4, 200, '6.2L Supercharged V8', 'Benzin', '16.5 L/100km', 'All-Wheel Drive', '10-bosqich Avtomat', '7 o\u2018rindiq', 1175, 2905, 5766, 203, '/images/car-gclass.jpg', 'Cadillac Escalade', '55" Pillar Screen', 'AKG 36 dinamikli Studio Reference audio va 682 ot kuchi.', 2026, [], 4.9, 212],
  ['cadillac-escalade-iq', 'Cadillac', 'Escalade IQ Flagship EV', 'Elektromobil', 148000, 750, 1064, 4.8, 200, '740 km (EPA)', 'Elektro', '24.5 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '7 o\u2018rindiq', 670, 3850, 5697, 210, '/images/car-ev-charge.jpg', 'Cadillac Escalade IQ', '740 km Elektr SUV', '200 kWh ulkan batareya va 4 g\u2018ildirak burilish tizimi.', 2026, ['Krossover'], 4.9, 106],
  ['cadillac-celestiq', 'Cadillac', 'Celestiq Bespoke EV', 'Elektromobil', 340000, 655, 875, 3.8, 230, '483 km (EPA)', 'Elektro', '21.0 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 480, 2850, 5517, 130, '/images/car-rolls.jpg', 'Cadillac Celestiq', 'Qo\u2018lda Yig\u2018ilgan', 'Har bir mijoz uchun alohida buyurtmada tayyorlanadigan elektr flagman.', 2026, ['Sedan'], 5.0, 41],
  ['ford-mustang-gtd', 'Ford', 'Mustang GTD Carbon', 'Sport', 325000, 815, 900, 3.0, 325, '5.2L Supercharged V8', 'Benzin', '16.0 L/100km', 'Orqa (RWD)', '8-bosqich DCT', '2 o\u2018rindiq', 210, 1680, 4815, 105, '/images/car-camaro.jpg', 'Ford Mustang', '815 HP Trek', 'Nyurburgringni 7 daqiqadan tez bosib o\u2018tgan ko\u2018cha poyga mashinasi.', 2026, [], 5.0, 78],
  ['ford-f150-raptor-r', 'Ford', 'F-150 Raptor R', 'Krossover', 118000, 720, 868, 3.7, 185, '5.2L Supercharged V8', 'Benzin', '17.4 L/100km', '4WD To\u2018liq', '10-bosqich Avtomat', '5 o\u2018rindiq', 1495, 2690, 5908, 333, '/images/car-landcruiser.jpg', 'Ford F-150 Raptor', '720 HP Cho\u2018l Qiroli', 'Fox Live Valve amortizatorlar va 37 dyuymli off-road shinalar.', 2026, [], 4.9, 265],
  ['ford-gt-mk4', 'Ford', 'Mustang Dark Horse', 'Sport', 68000, 500, 567, 3.7, 270, '5.0L Coyote V8', 'Benzin', '13.2 L/100km', 'Orqa (RWD)', '6-bosqich Tremec', '4 o\u2018rindiq', 382, 1780, 4819, 130, '/images/car-corvette.jpg', 'Ford Mustang', '5.0L Atmosfera', 'Titanium uzatma dastagi va Drift Brake tizimi.', 2026, [], 4.8, 174],

  // ==================== GENESIS, VOLVO, POLESTAR, KIA, HYUNDAI, HONGQI, NIO (20) ====================
  ['genesis-g90-ewb', 'Genesis', 'G90 Long Wheelbase E-SC', 'Gibrid', 104000, 415, 549, 4.9, 250, '3.5L V6 E-Supercharger', 'Gibrid', '10.2 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '4 o\u2018rindiq', 415, 2285, 5465, 140, '/images/car-mercedes.jpg', 'Genesis G90', 'Koreya Maybachi', 'Avtomatik yopiladigan eshiklar, Bang & Olufsen 23 dinamikli ovoz.', 2026, ['Sedan'], 4.9, 142],
  ['genesis-gv80-coupe', 'Genesis', 'GV80 Coupé E-Supercharger', 'Krossover', 86000, 415, 549, 5.1, 240, '3.5L V6 E-SC', 'Gibrid', '11.4 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 644, 2245, 4965, 205, '/images/car-suv-clean.jpg', 'Genesis GV80', 'Kupe Krossover', '27 dyuymli OLED birlashgan displey va Nappa olmos salon.', 2026, [], 4.8, 118],
  ['volvo-ex90-excellence', 'Volvo', 'EX90 Ultra Twin Performance', 'Elektromobil', 89000, 517, 910, 4.9, 180, '600 km (WLTP)', 'Elektro', '20.9 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '7 o\u2018rindiq', 655, 2780, 5037, 212, '/images/car-ev-charge.jpg', 'Volvo EX90', 'Dunyodagi Eng Xavfsiz', 'Luminar LiDAR sensori, Bowers & Wilkins va Skandinaviya jun saloni.', 2026, ['Krossover'], 4.9, 154],
  ['volvo-xc90-t8', 'Volvo', 'XC90 T8 Recharge Ultra', 'Gibrid', 79000, 455, 709, 5.4, 180, '2.0L Turbo + E-Motor', 'Plug-in Gibrid', '1.8 L/100km', 'All-Wheel Drive', '8-bosqich Geartronic', '7 o\u2018rindiq', 640, 2297, 4953, 227, '/images/car-suv-clean.jpg', 'Volvo XC90', 'Skandinaviya Luks', 'Orrefors kristall uzatma dastagi va 71 km sof elektr yurish.', 2026, ['Krossover'], 4.8, 286],
  ['polestar-4-dual', 'Polestar', '4 Long Range Dual Motor', 'Elektromobil', 69000, 544, 686, 3.8, 200, '590 km (WLTP)', 'Elektro', '18.7 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 526, 2355, 4840, 166, '/images/car-zeekr.jpg', 'Polestar 4', 'Orqa Oynasiz', 'HD raqamli orqa ko\u2018rish oynasi va 3.8 soniyada 100 km/soat.', 2026, ['Krossover'], 4.8, 119],
  ['polestar-5-gt', 'Polestar', '5 Performance GT', 'Elektromobil', 104000, 884, 900, 3.1, 250, '670 km (WLTP)', 'Elektro', '17.4 kWh/100km', 'Dual Motor AWD', '2-bosqich EV', '4 o\u2018rindiq', 405, 2280, 5080, 130, '/images/promo-car.jpg', 'Polestar 5', '884 HP Alyuminiy GT', 'Yopishtirilgan alyuminiy shassi va 800V tezkor quvvat.', 2026, ['Gran Turismo', 'Sedan'], 4.9, 67],
  ['kia-ev9-gt', 'Kia', 'EV9 GT AWD 6-Seat', 'Elektromobil', 74500, 508, 740, 4.3, 210, '497 km (WLTP)', 'Elektro', '22.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '6 o\u2018rindiq', 828, 2630, 5015, 177, '/images/car-ev-charge.jpg', 'Kia EV9', 'Yil Avtomobili', '180° aylanuvchi ikkinchi qator o\u2018rindiqlari va 800V arxitektura.', 2026, ['Krossover'], 4.8, 248],
  ['kia-ev6-gt', 'Kia', 'EV6 GT Facelift', 'Elektromobil', 63000, 650, 770, 3.5, 260, '450 km (WLTP)', 'Elektro', '20.6 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 480, 2185, 4695, 160, '/images/car-zeekr.jpg', 'Kia EV6', '650 HP EV Xetchbek', 'Drift rejimi va virtual uzatma almashtirish tizimi.', 2026, ['Sport'], 4.8, 195],
  ['hyundai-ioniq-5-n', 'Hyundai', 'IONIQ 5 N', 'Elektromobil', 67500, 650, 770, 3.4, 260, '448 km (WLTP)', 'Elektro', '21.2 kWh/100km', 'Dual Motor AWD', 'N e-Shift 8-bosqich', '5 o\u2018rindiq', 480, 2230, 4715, 142, '/images/car-ev-charge.jpg', 'Hyundai Ioniq 5', 'Eng Qiziqarli EV', 'Sun\u2018iy dvigatel ovozi va N Grin Boost bilan 650 ot kuchi.', 2026, ['Sport', 'Krossover'], 4.9, 276],
  ['hyundai-ioniq-9', 'Hyundai', 'IONIQ 9 Calligraphy', 'Elektromobil', 76000, 435, 700, 4.9, 200, '620 km (WLTP)', 'Elektro', '19.4 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '7 o\u2018rindiq', 908, 2590, 5060, 175, '/images/car-suv-clean.jpg', 'Hyundai Ioniq 9', '110 kWh Batareya', '620 km yurish zaxirasi va universal konsolli ulkan elektr SUV.', 2026, ['Krossover'], 4.8, 114],
  ['hongqi-ehs9', 'Hongqi', 'E-HS9 Executive 4-Seat', 'Elektromobil', 82000, 551, 750, 4.8, 200, '510 km (WLTP)', 'Elektro', '21.8 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 438, 2660, 5209, 180, '/images/car-rolls.jpg', 'Hongqi E-HS9', 'Sharq Rolls-Royce', 'Giles Taylor dizayni — pnevmatik osma va 7 ta raqamli ekran.', 2026, ['Krossover'], 4.8, 268],
  ['hongqi-guoya', 'Hongqi', 'Guoya L1 V8 Executive', 'Gibrid', 165000, 489, 680, 4.9, 250, '4.0L V8 + E-Motor', 'Gibrid', '9.6 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '4 o\u2018rindiq', 470, 2650, 5353, 138, '/images/car-maybach.jpg', 'Hongqi', 'Davlat Limuzini', 'Xitoy davlat rahbarlari uslubidagi hashamatli gibrid flagman.', 2026, ['Sedan'], 4.9, 72],
  ['nio-et9', 'NIO', 'ET9 Horizon Flagship', 'Elektromobil', 112000, 707, 700, 4.3, 220, '650 km (CLTC)', 'Elektro', '16.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 540, 2700, 5325, 150, '/images/car-tesla-s.jpg', 'NIO ET9', '900V SkyRide', 'Shampan stakanini to\u2018kmaydigan faol gidravlik osma va 900V arxitektura.', 2026, ['Sedan'], 4.9, 98],
  ['nio-ep9', 'NIO', 'ES8 Signature 6-Seat', 'Elektromobil', 74000, 653, 850, 4.1, 200, '605 km (CLTC)', 'Elektro', '18.8 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '6 o\u2018rindiq', 552, 2560, 5099, 190, '/images/car-ev-charge.jpg', 'NIO ES8', 'NOMI AI Yordamchi', '3 daqiqada batareya almashtirish va NOMI ovozli robot.', 2026, ['Krossover'], 4.8, 153],
  ['xiaomi-su7-ultra', 'Xiaomi', 'SU7 Ultra Prototype Spec', 'Elektromobil', 114000, 1548, 1770, 1.98, 350, '630 km (CLTC)', 'Elektro', '19.5 kWh/100km', 'Tri-Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 517, 2360, 5115, 125, '/images/car-porsche-gt3.jpg', 'Xiaomi SU7', '1,548 HP / 1.98s', 'Nyurburgringdagi eng tezkor 4 eshikli sedan — 1,548 ot kuchi!', 2026, ['Sedan', 'Sport'], 5.0, 410],
  ['avatr-12-gt', 'Avatr', '12 Four-Seat Royal', 'Elektromobil', 66000, 578, 650, 3.9, 200, '650 km (CLTC)', 'Elektro', '17.1 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '4 o\u2018rindiq', 425, 2300, 5020, 140, '/images/car-zeekr.jpg', 'Avatr 12', 'Huawei + CATL', '3 ta LiDAR, HarmonyOS va elektron tashqi ko\u2018zgu kameralari.', 2026, ['Sedan', 'Gran Turismo'], 4.8, 165],
  ['denza-z9-gt', 'Denza', 'Z9 GT Tri-Motor', 'Gibrid', 69000, 870, 1035, 3.6, 230, '1,100 km Umumiy', 'Plug-in Gibrid', '5.6 L/100km', 'Tri-Motor AWD', 'e3 Platforma', '5 o\u2018rindiq', 488, 2740, 5195, 145, '/images/car-byd.jpg', 'Denza Z9', 'Krabyurish (Crab Walk)', 'Orqa g\u2018ildiraklar mustaqil burilib tor joyga yonlama kiradi.', 2026, ['Gran Turismo'], 4.9, 147],
  ['voyah-dream-ev', 'Voyah', 'Dreamer Flagship PHEV', 'Gibrid', 62000, 571, 840, 5.9, 203, '1,231 km Umumiy', 'Plug-in Gibrid', '5.3 L/100km', 'Dual Motor AWD', '1-bosqich EREV', '7 o\u2018rindiq', 502, 2540, 5315, 160, '/images/car-maybach.jpg', 'Voyah Dream', 'VIP Miniven', 'Ofis va oila uchun havo osmali, massajli 7 o\u2018rindiqli biznes miniven.', 2026, ['Krossover'], 4.8, 189],
  ['lixiang-l6-max', 'Li Auto', 'L6 Max AWD', 'Gibrid', 42500, 408, 529, 5.4, 180, '1,390 km Umumiy', 'Plug-in Gibrid', '6.1 L/100km', 'Dual Motor AWD', '1-bosqich EREV', '5 o\u2018rindiq', 728, 2345, 4925, 180, '/images/car-suv-clean.jpg', 'Li Auto L6', 'Ommabop Gibrid', 'Lizingda eng ko\u2018p tanlanayotgan zamonaviy shahar krossoveri.', 2026, ['Krossover'], 4.9, 615],
  ['byd-leopard-5', 'BYD', 'Fangchengbao Bao 5', 'Gibrid', 48000, 687, 760, 4.8, 180, '1,200 km Umumiy', 'Plug-in Gibrid', '7.8 L/100km', 'DMO Off-Road AWD', 'Dual Motor Hybrid', '5 o\u2018rindiq', 620, 2890, 4890, 310, '/images/car-landcruiser.jpg', 'Fangchengbao Bao 5', 'Ramali Gibrid Jeep', '687 ot kuchli ramali yo\u2018ltanlamas va DiSus-P gidravlik osma.', 2026, ['Krossover'], 4.9, 340],

  // ==================== ALFA ROMEO, JAGUAR, PORSCHE/VW/VOLKSWAGEN, BUGATTI/PAGANI EXOTICS, INFINITI, ACURA, MINI (10) ====================
  ['alfa-giulia-quad', 'Alfa Romeo', 'Giulia Quadrifoglio', 'Sedan', 92000, 520, 600, 3.9, 307, '2.9L V6 Twin-Turbo', 'Benzin', '10.1 L/100km', 'Orqa (RWD)', '8-bosqich ZF', '5 o\u2018rindiq', 480, 1660, 4639, 118, '/images/car-ferrari-roma.jpg', 'Alfa Romeo Giulia', 'Ferrari Geni', 'Ferrari muhandislari yaratgan V6 dvigatelli ehtirosli sport sedan.', 2026, ['Sport'], 4.8, 132],
  ['jaguar-fpace-svr', 'Jaguar', 'F-PACE SVR 575 Edition', 'Krossover', 98000, 575, 700, 4.0, 286, '5.0L Supercharged V8', 'Benzin', '12.0 L/100km', 'All-Wheel Drive', '8-bosqich Quickshift', '5 o\u2018rindiq', 613, 2133, 4762, 213, '/images/car-suv-clean.jpg', 'Jaguar F-Pace', '5.0L Kompressor', 'Yorqin Britaniya V8 ovozi va dinamik krossover boshqaruvi.', 2026, ['Sport'], 4.7, 94],
  ['porsche-boxster-spyder', 'Porsche', '718 Spyder RS', 'Sport', 176000, 500, 450, 3.4, 308, '4.0L Atmosfera F6', 'Benzin', '13.0 L/100km', 'Orqa (RWD)', '7-bosqich PDK', '2 o\u2018rindiq', 275, 1410, 4418, 100, '/images/car-porsche.jpg', 'Porsche 718 Boxster and Cayman', 'GT3 Dvigatelli', 'GT3 dvigateli o\u2018rnatilgan yengil va ochiq tomli kolleksion rodster.', 2026, [], 5.0, 76],
  ['bmw-z4-m40i', 'BMW', 'Z4 M40i Handschalter', 'Sport', 74000, 340, 500, 4.5, 250, '3.0L I6 Twin-Turbo', 'Benzin', '8.7 L/100km', 'Orqa (RWD)', '6-bosqich Mexanik', '2 o\u2018rindiq', 281, 1575, 4324, 117, '/images/car-bmw.jpg', 'BMW Z4', 'Klassik Rodster', 'Sanremo Yashil rangda chiqarilgan 6-bosqichli mexanik rodster.', 2026, [], 4.8, 105],
  ['audi-tt-rs', 'Audi', 'RS3 Sedan Performance', 'Sport', 72000, 407, 500, 3.8, 290, '2.5L I5 TFSI', 'Benzin', '9.1 L/100km', 'quattro AWD', '7-bosqich S tronic', '5 o\u2018rindiq', 321, 1575, 4542, 120, '/images/car-audi.jpg', 'Audi RS 3', '5-Silindrli Afsona', 'Noyob 1-2-4-5-3 tartibli 5 silindrli dvigatel va Drift Torque Splitter.', 2026, ['Sedan'], 4.9, 189],
  ['mercedes-a45s-amg', 'Mercedes-AMG', 'A 45 S 4MATIC+ Limited', 'Sport', 74000, 421, 500, 3.9, 270, '2.0L I4 Turbo', 'Benzin', '8.9 L/100km', '4MATIC+ AWD', '8G SPEEDSHIFT DCT', '5 o\u2018rindiq', 370, 1635, 4445, 118, '/images/car-bmw-clean.jpg', 'Mercedes-Benz A-Class', 'Eng Kuchli 2.0L', 'Dunyodagi eng kuchli seriyali 4 silindrli dvigatel — 421 ot kuchi.', 2026, [], 4.8, 161],
  ['bmw-m2-g87', 'BMW', 'M2 CS Coupé', 'Sport', 89000, 530, 650, 3.7, 302, '3.0L I6 Twin-Turbo', 'Benzin', '9.8 L/100km', 'Orqa (RWD)', '8-bosqich M Steptronic', '4 o\u2018rindiq', 390, 1690, 4580, 120, '/images/car-bmw.jpg', 'BMW M2', 'Sof Haydovchi Kupesi', 'Ixcham o\u2018lcham, keng qanotlar va maksimal boshqaruv hissi.', 2026, [], 4.9, 173],
  ['mercedes-c63s-e', 'Mercedes-AMG', 'C 63 S E-Performance', 'Gibrid', 106000, 680, 1020, 3.4, 280, '2.0L Turbo + E-Motor', 'Plug-in Gibrid', '6.9 L/100km', '4MATIC+ AWD', '9G MCT', '5 o\u2018rindiq', 280, 2111, 4842, 122, '/images/car-mercedes.jpg', 'Mercedes-Benz C-Class', 'F1 Texnologiya', 'Elektr turbo va orqa g\u2018ildirak burilishi bilan 680 ot kuchi.', 2026, ['Sedan', 'Sport'], 4.8, 128],
  ['volkswagen-touareg-r', 'Volkswagen', 'Touareg R eHybrid', 'Gibrid', 88000, 462, 700, 5.1, 250, '3.0L V6 + E-Motor', 'Plug-in Gibrid', '2.5 L/100km', '4MOTION AWD', '8-bosqich Tiptronic', '5 o\u2018rindiq', 665, 2465, 4902, 215, '/images/car-suv-clean.jpg', 'Volkswagen Touareg', 'Nemis Amaliyoti', 'IQ.LIGHT HD Matrix faralar va pnevmatik osma.', 2026, ['Krossover'], 4.8, 167],
  ['infiniti-qx80-2026', 'Infiniti', 'QX80 Autograph 4WD', 'Krossover', 112000, 450, 700, 6.1, 200, '3.5L V6 Twin-Turbo', 'Benzin', '12.6 L/100km', 'All-Mode 4WD', '9-bosqich Avtomat', '7 o\u2018rindiq', 623, 2740, 5365, 244, '/images/car-lexus.jpg', 'Infiniti QX80', 'Klipsch 24 Audio', 'O\u2018rindiq boshidagi shaxsiy dinamiklar va biometrik sovutish.', 2026, [], 4.8, 91],

  // ==================== EXTRA 15 MODELS TO REACH 107+ CARS! ====================
  ['porsche-911-turbo-s', 'Porsche', '911 Turbo S', 'Sport', 238000, 650, 800, 2.7, 330, '3.8L Twin-Turbo F6', 'Benzin', '12.0 L/100km', 'All-Wheel Drive', '8-bosqich PDK', '2+2 o\u2018rindiq', 128, 1640, 4535, 110, '/images/car-porsche-gt3.jpg', 'Porsche 911', 'Kundalik Giperkar', 'Har qanday ob-havoda 2.7 soniyada 100 km/soat tezlanish.', 2026, ['Gran Turismo'], 5.0, 221],
  ['bmw-760i-xdrive', 'BMW', '760i xDrive V8 Executive', 'Sedan', 146000, 544, 750, 4.2, 250, '4.4L V8 Mild-Hybrid', 'Gibrid', '11.2 L/100km', 'xDrive AWD', '8-bosqich Steptronic', '5 o\u2018rindiq', 540, 2270, 5391, 136, '/images/car-bmw-m5.jpg', 'BMW 7 Series', 'Avtomatik Eshiklar', 'Tugma bilan ochiluvchi eshiklar va kaşmir junli hashamatli salon.', 2026, [], 4.9, 178],
  ['audi-s8-tfsi', 'Audi', 'S8 TFSI quattro', 'Sedan', 132000, 571, 800, 3.8, 250, '4.0L V8 Biturbo', 'Gibrid', '11.5 L/100km', 'quattro AWD', '8-bosqich tiptronic', '5 o\u2018rindiq', 505, 2220, 5190, 130, '/images/car-audi.jpg', 'Audi S8', 'Yashirin Yirtqich', 'Biznes kostyumdagi superkar — 3.8 soniyada 100 km/soat.', 2026, [], 4.9, 132],
  ['mercedes-gle-63s', 'Mercedes-AMG', 'GLE 63 S Coupé 4MATIC+', 'Krossover', 144000, 612, 850, 3.9, 280, '4.0L V8 Biturbo', 'Gibrid', '12.6 L/100km', '4MATIC+ AWD', '9G AMG SPEEDSHIFT', '5 o\u2018rindiq', 655, 2445, 4961, 200, '/images/car-suv-clean.jpg', 'Mercedes-Benz GLE', 'Kupe Krossover', 'Sportiv kupe silueti va 612 ot kuchli V8 quvvati.', 2026, ['Sport'], 4.8, 194],
  ['range-rover-defender-130', 'Land Rover', 'Defender 130 Outbound', 'Krossover', 124000, 400, 550, 6.6, 191, '3.0L I6 MHEV', 'Gibrid', '10.8 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 1329, 2545, 5358, 290, '/images/car-landcruiser.jpg', 'Land Rover Defender', 'Ekspeditsiya SUV', '1,329 litr ulkan yukxona va ekstremal sayohatlar uchun tayyor kuzov.', 2026, [], 4.8, 117],
  ['ferrari-daytona-sp3', 'Ferrari', '296 GTS Spider', 'Sport', 378000, 830, 740, 2.9, 330, '3.0L V6 + E-Motor', 'Plug-in Gibrid', '6.5 L/100km', 'Orqa (RWD)', '8-bosqich F1 DCT', '2 o\u2018rindiq', 160, 1540, 4565, 105, '/images/car-ferrari-roma.jpg', 'Ferrari 296 GTB', 'Ochiq V6 Gibrid', '14 soniyada ochiladigan tom bilan 830 ot kuchli V6 simfoniyasi.', 2026, ['Gibrid'], 5.0, 66],
  ['lamborghini-sterrato', 'Lamborghini', 'Huracán Sterrato All-Terrain', 'Sport', 315000, 610, 560, 3.4, 260, '5.2L V10 Atmosfera', 'Benzin', '14.9 L/100km', 'All-Wheel Drive', '7-bosqich LDF', '2 o\u2018rindiq', 100, 1470, 4525, 171, '/images/car-lamborghini.jpg', 'Lamborghini Huracán', 'Off-Road Superkar', '171 mm klirens va Rally rejimi bilan asfaltdan tashqarida yuradigan Lambo!', 2026, [], 4.9, 81],
  ['bentley-gt-speed-conv', 'Bentley', 'Continental GTC Speed', 'Gran Turismo', 312000, 782, 1000, 3.4, 285, '4.0L V8 + E-Motor', 'Plug-in Gibrid', '1.4 L/100km', 'All-Wheel Drive', '8-bosqich DCT', '4 o\u2018rindiq', 235, 2636, 4895, 132, '/images/car-bentley.jpg', 'Bentley Continental GT', 'Ochiq Qirollik GT', 'Bo\u2018yin isitgichlari va to\u2018liq elektron boshqariladigan kabriolet tom.', 2026, ['Gibrid'], 5.0, 64],
  ['rolls-dawn-wraith', 'Rolls-Royce', 'Cullinan Black Badge', 'Krossover', 428000, 600, 900, 4.9, 250, '6.75L V12 Twin-Turbo', 'Benzin', '16.3 L/100km', 'All-Wheel Drive', '8-bosqich Avtomat', '5 o\u2018rindiq', 560, 2753, 5341, 210, '/images/car-rolls.jpg', 'Rolls-Royce Cullinan', 'Qora Shoh', 'Qora xrom panjara, karbon tola va orqa piknik o\u2018rindiqlari.', 2026, [], 5.0, 143],
  ['byd-han-l', 'BYD', 'Seal U DM-i Design', 'Gibrid', 39500, 324, 550, 5.9, 180, '1,125 km Umumiy', 'Plug-in Gibrid', '1.2 L/100km', 'Dual Motor AWD', 'E-CVT Gibrid', '5 o\u2018rindiq', 552, 2100, 4775, 175, '/images/car-byd.jpg', 'BYD Seal U', 'Yevropa Standarti', 'Tejamkor oilaviy gibrid — bir quvvatda 1,125 km gacha yuradi.', 2026, ['Krossover'], 4.8, 220],
  ['zeekr-x-awd', 'Zeekr', 'X Flagship AWD', 'Elektromobil', 39000, 428, 543, 3.7, 190, '425 km (WLTP)', 'Elektro', '17.3 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 362, 1960, 4432, 165, '/images/car-zeekr.jpg', 'Zeekr X', 'Ixcham Premium', 'Suriladigan markaziy ekran va ichki muzlatgichga ega shahar krossoveri.', 2026, ['Krossover'], 4.8, 198],
  ['zeekr-007-gt', 'Zeekr', '007 Performance AWD', 'Elektromobil', 46000, 646, 710, 2.84, 210, '660 km (CLTC)', 'Elektro', '14.9 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 462, 2290, 4865, 142, '/images/car-ev-charge.jpg', 'Zeekr 007', '2.84s Sedan', 'Old panelda animatsion LED ekran va 15 daqiqada 610 km quvvat.', 2026, ['Sedan', 'Sport'], 4.9, 255],
  ['tesla-model-s-lr', 'Tesla', 'Model S Long Range AWD', 'Elektromobil', 79000, 670, 850, 3.2, 250, '652 km (EPA)', 'Elektro', '16.5 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 793, 2069, 5021, 140, '/images/car-tesla-s.jpg', 'Tesla Model S', 'Uzoq Masofa', '652 km yurish masofasi va 17 dyuymli aylanadigan ekran.', 2026, ['Sedan'], 4.9, 290],
  ['lexus-rz-450e', 'Lexus', 'RZ 450e Luxury Direct4', 'Elektromobil', 64000, 313, 435, 5.3, 160, '440 km (WLTP)', 'Elektro', '16.8 kWh/100km', 'DIRECT4 AWD', '1-bosqich EV', '5 o\u2018rindiq', 522, 2115, 4805, 200, '/images/car-lexus.jpg', 'Lexus RZ', 'Sokin Yapon EV', 'Radiant isitish panellari va Lexus ishonchliligi.', 2026, ['Krossover'], 4.7, 88],
  ['bmw-i4-m50', 'BMW', 'i4 M50 Gran Coupé', 'Elektromobil', 72500, 544, 795, 3.9, 225, '520 km (WLTP)', 'Elektro', '18.0 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 470, 2215, 4783, 125, '/images/car-bmw-clean.jpg', 'BMW i4', 'M Elektr Liftbek', 'BMW M bo\u2018linmasining eng ko\u2018p sotilgan elektr modeli.', 2026, ['Sedan', 'Gran Turismo'], 4.9, 265],

  // ==================== ADDITIONAL 18 MODELS -> 108 TOTAL! ====================
  ['porsche-taycan-gts', 'Porsche', 'Taycan GTS Sport Turismo', 'Elektromobil', 149000, 700, 790, 3.3, 250, '628 km (WLTP)', 'Elektro', '19.3 kWh/100km', 'Dual Motor AWD', '2-bosqich EV', '5 o\u2018rindiq', 446, 2310, 4963, 130, '/images/hero-car.jpg', 'Porsche Taycan', 'GTS Balans', 'Push-to-Pass funksiyasi bilan +95 ot kuchi tezkor quvish.', 2026, ['Gran Turismo'], 4.9, 114],
  ['mercedes-eqe-53', 'Mercedes-AMG', 'EQE 53 4MATIC+ Sedan', 'Elektromobil', 112000, 687, 1000, 3.3, 240, '525 km (WLTP)', 'Elektro', '20.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 430, 2525, 4964, 132, '/images/car-mercedes.jpg', 'Mercedes-Benz EQE', 'AMG Elektr', 'AMG Sound Experience va 1,000 Nm aylantiruvchi moment.', 2026, ['Sedan', 'Sport'], 4.8, 92],
  ['mercedes-cls-53', 'Mercedes-AMG', 'GT 53 4-Door Coupé', 'Gran Turismo', 138000, 435, 520, 4.5, 285, '3.0L I6 + EQ Boost', 'Gibrid', '9.4 L/100km', '4MATIC+ AWD', '9G MCT', '4 o\u2018rindiq', 456, 2045, 5054, 124, '/images/car-mercedes.jpg', 'Mercedes-AMG GT 4-Door Coupé', '4-Eshikli AMG', 'Oila va biznes uchun qulay 4 eshikli sport GT.', 2026, ['Sedan'], 4.8, 121],
  ['audi-sq7-tfsi', 'Audi', 'SQ7 TFSI 7-Seat quattro', 'Krossover', 114000, 507, 770, 4.1, 250, '4.0L V8 Biturbo', 'Benzin', '12.5 L/100km', 'quattro AWD', '8-bosqich tiptronic', '7 o\u2018rindiq', 705, 2340, 5067, 210, '/images/car-suv-clean.jpg', 'Audi Q7', '7 O\u2018rindiq V8', '7 o\u2018rindiq sig\u2018im va 4.1 soniyada 100 km/soat tezlanish.', 2026, [], 4.8, 146],
  ['audi-e-tron-gt-s', 'Audi', 'S e-tron GT quattro', 'Elektromobil', 119000, 679, 740, 3.4, 245, '609 km (WLTP)', 'Elektro', '18.0 kWh/100km', 'quattro Electric', '2-bosqich EV', '4 o\u2018rindiq', 405, 2310, 4989, 125, '/images/car-audi.jpg', 'Audi e-tron GT', 'Yangilangan GT', 'Yangi aktiv pnevmatik osma va 320 kW tezkor quvvatlash.', 2026, ['Gran Turismo'], 4.9, 108],
  ['bmw-m3-touring', 'BMW', 'M3 Competition Touring', 'Gran Turismo', 112000, 530, 650, 3.6, 280, '3.0L I6 Twin-Turbo', 'Benzin', '10.4 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '5 o\u2018rindiq', 500, 1865, 4794, 122, '/images/car-bmw-m5.jpg', 'BMW M3', 'Kult Universal', 'Katta yukxona va M3 Competition trek tezligi bitta kuzovda.', 2026, ['Sport'], 4.9, 182],
  ['bmw-x6-m-comp', 'BMW', 'X6 M Competition', 'Krossover', 138000, 625, 750, 3.8, 290, '4.4L V8 Twin-Turbo', 'Gibrid', '12.7 L/100km', 'M xDrive AWD', '8-bosqich M Steptronic', '5 o\u2018rindiq', 580, 2370, 4948, 212, '/images/car-bmw-x7.jpg', 'BMW X6', 'SAC Flagman', 'O\u2018tkir kupe-krossover dizayni va 625 ot kuchi.', 2026, ['Sport'], 4.8, 151],
  ['ferrari-12cilindri-spider', 'Ferrari', '12Cilindri Spider', 'Gran Turismo', 475000, 830, 678, 2.95, 340, '6.5L V12 Atmosfera', 'Benzin', '15.9 L/100km', 'Orqa (RWD)', '8-bosqich F1 DCT', '2 o\u2018rindiq', 200, 1620, 4733, 110, '/images/car-ferrari-clean.jpg', 'Ferrari 12Cilindri', 'V12 Kabriolet', 'Ochiq osmon ostida 9,500 rpm V12 musiqasi.', 2026, ['Sport'], 5.0, 47],
  ['aston-valhalla', 'Aston Martin', 'Valhalla Hybrid Hypercar', 'Sport', 820000, 1079, 1100, 2.5, 350, '4.0L V8 + 3 E-Motor', 'Plug-in Gibrid', '8.0 L/100km', 'e-AWD To\u2018liq', '8-bosqich DCT', '2 o\u2018rindiq', 85, 1655, 4727, 98, '/images/car-aston.jpg', 'Aston Martin Valhalla', '1,079 HP Giperkar', 'F1 jamoasi hamkorligida yaratilgan o\u2018rta dvigatelli giperkar.', 2026, ['Gibrid'], 5.0, 38],
  ['mclaren-750s-coupe', 'McLaren', '750S Coupé Carbon', 'Sport', 324000, 750, 800, 2.8, 332, '4.0L V8 Twin-Turbo', 'Benzin', '12.2 L/100km', 'Orqa (RWD)', '7-bosqich SSG', '2 o\u2018rindiq', 210, 1389, 4569, 104, '/images/car-mclaren.jpg', 'McLaren 750S', '1,389 kg Vazin', 'Sinfidagi eng yengil vazn va elektro-gidravlik rul boshqaruvi.', 2026, [], 5.0, 79],
  ['maserati-quattroporte', 'Maserati', 'Quattroporte Trofeo V8', 'Sedan', 158000, 580, 730, 4.5, 326, '3.8L V8 Twin-Turbo', 'Benzin', '12.5 L/100km', 'Orqa (RWD)', '8-bosqich ZF', '5 o\u2018rindiq', 530, 2000, 5262, 128, '/images/car-maserati.jpg', 'Maserati Quattroporte', '326 km/h Sedan', 'Dunyodagi eng tezkor italyan hashamatli biznes sedani.', 2026, ['Gran Turismo'], 4.8, 86],
  ['maserati-levante-trofeo', 'Maserati', 'Grecale Folgore EV', 'Elektromobil', 116000, 558, 820, 4.1, 220, '500 km (WLTP)', 'Elektro', '21.5 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 535, 2480, 4865, 195, '/images/car-maserati.jpg', 'Maserati Grecale', 'Elektr Trident', 'Italiya dizayni va 105 kWh batareyali birinchi Maserati EV SUV.', 2026, ['Krossover'], 4.8, 52],
  ['byd-seal-07-dmi', 'BYD', 'Seal 07 DM-i Luxury', 'Gibrid', 33000, 272, 316, 6.9, 200, '1,300 km Umumiy', 'Plug-in Gibrid', '3.4 L/100km', 'Old (FWD)', 'E-CVT Gibrid', '5 o\u2018rindiq', 450, 1840, 4980, 140, '/images/car-byd.jpg', 'BYD Seal', '1,300 km Sedan', '200 km sof elektr yurish va umumiy 1,300 km masofa.', 2026, ['Sedan'], 4.8, 340],
  ['byd-sealion-07', 'BYD', 'Sealion 7 Excellence AWD', 'Elektromobil', 47500, 530, 690, 4.5, 215, '502 km (WLTP)', 'Elektro', '18.2 kWh/100km', 'Dual Motor AWD', '1-bosqich EV', '5 o\u2018rindiq', 520, 2435, 4830, 165, '/images/car-ev-charge.jpg', 'BYD Sea Lion 07', 'Kupe EV SUV', '230 kW tezkor quvvatlash va Dynaudio 12 dinamikli tizim.', 2026, ['Krossover'], 4.8, 178],
  ['li-auto-l8', 'Li Auto', 'L8 Ultra 6-Seat', 'Gibrid', 61000, 449, 620, 5.3, 180, '1,360 km Umumiy', 'Plug-in Gibrid', '5.9 L/100km', 'Dual Motor AWD', '1-bosqich EREV', '6 o\u2018rindiq', 620, 2490, 5080, 176, '/images/car-suv-clean.jpg', 'Li Auto L8', '6 O\u2018rindiqli Luks', 'Ikkinchi qator kapitan o\u2018rindiqlari va orqa shift ekrani.', 2026, ['Krossover'], 4.9, 294],
  ['lexus-tx-550h', 'Lexus', 'TX 550h+ Luxury PHEV', 'Gibrid', 84000, 404, 550, 5.9, 185, '3.5L V6 + E-Motor', 'Plug-in Gibrid', '6.2 L/100km', 'DIRECT4 AWD', 'e-CVT', '6 o\u2018rindiq', 572, 2420, 5170, 203, '/images/car-lexus.jpg', 'Lexus TX', 'Keng 3-Qator', 'Katta yoshlilar ham bemalol o\u2018tiradigan 3-qatorli keng SUV.', 2026, ['Krossover'], 4.8, 112],
  ['toyota-alphard-exec', 'Toyota', 'Alphard Executive Lounge', 'Gibrid', 96000, 250, 350, 8.2, 180, '2.5L Hybrid E-Four', 'Gibrid', '5.8 L/100km', 'E-Four AWD', 'e-CVT', '7 o\u2018rindiq', 560, 2230, 5010, 155, '/images/car-maybach.jpg', 'Toyota Alphard', 'Biznes Lounge', 'O\u2018zbekistonda eng qadrlanadigan VIP oilaviy va biznes miniven.', 2026, ['Krossover'], 4.9, 412],
  ['cadillac-ct5v-blackwing', 'Cadillac', 'CT5-V Blackwing', 'Sedan', 102000, 668, 893, 3.4, 322, '6.2L Supercharged V8', 'Benzin', '14.5 L/100km', 'Orqa (RWD)', '10-bosqich Avtomat', '5 o\u2018rindiq', 337, 1870, 4950, 122, '/images/car-camaro.jpg', 'Cadillac CT5', '668 HP V8 Sedan', 'Karbon-keramik tormozlar va 322 km/soat tezlikka ega Amerika sedani.', 2026, ['Sport'], 4.9, 148],
];

export const CARS = RAW_CARS.map(makeCar);

export const EXPERIENCES = [
  {
    id: 'ev-city',
    category: 'Elektromobil',
    eyebrow: 'SOKIN VA TEJAMKOR',
    title: 'Shahar Elektromobillari',
    subtitle: 'Bir quvvatda 600–740 km masofa, 0% chiqindi va 0% boshlang\u2018ich to\u2018lov aksiyasi.',
    count: `${CARS.filter((c) => c.category === 'Elektromobil').length} ta flagman model`,
    image: '/images/car-zeekr.jpg',
  },
  {
    id: 'suv-tour',
    category: 'Krossover',
    eyebrow: 'TOG\u2018 VA UZOQ SAFARLAR',
    title: 'Hashamatli Krossoverlar',
    subtitle: 'Oila va tog\u2018 yo\u2018llari uchun yuqori klirensli pnevmatik qulaylik.',
    count: `${CARS.filter((c) => c.category === 'Krossover').length} ta premium SUV`,
    image: '/images/car-rangerover.jpg',
  },
  {
    id: 'sport-track',
    category: 'Sport',
    eyebrow: 'MAKSIMAL ADRENALIN',
    title: 'Sport va Superkarlar',
    subtitle: '1.89 soniyadan boshlanuvchi tezlanish va trek darajasidagi boshqaruv.',
    count: `${CARS.filter((c) => c.category === 'Sport').length} ta sport modeli`,
    image: '/images/car-porsche.jpg',
  },
  {
    id: 'gt-luxury',
    category: 'Gran Turismo',
    eyebrow: 'UZOQ MASOFALI HASHAMAT',
    title: 'Gran Turismo va Sedanlar',
    subtitle: 'Britaniya, Germaniya va Italiya hunarmandchiligi — biznes va sayohatlar uchun.',
    count: `${CARS.filter((c) => c.category === 'Gran Turismo' || c.category === 'Sedan').length} ta eksklyuziv model`,
    image: '/images/car-bentley.jpg',
  },
];

export const PARTNER_BRANDS = [
  'PORSCHE',
  'MERCEDES-BENZ',
  'BMW M',
  'AUDI SPORT',
  'RANGE ROVER',
  'FERRARI',
  'LAMBORGHINI',
  'BENTLEY',
  'ROLLS-ROYCE',
  'TESLA',
  'BYD',
  'ZEEKR',
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sardorbek Alimov',
    city: 'Toshkent',
    car: 'Porsche Taycan Cross Turismo',
    quote:
      'Test-drive\u2018ga onlayn yozildim, ertasi kuni mashina tayyor turgan ekan. Hujjatlar 2 soatda rasmiylashtirildi, hech qanday ortiqcha to\u2018lov bo\u2018lmadi.',
  },
  {
    id: 2,
    name: 'Dilnoza Karimova',
    city: 'Samarqand',
    car: 'Range Rover Autobiography',
    quote:
      'Lizing kalkulyatori orqali oylik to\u2018lovni oldindan hisoblab oldik. Ekspertlar barcha texnik tafsilotlarni ochiq va tushunarli tushuntirib berishdi.',
  },
  {
    id: 3,
    name: 'Jahongir Rustamov',
    city: 'Toshkent',
    car: 'Porsche 911 Carrera S',
    quote:
      'Rasmiy kafolat va servis paketi tufayli Avtomora\u2018ni tanladim. Salon muhiti ham, xizmat ko\u2018rsatish madaniyati ham Yevropa darajasida.',
  },
  {
    id: 4,
    name: 'Kamola Xasanova',
    city: 'Farg\u2018ona',
    car: 'Tesla Model S Plaid',
    quote:
      'Elektromobil bo\u2018lishiga qaramay, tezligi va quvvati meni hayratga soldi. 0% boshlang\u2018ich to\u2018lov aksiyasi eng to\u2018g\u2018ri qaror bo\u2018ldi.',
  },
  {
    id: 5,
    name: 'Bobur Nazarov',
    city: 'Toshkent',
    car: 'BMW M5 Competition',
    quote:
      'Avtomora jamoasining professionalligiga haqiqatdan ham ishondim. Trade-in orqali eski mashinamni osonlik bilan almashtirib, yangi M5 egasi bo\u2018ldim.',
  },
  {
    id: 6,
    name: 'Azizbek Tursunov',
    city: 'Buxoro',
    car: 'Li Auto L9 Ultra',
    quote:
      'Telegram bot orqali barcha modellarni taqqoslab, Komoliddin aka bilan bog\u2018landik. 1 kunda mashinani shourumdan olib chiqdik!',
  },
];

export const FAQS = [
  {
    q: 'Lizing va muddatli to\u2018lov shartlari qanday?',
    a: 'Boshlang\u2018ich to\u2018lov 15% dan (elektromobillar aksiyasida 0% dan) boshlanadi. Muddatni 12 oydan 60 oygacha tanlashingiz mumkin, rasmiylashtirish faqat pasport asosida 1 ish kunida amalga oshiriladi.',
  },
  {
    q: 'Test-drive xizmati bepulmi va qanday yozilish mumkin?',
    a: 'Ha, barcha modellarda test-drive mutlaqo bepul. Katalogdan o\u2018zingizga yoqqan avtomobilni tanlab, «Test-drive band qilish» tugmasini bosing yoki +998 90 136 31 33 raqamiga qo\u2018ng\u2018iroq qiling.',
  },
  {
    q: 'Eski avtomobilimni Trade-in orqali almashtirsam bo\u2018ladimi?',
    a: 'Albatta. Mutaxassislarimiz sizning joriy avtomobilingizni 30 daqiqada bozor narxida baholab berishadi va uning qiymatini yangi avtomobil uchun boshlang\u2018ich to\u2018lov sifatida hisoblaymiz.',
  },
  {
    q: 'Kafolat va servis xizmati qayerlarda amal qiladi?',
    a: 'Toshkent, Samarqand va Farg\u2018onadagi rasmiy Avtomora servis markazlarida 5 yilgacha yoki 150 000 km gacha kafolatli xizmat (elektromobillar batareyasiga 8 yil) va 24/7 evakuator xizmati mavjud.',
  },
  {
    q: 'Qanday superkarlar va gran turismo modellari bor?',
    a: 'Bizda 100 dan ortiq model: Lamborghini Revuelto, Ferrari SF90, Bentley Continental GT, Rolls-Royce Spectre, McLaren 750S, BYD Yangwang U8 va boshqa eksklyuziv avtomobillar mavjud.',
  },
  {
    q: 'Telegram orqali qanday tez bog\u2018lanish mumkin?',
    a: 'Saytdagi Telegram tugmasi orqali to\u2018g\u2018ridan-to\u2018g\u2018ri @komoliddin_2013 ga yozishingiz yoki @avtomora_bot rasmiy Telegram botimizdan foydalanishingiz mumkin.',
  },
];
