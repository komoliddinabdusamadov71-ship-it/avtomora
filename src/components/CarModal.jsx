import { useState, useEffect } from 'react';
import {
  CloseIcon,
  StarIcon,
  CheckIcon,
  WikiIcon,
  ExternalIcon,
  TelegramIcon,
  PhoneIcon,
  ScaleIcon,
} from './Icons';
import {
  formatMoney,
  calculateLease,
  getWikipediaUrl,
  fetchWikipediaSummary,
} from '../utils/format';
import { SITE_CONFIG } from '../data/siteConfig';

export default function CarModal({
  car,
  currency = 'USD',
  initialMode = 'Sotib olish',
  isCompared = false,
  onToggleCompare,
  onClose,
  onBooked,
}) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [payMode, setPayMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState(SITE_CONFIG.branches[0].name);
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [wikiState, setWikiState] = useState({ title: null, data: null });

  useEffect(() => {
    if (!car) return;
    let cancelled = false;

    fetchWikipediaSummary(car.wikiTitle)
      .then((res) => {
        if (!cancelled) {
          setWikiState({ title: car.wikiTitle, data: res });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setWikiState({ title: car.wikiTitle, data: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [car]);

  if (!car) return null;

  const wikiData = wikiState.title === car.wikiTitle ? wikiState.data : null;
  const wikiLoading = wikiState.title !== car.wikiTitle;

  const leaseEstimate = calculateLease({
    price: car.price,
    downPct: car.category === 'Elektromobil' ? 0 : 20,
    months: 36,
    annualRate: car.category === 'Elektromobil' ? 0.08 : 0.095,
  });
  const activeColor = car.colors[selectedColor] || car.colors[0];
  const wikiUrl = wikiData?.url || getWikipediaUrl(car.wikiTitle, 'en');

  const telegramPrefill = encodeURIComponent(
    `Assalomu alaykum! Avtomora saytidan yozmoqdaman.\nModel: ${car.brand} ${car.model} (${car.year})\nRang: ${activeColor.name}\nRejim: ${payMode}\nNarx: ${formatMoney(car.price, currency)}`
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);

    // Try sending lead to Netlify serverless function if deployed
    try {
      await fetch('/.netlify/functions/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'car_booking',
          name,
          phone,
          branch,
          date,
          payMode,
          color: activeColor.name,
          car: `${car.brand} ${car.model}`,
          price: car.price,
        }),
      });
    } catch {
      // Local dev fallback
    }

    if (onBooked) {
      onBooked(`${car.brand} ${car.model} uchun arizangiz qabul qilindi!`);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Yopish">
          <CloseIcon />
        </button>

        <div className="modal-body-grid">
          <div className="modal-media-col">
            <div className="modal-media">
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                style={{ objectPosition: car.imgPosition || 'center center' }}
              />
              <span className="modal-media__badge">{car.badge}</span>
            </div>

            {/* Wikipedia Live Card */}
            <div className="wiki-box">
              <div className="wiki-box__head">
                <span className="wiki-box__label">
                  <WikiIcon size={15} />
                  Wikipedia Ma’lumotnomasi {wikiData?.lang === 'uz' ? '(UZ)' : '(EN)'}
                </span>
                <a
                  href={wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wiki-box__link"
                >
                  Wikipedia’ga o‘tish <ExternalIcon size={13} />
                </a>
              </div>
              {wikiLoading ? (
                <p className="wiki-box__text">Wikipedia ma’lumotlari yuklanmoqda...</p>
              ) : wikiData?.extract ? (
                <p className="wiki-box__text">{wikiData.extract}</p>
              ) : (
                <p className="wiki-box__text">
                  {car.brand} {car.model} ({car.year}) haqida batafsil tarix va texnik arxivni Wikipedia’da o‘qishingiz mumkin.
                </p>
              )}
            </div>
          </div>

          <div className="modal-details">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingRight: 36 }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                {car.brand} · {car.year} · {car.category}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.84rem', fontWeight: 600 }}>
                <span style={{ color: '#f3b54a', display: 'inline-flex' }}><StarIcon /></span>
                {car.rating} ({car.reviewsCount} sharh)
              </span>
            </div>

            <h2 className="section-title" style={{ fontSize: '1.85rem', marginTop: 6 }}>
              {car.brand} {car.model}
            </h2>
            <p className="section-desc" style={{ marginTop: 6, fontSize: '0.88rem' }}>
              {car.shortDesc}
            </p>

            {/* Price & Payment mode switcher */}
            <div className="modal-price-box">
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', display: 'block' }}>
                  {payMode === 'Ijara' && car.dailyRent
                    ? 'Kunlik VIP ijara narxi'
                    : payMode === 'Lizing'
                    ? `36 oylik lizing (${car.category === 'Elektromobil' ? '0%' : '20%'} boshlang‘ich)`
                    : 'Rasmiy shourum narxi'}
                </span>
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem' }}>
                  {payMode === 'Ijara' && car.dailyRent
                    ? `${formatMoney(car.dailyRent, currency)} / kun`
                    : payMode === 'Lizing'
                    ? `${formatMoney(leaseEstimate.monthlyPayment, currency)} / oy`
                    : formatMoney(car.price, currency)}
                </strong>
              </div>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {car.purposes.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPayMode(mode)}
                    className={`filter-tab ${payMode === mode ? 'filter-tab--active' : ''}`}
                    style={{ padding: '6px 12px', fontSize: '0.76rem' }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Swatches & Quick Actions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
              <div>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-secondary)', display: 'block', marginBottom: 6 }}>
                  Kuzov rangi: <strong style={{ color: 'var(--ink-primary)' }}>{activeColor.name}</strong>
                </span>
                <div className="color-swatches" style={{ marginBottom: 0 }}>
                  {car.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={c.name}
                      onClick={() => setSelectedColor(idx)}
                      className={`color-swatch ${selectedColor === idx ? 'color-swatch--active' : ''}`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {onToggleCompare && (
                <button
                  type="button"
                  className={`outline-pill-btn ${isCompared ? 'outline-pill-btn--gold' : ''}`}
                  onClick={(e) => onToggleCompare(e, car.id)}
                >
                  <ScaleIcon size={14} />
                  <span>{isCompared ? 'Taqqoslashda bor' : 'Taqqoslashga qo‘shish'}</span>
                </button>
              )}
            </div>

            {/* Rich Specs Grid (12 specs) */}
            <div className="modal-specs-grid modal-specs-grid--3">
              <div className="spec-pill">
                <span className="spec-pill__label">Quvvat</span>
                <span className="spec-pill__val">{car.specs.power}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Moment</span>
                <span className="spec-pill__val">{car.specs.torque}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">0–100 km/soat</span>
                <span className="spec-pill__val">{car.specs.accel}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Maks. tezlik</span>
                <span className="spec-pill__val">{car.specs.topSpeed}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Dvigatel / Zaxira</span>
                <span className="spec-pill__val">{car.specs.rangeOrEngine}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Yoqilg‘i / Sarf</span>
                <span className="spec-pill__val">{car.specs.consumption}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Uzatma</span>
                <span className="spec-pill__val">{car.specs.drive}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Transmissiya</span>
                <span className="spec-pill__val">{car.specs.transmission}</span>
              </div>
              <div className="spec-pill">
                <span className="spec-pill__label">Yukxona / Vazn</span>
                <span className="spec-pill__val">{car.specs.trunk} · {car.specs.weight}</span>
              </div>
            </div>

            {/* Features */}
            {car.features?.length > 0 && (
              <div className="modal-features-row">
                {car.features.map((feat) => (
                  <span key={feat} className="feature-tag">✓ {feat}</span>
                ))}
              </div>
            )}

            {/* Direct Owner Contact Strip */}
            <div className="modal-direct-contact">
              <a
                href={`${SITE_CONFIG.telegramUrl}?text=${telegramPrefill}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tg-direct-btn"
              >
                <TelegramIcon size={15} />
                <span>Telegram: @{SITE_CONFIG.telegramUsername}</span>
              </a>
              <a href={SITE_CONFIG.phoneHref} className="call-direct-btn">
                <PhoneIcon size={15} />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            {/* Test-drive / Booking Form */}
            {submitted ? (
              <div className="booking-success">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <CheckIcon /> Ariza muvaffaqiyatli yuborildi!
                </div>
                <span style={{ fontSize: '0.84rem' }}>
                  {name}, menejerimiz tez orada {phone} raqamiga qo‘ng‘iroq qilib,{' '}
                  <strong>{car.brand} {car.model}</strong> ({activeColor.name}) bo‘yicha {branch} filialida uchrashuvni tasdiqlaydi.
                </span>
                <a
                  href={`${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(`Assalomu alaykum! Arizam:\nIsm: ${name}\nTel: ${phone}\nModel: ${car.brand} ${car.model} (${activeColor.name})\nRejim: ${payMode}\nFilial: ${branch}${date ? `\nSana: ${date}` : ''}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tg-direct-btn"
                  style={{ marginTop: 8, width: 'fit-content' }}
                >
                  <TelegramIcon size={14} />
                  <span>@{SITE_CONFIG.telegramUsername} ga tezkor yuborish</span>
                </a>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                  Test-drive yoki bron qilish
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Ismingiz"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    className="form-input"
                    type="tel"
                    placeholder="+998 90 136 31 33"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 10 }}>
                  <select className="form-input" value={branch} onChange={(e) => setBranch(e.target.value)}>
                    {SITE_CONFIG.branches.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  <input
                    className="form-input"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-dark-pill btn-full" style={{ padding: '13px 22px', marginTop: 4 }}>
                  Test-drive band qilish
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
