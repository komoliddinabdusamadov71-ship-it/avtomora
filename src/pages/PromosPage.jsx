import { useMemo } from 'react';
import { ArrowRightIcon, CheckIcon, TelegramIcon } from '../components/Icons';
import { SITE_CONFIG } from '../data/siteConfig';
import CarCard from '../components/CarCard';

export default function PromosPage({
  cars,
  currency,
  favorites,
  compareIds,
  onSelectCar,
  onToggleFavorite,
  onToggleCompare,
  onActivateEvPromo,
  onOpenContact,
}) {
  const promoEvCars = useMemo(
    () => cars.filter((c) => c.category === 'Elektromobil').slice(0, 9),
    [cars]
  );

  return (
    <section className="section page-top-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">MAXSUS TAKLIFLAR VA AKSIYALAR</span>
            <h1 className="section-title">Chegirmalar, 0% EV Lizing va VIP Ijara</h1>
            <p className="section-desc">
              Avtomora mijozlari uchun amaldagi barcha eksklyuziv aksiyalar, bepul quvvatlash paketlari va Trade-in bonuslari.
            </p>
          </div>
        </div>

        {/* Main Hero Promo */}
        <div className="promo-banner" style={{ marginBottom: 42 }}>
          <svg className="promo-route-svg" viewBox="0 0 800 320" preserveAspectRatio="none">
            <path
              d="M40,260 C190,140 310,275 460,150 C540,80 610,120 690,70"
              fill="none"
              stroke="#D1AA67"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
          </svg>

          <div className="promo-banner__content">
            <span className="promo-banner__eyebrow">Cheklangan muddatli aksiya</span>
            <h2 className="promo-banner__title">
              Elektromobillarga <span>0%</span> Boshlang‘ich To‘lov
            </h2>
            <p className="promo-banner__sub">
              Yangi avlod elektromobillarini boshlang‘ich to‘lovsiz, 8 yillik batareya kafolati va bepul 22 kW uy quvvatlagichi bilan xarid qiling.
            </p>

            <button type="button" className="btn-white-pill" onClick={onActivateEvPromo}>
              <span>0% Lizing Kalkulyatorini Ochish</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>

          <div className="promo-banner__media">
            <img src="/images/promo-car.jpg" alt="Zumrad elektr kupe" className="promo-banner__img" />
            <div className="promo-banner__fade" />
          </div>
        </div>

        {/* 3 Promo Perks Cards */}
        <div className="promo-perks-grid" style={{ marginBottom: 52 }}>
          <div className="studio-card">
            <span className="promo-chip">TRADE-IN BONUS</span>
            <h3 className="studio-card__title" style={{ marginTop: 12 }}>+$3,000 Qo‘shimcha Chegirma</h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Eski avtomobilingizni 30 daqiqada baholating va yangi avtomobil xaridida bozor narxidan tashqari $3,000 bonus oling.
            </p>
            <button
              type="button"
              className="outline-pill-btn"
              onClick={() => onOpenContact('Trade-in +$3,000 bonus aksiyasi')}
            >
              <span>Ariza qoldirish</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>

          <div className="studio-card">
            <span className="promo-chip">VIP IJARA & TO‘Y KORTEJI</span>
            <h3 className="studio-card__title" style={{ marginTop: 12 }}>Rolls-Royce & Maybach Ijarasi</h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              3 kundan ortiq ijaraga -15% chegirma. Professional haydovchi va shaxsiy menejer xizmati kiritilgan.
            </p>
            <a
              href={`${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent('Assalomu alaykum! VIP ijara bo‘yicha ma’lumot olmoqchi edim.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-pill-btn"
            >
              <TelegramIcon size={14} />
              <span>@{SITE_CONFIG.telegramUsername} ga yozish</span>
            </a>
          </div>

          <div className="studio-card">
            <span className="promo-chip">BEPUL SOVG‘A PAKETI</span>
            <h3 className="studio-card__title" style={{ marginTop: 12 }}>Wallbox + KASKO + Deteyling</h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Shu oyda xarid qilingan har bir avtomobilga broneplyonka, keramik himoya va birinchi texnik ko‘rik bepul!
            </p>
            <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 6, fontSize: '0.82rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 6 }}><CheckIcon size={14} /> 22 kW uy quvvat stansiyasi (EV uchun)</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 6 }}><CheckIcon size={14} /> 5 yil rasmiy kafolat sertifikati</li>
            </ul>
          </div>
        </div>

        {/* Eligible EV Cars */}
        <div className="section-header">
          <div>
            <span className="eyebrow">0% BOSHLANG‘ICH TO‘LOV DASTURI</span>
            <h2 className="section-title">Aksiyadagi Top Elektromobillar</h2>
          </div>
        </div>

        <div className="cars-grid">
          {promoEvCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              currency={currency}
              purposeFilter="Lizing"
              isFav={favorites.includes(car.id)}
              isCompared={compareIds.includes(car.id)}
              onSelect={onSelectCar}
              onToggleFavorite={onToggleFavorite}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
