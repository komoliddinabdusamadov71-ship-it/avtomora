import {
  CATEGORIES,
  PURPOSES,
  BUDGET_RANGES,
  VALUE_PROPS,
  EXPERIENCES,
  PARTNER_BRANDS,
} from '../data/cars';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  SparkleIcon,
  ArrowRightIcon,
  ArrowDownIcon,
  SearchIcon,
  CarIcon,
  GaugeIcon,
  CalendarIcon,
  TagIcon,
  ShieldIcon,
  ExpertsIcon,
  HeadsetIcon,
  TelegramIcon,
  PhoneIcon,
} from '../components/Icons';
import CarCard from '../components/CarCard';

function renderValueIcon(type) {
  switch (type) {
    case 'shield':
      return <ShieldIcon />;
    case 'experts':
      return <ExpertsIcon />;
    case 'price':
      return <TagIcon size={20} />;
    default:
      return <HeadsetIcon />;
  }
}

export default function HomePage({
  cars,
  currency,
  uniqueBrands,
  brandFilter,
  setBrandFilter,
  categoryFilter,
  setCategoryFilter,
  purposeFilter,
  setPurposeFilter,
  budgetFilter,
  setBudgetFilter,
  favorites,
  compareIds,
  onSelectCar,
  onToggleFavorite,
  onToggleCompare,
  onNavigate,
  onOpenContact,
}) {
  // Showcase 9 flagship diverse cars on Home
  const flagshipIds = [
    'porsche-911-carrera-s',
    'lamborghini-revuelto',
    'ferrari-roma-spider',
    'mercedes-maybach-s680',
    'rolls-cullinan-ii',
    'tesla-model-s-plaid',
    'byd-yangwang-u8',
    'range-rover-autobiography',
    'zeekr-001-fr',
  ];
  const featuredCars = flagshipIds
    .map((id) => cars.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <>
      {/* ==================== HERO + FLOATING SEARCH ==================== */}
      <div className="hero-wrap">
        <section className="hero">
          <img
            src="/images/hero-car.jpg"
            alt="Tog‘ yo‘lida premium Porsche Taycan Cross Turismo"
            className="hero__bg"
          />
          <div className="hero__scrim" />

          <div className="container">
            <div className="hero__content">
              <span className="hero__eyebrow">
                <SparkleIcon /> YANGI AVLOD HARAKATI · 2026
              </span>

              <h1 className="hero__title">
                Orzudagi <br />
                <span className="hero__title-accent">Avtomobilni</span> Tanlang
              </h1>

              <p className="hero__subtitle">
                Porsche, Ferrari, Lamborghini, Rolls-Royce, BYD va Zeekr — {cars.length}+ rasmiy kafolatli model, chuqur taqqoslash, Wikipedia ma’lumotlari va 0% EV lizing bilan.
              </p>

              <div className="hero__stats">
                <div className="hero__stat">
                  <strong>{cars.length}+</strong>
                  <span>Premium model</span>
                </div>
                <div className="hero__stat">
                  <strong>{uniqueBrands.length - 1}</strong>
                  <span>Jahon brendi</span>
                </div>
                <div className="hero__stat">
                  <strong>2,400+</strong>
                  <span>Mamnun mijoz</span>
                </div>
              </div>

              <div className="hero__cta-row">
                <button
                  type="button"
                  className="btn-dark-pill"
                  onClick={() => onNavigate('/katalog')}
                >
                  <span>Katalogni ko‘rish ({cars.length})</span>
                  <span className="btn-dark-pill__circle">
                    <ArrowRightIcon size={15} />
                  </span>
                </button>

                <button
                  type="button"
                  className="btn-text-link"
                  onClick={() => onOpenContact('Shourumda test-drive bron qilish')}
                >
                  Test-drive yozilish
                </button>

                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__tg-chip"
                >
                  <TelegramIcon size={14} />
                  <span>@{SITE_CONFIG.telegramUsername}</span>
                </a>
              </div>
            </div>
          </div>

          <a href="#featured" className="hero__scroll-btn" aria-label="Pastga tushish">
            <span>Pastga</span>
            <span className="hero__scroll-circle">
              <ArrowDownIcon />
            </span>
          </a>
        </section>

        {/* Floating Search Bar */}
        <div className="container search-float-wrap">
          <div className="search-float" role="search">
            <div className="search-field">
              <span className="search-field__icon"><CarIcon /></span>
              <div className="search-field__body">
                <label htmlFor="s-brand" className="search-field__label">Marka</label>
                <select
                  id="s-brand"
                  className="search-field__select"
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                >
                  {uniqueBrands.map((b) => (
                    <option key={b} value={b}>
                      {b === 'Barchasi' ? 'Barcha markalar' : b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="search-field">
              <span className="search-field__icon"><GaugeIcon /></span>
              <div className="search-field__body">
                <label htmlFor="s-cat" className="search-field__label">Kuzov turi</label>
                <select
                  id="s-cat"
                  className="search-field__select"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'Barchasi' ? 'Barcha turlar' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="search-field">
              <span className="search-field__icon"><CalendarIcon /></span>
              <div className="search-field__body">
                <label htmlFor="s-purpose" className="search-field__label">Xizmat turi</label>
                <select
                  id="s-purpose"
                  className="search-field__select"
                  value={purposeFilter}
                  onChange={(e) => setPurposeFilter(e.target.value)}
                >
                  {PURPOSES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="search-field">
              <span className="search-field__icon"><TagIcon /></span>
              <div className="search-field__body">
                <label htmlFor="s-budget" className="search-field__label">Byudjet</label>
                <select
                  id="s-budget"
                  className="search-field__select"
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value)}
                >
                  {BUDGET_RANGES.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              className="search-submit-btn"
              onClick={() => onNavigate('/katalog')}
            >
              <span>Qidirish</span>
              <SearchIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ==================== 4-COLUMN VALUE PROPS ==================== */}
      <section className="value-strip">
        <div className="container value-grid">
          {VALUE_PROPS.map((item) => (
            <div key={item.id} className="value-item">
              <span className="value-item__icon">{renderValueIcon(item.icon)}</span>
              <div>
                <h3 className="value-item__title">{item.title}</h3>
                <p className="value-item__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== FEATURED FLAGSHIPS ==================== */}
      <section className="section" id="featured">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">SARALANGAN FLAGMANLAR</span>
              <h2 className="section-title">Eng Mashhur Avtomobillar</h2>
              <p className="section-desc">
                {cars.length} ta avtomobildan iborat to‘liq kolleksiyamizning eng yorqin namunalari. Har bir kartada Wikipedia ma’lumoti va taqqoslash tugmasi mavjud.
              </p>
            </div>

            <button
              type="button"
              className="outline-pill-btn"
              onClick={() => onNavigate('/katalog')}
            >
              <span>Barcha {cars.length} ta modelni ko‘rish</span>
              <span className="outline-pill-btn__circle">
                <ArrowRightIcon size={14} />
              </span>
            </button>
          </div>

          <div className="cars-grid">
            {featuredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                currency={currency}
                purposeFilter={purposeFilter}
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

      {/* ==================== PAGES DIRECTORY SHOWCASE ==================== */}
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">BO‘LIMLAR BO‘YICHA SAYOHAT</span>
              <h2 className="section-title">Barcha Xizmatlar Alohida Sahifalarda</h2>
            </div>
          </div>

          <div className="exp-grid">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="exp-card"
                onClick={() => {
                  setCategoryFilter(exp.category);
                  onNavigate('/katalog');
                }}
              >
                <img src={exp.image} alt={exp.title} loading="lazy" />
                <div className="exp-card__overlay" />
                <div className="exp-card__body">
                  <span className="exp-card__eyebrow">{exp.eyebrow}</span>
                  <h3 className="exp-card__title">{exp.title}</h3>
                  <p className="exp-card__sub">{exp.subtitle}</p>
                  <span className="exp-card__count">
                    {exp.count} <ArrowRightIcon size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROMO & TELEGRAM BOT CALLOUT ==================== */}
      <section className="section" style={{ paddingTop: 14 }}>
        <div className="container">
          <div className="promo-banner">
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
              <span className="promo-banner__eyebrow">24/7 TELEGRAM BOT VA SHAXSIY ALOQA</span>
              <h2 className="promo-banner__title">
                <span>@avtomora_bot</span> va Shaxsiy Ekspert
              </h2>
              <p className="promo-banner__sub">
                Botimizda barcha {cars.length}+ mashinani ko‘ring, taqqoslang, lizing hisoblang yoki bevosita @{SITE_CONFIG.telegramUsername} ({SITE_CONFIG.phoneDisplay}) bilan bog‘laning.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href={SITE_CONFIG.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-white-pill"
                >
                  <TelegramIcon size={16} />
                  <span>Telegram Botni Ochish</span>
                </a>
                <a href={SITE_CONFIG.phoneHref} className="btn-outline-light">
                  <PhoneIcon size={15} />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="promo-banner__media">
              <img
                src="/images/promo-car.jpg"
                alt="Zumrad rangli elektr sport kupe"
                className="promo-banner__img"
              />
              <div className="promo-banner__fade" />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TRUSTED PARTNERS STRIP ==================== */}
      <div className="partners-strip">
        <div className="container partners-strip__inner">
          <span className="partners-strip__label">
            {uniqueBrands.length - 1} ta jahon brendining rasmiy to‘plami
          </span>
          <div className="partners-logos">
            {PARTNER_BRANDS.map((brand) => (
              <span key={brand} className="partner-wordmark">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
