import { useState } from 'react';
import { CloseIcon, CheckIcon, TelegramIcon, PhoneIcon } from './Icons';
import { SITE_CONFIG } from '../data/siteConfig';

export default function ContactModal({ contextNote, onClose, onSent }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Test-drive va maslahat');
  const [note, setNote] = useState(contextNote || '');
  const [done, setDone] = useState(false);

  const telegramMessage = encodeURIComponent(
    `Assalomu alaykum! Avtomora sayti orqali bog'lanmoqdaman.\nMavzu: ${topic}\nIsm: ${name || 'Mijoz'}\nTel: ${phone || '-'}\nIzoh: ${note || '-'}`
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setDone(true);

    try {
      await fetch('/.netlify/functions/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name,
          phone,
          topic,
          note,
        }),
      });
    } catch {
      // Fallback when running static dev server
    }

    if (onSent) onSent('So‘rovingiz qabul qilindi! Ekspertimiz 15 daqiqada bog‘lanadi.');
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-card--sm" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Yopish">
          <CloseIcon />
        </button>

        <span className="eyebrow">SHAXSIY MASLAHAT · 24/7</span>
        <h2 className="section-title" style={{ fontSize: '1.75rem', marginBottom: 8 }}>
          Avtomora Eksperti Bilan Bog‘lanish
        </h2>
        <p className="section-desc" style={{ fontSize: '0.86rem', marginBottom: 14 }}>
          Telefon raqamingizni qoldiring yoki to‘g‘ridan-to‘g‘ri Telegram ({`@${SITE_CONFIG.telegramUsername}`}) va telefon ({SITE_CONFIG.phoneDisplay}) orqali yozing.
        </p>

        <div className="modal-direct-contact" style={{ marginBottom: 16 }}>
          <a
            href={`${SITE_CONFIG.telegramUrl}?text=${telegramMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tg-direct-btn"
          >
            <TelegramIcon size={15} />
            <span>@{SITE_CONFIG.telegramUsername}</span>
          </a>
          <a href={SITE_CONFIG.phoneHref} className="call-direct-btn">
            <PhoneIcon size={15} />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>

        {done ? (
          <div className="booking-success">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
              <CheckIcon /> So‘rovingiz muvaffaqiyatli qabul qilindi
            </div>
            <span style={{ fontSize: '0.84rem' }}>
              Rahmat, {name}! Mutaxassisimiz {phone} raqami orqali tez orada siz bilan bog‘lanadi.
            </span>
            <a
              href={`${SITE_CONFIG.telegramUrl}?text=${telegramMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tg-direct-btn"
              style={{ marginTop: 8, width: 'fit-content' }}
            >
              <TelegramIcon size={14} />
              <span>Telegram’da @{SITE_CONFIG.telegramUsername} ga yuborish</span>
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
            <select className="form-input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option>Test-drive va maslahat</option>
              <option>Lizing va muddatli to‘lov</option>
              <option>Trade-in (Avto almashtirish)</option>
              <option>Qisqa muddatli VIP ijara</option>
              <option>Maxsus buyurtma (Exclusive)</option>
            </select>
            <input
              className="form-input"
              type="text"
              placeholder="Qiziqtirgan model yoki savolingiz (ixtiyoriy)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button type="submit" className="btn-dark-pill btn-full" style={{ padding: '13px 22px', marginTop: 6 }}>
              Ariza yuborish
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
