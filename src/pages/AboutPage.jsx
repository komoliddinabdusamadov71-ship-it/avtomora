import { useState } from 'react';
import { TESTIMONIALS, FAQS } from '../data/cars';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  ChevronDownIcon,
  PhoneIcon,
  TelegramIcon,
  MapPinIcon,
  CheckIcon,
} from '../components/Icons';

export default function AboutPage({ onSentToast }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    try {
      await fetch('/.netlify/functions/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'about_contact', name, phone, note: msg }),
      });
    } catch {
      // static fallback
    }
    if (onSentToast) onSentToast('Xabaringiz qabul qilindi! Tez orada aloqaga chiqamiz.');
  };

  return (
    <section className="section page-top-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">BIZ HAQIMIZDA · RASMIY SHOURUMLAR</span>
            <h1 className="section-title">Avtomora Motors — Ishonch va Sifat</h1>
            <p className="section-desc">
              O‘zbekistondagi eng yirik premium va elektr avtomobillar markazi. 176+ model, 4 ta zamonaviy shourum va bevosita egasi bilan tezkor aloqa.
            </p>
          </div>
        </div>

        {/* Direct Owner & Bot Contact Highlight */}
        <div className="owner-banner" style={{ marginBottom: 48 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-gold-light)' }}>BEVOSITA ALOQA VA TELEGRAM BOT</span>
            <h2 className="owner-banner__title">Savollaringiz bormi? To‘g‘ridan-to‘g‘ri yozing!</h2>
            <p className="owner-banner__sub">
              Har qanday model bo‘yicha shaxsiy maslahat, narx kelishuvi, buyurtma yoki test-drive uchun qo‘ng‘iroq qiling yoki Telegram’ga yozing.
            </p>
          </div>

          <div className="owner-banner__actions">
            <a href={SITE_CONFIG.phoneHref} className="btn-white-pill">
              <PhoneIcon size={16} />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <TelegramIcon size={16} />
              <span>@{SITE_CONFIG.telegramUsername}</span>
            </a>
            <a
              href={SITE_CONFIG.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <TelegramIcon size={16} />
              <span>@{SITE_CONFIG.botUsername}</span>
            </a>
          </div>
        </div>

        {/* 4 Branches */}
        <div className="section-header">
          <div>
            <span className="eyebrow">FILIALLARIMIZ</span>
            <h2 className="section-title">O‘zbekiston Bo‘ylab 4 Ta Shourum</h2>
          </div>
        </div>

        <div className="branches-grid" style={{ marginBottom: 56 }}>
          {SITE_CONFIG.branches.map((b) => (
            <div key={b.id} className="studio-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.78rem', marginBottom: 8 }}>
                <MapPinIcon size={15} /> {b.city.toUpperCase()}
              </div>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                {b.name}
              </h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                {b.address}
              </p>
              <p style={{ margin: '0 0 14px', fontSize: '0.84rem', fontWeight: 600 }}>
                {b.hours} · <a href={SITE_CONFIG.phoneHref} style={{ color: 'var(--accent-gold)' }}>{b.phone}</a>
              </p>
              <div className="modal-features-row" style={{ margin: 0 }}>
                {b.services.map((s) => (
                  <span key={s} className="feature-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials & FAQ */}
        <div className="section-header">
          <div>
            <span className="eyebrow">ISHONCH VA SHAFFOFLIK</span>
            <h2 className="section-title">Mijozlarimiz Fikrlari va Savollar</h2>
          </div>
        </div>

        <div className="trust-grid" style={{ marginBottom: 56 }}>
          <div className="testimonial-stack">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="testimonial-card">
                <p className="testimonial-card__quote">“{t.quote}”</p>
                <div className="testimonial-card__footer">
                  <span>
                    <strong style={{ color: 'var(--ink-primary)' }}>{t.name}</strong> · {t.city}
                  </span>
                  <span className="testimonial-card__car">{t.car}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 24 }}>
            <div className="faq-stack">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDownIcon rotated={isOpen} />
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>

            <div className="studio-card">
              <h3 className="studio-card__title" style={{ marginBottom: 10 }}>Tezkor Xabar Qoldirish</h3>
              {submitted ? (
                <div className="booking-success">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                    <CheckIcon /> Xabaringiz yuborildi!
                  </div>
                  <span style={{ fontSize: '0.84rem' }}>
                    {name}, mutaxassisimiz tez orada {phone} raqamiga bog‘lanadi.
                  </span>
                  <a
                    href={`${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(`Assalomu alaykum! Ism: ${name}\nTel: ${phone}\nXabar: ${msg || 'Maslahat so‘rayman'}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tg-direct-btn"
                    style={{ marginTop: 8, width: 'fit-content' }}
                  >
                    <TelegramIcon size={14} />
                    <span>@{SITE_CONFIG.telegramUsername} ga yuborish</span>
                  </a>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleSubmit}>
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
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Savolingiz yoki qiziqtirgan model..."
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                  />
                  <button type="submit" className="btn-dark-pill btn-full" style={{ padding: '12px 20px' }}>
                    Yuborish
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
