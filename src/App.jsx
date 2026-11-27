import { useState, useEffect, useMemo, useRef } from 'react';
import { CARS } from './data/cars';
import { SITE_CONFIG } from './data/siteConfig';
import {
  AvtomoraLogo,
  ArrowRightIcon,
  HeartIcon,
  ScaleIcon,
  MenuIcon,
  CloseIcon,
  CheckIcon,
  PhoneIcon,
  TelegramIcon,
} from './components/Icons';
import CarModal from './components/CarModal';
import ContactModal from './components/ContactModal';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import CategoriesPage from './pages/CategoriesPage';
import ComparePage from './pages/ComparePage';
import PromosPage from './pages/PromosPage';
import AboutPage from './pages/AboutPage';

const NAV_ITEMS = [
  { path: '/', label: 'Bosh sahifa' },
  { path: '/katalog', label: 'Modellar' },
  { path: '/toifalar', label: 'Toifalar' },
  { path: '/taqqoslash', label: 'Taqqoslash' },
  { path: '/aksiyalar', label: 'Aksiyalar' },
  { path: '/biz-haqimizda', label: 'Biz haqimizda' },
];

function normalizePath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return NAV_ITEMS.some((n) => n.path === clean) ? clean : '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currency, setCurrency] = useState('USD');

  // Shared Catalog filter state
  const [brandFilter, setBrandFilter] = useState('Barchasi');
  const [categoryFilter, setCategoryFilter] = useState('Barchasi');
  const [purposeFilter, setPurposeFilter] = useState('Sotib olish');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Interactive selections
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('avtomora_favs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [compareIds, setCompareIds] = useState(() => {
    try {
      const saved = localStorage.getItem('avtomora_compare');
      return saved ? JSON.parse(saved) : [CARS[0].id, CARS[7].id, CARS[20].id];
    } catch {
      return [CARS[0].id, CARS[7].id, CARS[20].id];
    }
  });
  const [calcCarId, setCalcCarId] = useState(CARS[2]?.id || CARS[0].id);
  const [downPct, setDownPct] = useState(20);
  const [selectedCar, setSelectedCar] = useState(null);
  const [contactModalContext, setContactModalContext] = useState(null);

  // Newsletter & Toast
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPopState);
      window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('avtomora_favs', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('avtomora_compare', JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3400);
  };

  const navigate = (path) => {
    const target = normalizePath(path);
    setMobileMenuOpen(false);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const uniqueBrands = useMemo(
    () => ['Barchasi', ...Array.from(new Set(CARS.map((c) => c.brand))).sort()],
    []
  );

  const toggleFavorite = (e, id) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      showToast(exists ? 'Saralanganlardan olib tashlandi' : 'Saralanganlarga qo‘shildi');
      return next;
    });
  };

  const toggleCompare = (e, id) => {
    if (e) e.stopPropagation();
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) {
          showToast('Taqqoslashda kamida 2 ta model bo‘lishi kerak');
          return prev;
        }
        showToast('Taqqoslashdan olib tashlandi');
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 4) {
        showToast('Maksimal 4 ta model — eng birinchisi almashtirildi');
        return [...prev.slice(1), id];
      }
      showToast(`Model taqqoslashga qo‘shildi (${prev.length + 1}/4)`);
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setBrandFilter('Barchasi');
    setCategoryFilter('Barchasi');
    setPurposeFilter('Sotib olish');
    setBudgetFilter('all');
    setOnlyFavorites(false);
  };

  const handleActivateEvPromo = () => {
    setDownPct(0);
    const evCar = CARS.find((c) => c.category === 'Elektromobil');
    if (evCar) setCalcCarId(evCar.id);
    navigate('/taqqoslash');
    showToast('Elektromobillar uchun 0% boshlang‘ich to‘lov rejimi faollashtirildi');
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
    showToast('Obuna muvaffaqiyatli rasmiylashtirildi!');
  };

  const comparedCarsList = useMemo(
    () => compareIds.map((id) => CARS.find((c) => c.id === id)).filter(Boolean),
    [compareIds]
  );

  return (
    <div className="app-shell">
      {/* ==================== NAVBAR ==================== */}
      <header className={`navbar ${scrolled || route !== '/' ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="/"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
          >
            <span className="brand-mark__icon">
              <AvtomoraLogo />
            </span>
            <span className="brand-mark__text">
              <span className="brand-mark__name">{SITE_CONFIG.brandName}</span>
              <span className="brand-mark__sub">{SITE_CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Asosiy menyu">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className={route === item.path ? 'nav-link--active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                {item.label}
                {item.path === '/katalog' && <span className="nav-mini-count">{CARS.length}</span>}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="currency-toggle-btn"
              title="Valyutani almashtirish (USD / UZS)"
              onClick={() => setCurrency((c) => (c === 'USD' ? 'UZS' : 'USD'))}
            >
              {currency}
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              title="Taqqoslash sahifasi"
              onClick={() => navigate('/taqqoslash')}
            >
              <ScaleIcon size={16} />
              <span className="nav-badge-count">{comparedCarsList.length}</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              title="Saralangan modellar"
              onClick={() => {
                setOnlyFavorites(true);
                navigate('/katalog');
              }}
            >
              <HeartIcon filled={onlyFavorites || favorites.length > 0} size={16} />
              {favorites.length > 0 && (
                <span className="nav-badge-count">{favorites.length}</span>
              )}
            </button>

            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-pill-btn nav-pill-btn--tg"
              title={`Telegram: @${SITE_CONFIG.telegramUsername}`}
            >
              <TelegramIcon size={14} />
              <span>Telegram</span>
            </a>

            <button
              type="button"
              className="nav-pill-btn"
              onClick={() => setContactModalContext('')}
            >
              Bog‘lanish
            </button>

            <button
              type="button"
              className="nav-icon-btn mobile-menu-toggle"
              aria-label="Menyu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <CloseIcon size={17} /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={route === item.path ? 'nav-link--active' : ''}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.path);
              }}
            >
              {item.label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
            <a href={SITE_CONFIG.phoneHref} className="call-direct-btn" style={{ flex: 1, justifyContent: 'center' }}>
              <PhoneIcon size={14} /> {SITE_CONFIG.phoneDisplay}
            </a>
            <a href={SITE_CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" className="tg-direct-btn" style={{ flex: 1, justifyContent: 'center' }}>
              <TelegramIcon size={14} /> @{SITE_CONFIG.telegramUsername}
            </a>
          </div>
        </div>
      )}

      {/* ==================== PAGE CONTENT ==================== */}
      <main className="main-content">
        {route === '/' && (
          <HomePage
            cars={CARS}
            currency={currency}
            uniqueBrands={uniqueBrands}
            brandFilter={brandFilter}
            setBrandFilter={setBrandFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            purposeFilter={purposeFilter}
            setPurposeFilter={setPurposeFilter}
            budgetFilter={budgetFilter}
            setBudgetFilter={setBudgetFilter}
            favorites={favorites}
            compareIds={compareIds}
            onSelectCar={setSelectedCar}
            onToggleFavorite={toggleFavorite}
            onToggleCompare={toggleCompare}
            onNavigate={navigate}
            onOpenContact={(ctx) => setContactModalContext(ctx)}
          />
        )}

        {route === '/katalog' && (
          <CatalogPage
            cars={CARS}
            currency={currency}
            uniqueBrands={uniqueBrands}
            brandFilter={brandFilter}
            setBrandFilter={setBrandFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            purposeFilter={purposeFilter}
            setPurposeFilter={setPurposeFilter}
            budgetFilter={budgetFilter}
            setBudgetFilter={setBudgetFilter}
            onlyFavorites={onlyFavorites}
            setOnlyFavorites={setOnlyFavorites}
            favorites={favorites}
            compareIds={compareIds}
            onSelectCar={setSelectedCar}
            onToggleFavorite={toggleFavorite}
            onToggleCompare={toggleCompare}
            onResetFilters={resetFilters}
          />
        )}

        {route === '/toifalar' && (
          <CategoriesPage
            cars={CARS}
            currency={currency}
            setBrandFilter={setBrandFilter}
            setCategoryFilter={setCategoryFilter}
            onNavigate={navigate}
          />
        )}

        {route === '/taqqoslash' && (
          <ComparePage
            cars={CARS}
            currency={currency}
            compareIds={compareIds}
            onChangeCompare={setCompareIds}
            calcCarId={calcCarId}
            onChangeCalcCarId={setCalcCarId}
            downPct={downPct}
            onChangeDownPct={setDownPct}
            onRequestQuote={(summary) => setContactModalContext(summary)}
            onSelectCar={setSelectedCar}
          />
        )}

        {route === '/aksiyalar' && (
          <PromosPage
            cars={CARS}
            currency={currency}
            favorites={favorites}
            compareIds={compareIds}
            onSelectCar={setSelectedCar}
            onToggleFavorite={toggleFavorite}
            onToggleCompare={toggleCompare}
            onActivateEvPromo={handleActivateEvPromo}
            onOpenContact={(ctx) => setContactModalContext(ctx)}
          />
        )}

        {route === '/biz-haqimizda' && (
          <AboutPage onSentToast={showToast} />
        )}
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-mark">
                <span className="brand-mark__icon">
                  <AvtomoraLogo />
                </span>
                <span className="brand-mark__text">
                  <span className="brand-mark__name">{SITE_CONFIG.brandName}</span>
                  <span className="brand-mark__sub">{SITE_CONFIG.tagline}</span>
                </span>
              </div>
              <p className="footer__desc">
                Toshkent, Samarqand va Farg‘onadagi {CARS.length}+ premium elektromobillar, biznes sedanlar va superkarlar rasmiy shourumi.
              </p>
              <div className="footer__socials">
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  title="Telegram shaxsiy"
                >
                  TG
                </a>
                <a
                  href={SITE_CONFIG.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  title="Telegram Bot"
                >
                  BOT
                </a>
                <a href={SITE_CONFIG.phoneHref} className="footer__social-btn" title="Qo‘ng‘iroq">
                  <PhoneIcon size={14} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="footer__heading">Sahifalar</h4>
              <ul className="footer__list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.path);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Aloqa va Xizmatlar</h4>
              <ul className="footer__list">
                <li>
                  <a href={SITE_CONFIG.phoneHref} style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: '#0088cc' }}>
                    Telegram: @{SITE_CONFIG.telegramUsername}
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.botUrl} target="_blank" rel="noopener noreferrer">
                    Bot: @{SITE_CONFIG.botUsername}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}
                    onClick={() => setContactModalContext('Test-drive yozilish')}
                  >
                    Bepul Test-drive
                  </button>
                </li>
                <li><span>Toshkent: Amir Temur shoh ko‘chasi, 108</span></li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Yangiliklarga Obuna</h4>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Yangi kelgan modellar, maxsus aksiyalar va yopiq taqdimotlar haqida birinchi bo‘lib xabardor bo‘ling.
              </p>
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Email manzilingizni kiriting"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn" aria-label="Obuna bo‘lish">
                  <ArrowRightIcon size={16} />
                </button>
              </form>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© 2026 Avtomora Motors. Barcha huquqlar himoyalangan.</span>
            <span>Tel: {SITE_CONFIG.phoneDisplay} · Telegram: @{SITE_CONFIG.telegramUsername}</span>
          </div>
        </div>
      </footer>

      {/* ==================== FLOATING QUICK CONTACT & COMPARE DOCK ==================== */}
      <div className="floating-contact-dock">
        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn dock-btn--tg"
          title={`Telegram: @${SITE_CONFIG.telegramUsername}`}
        >
          <TelegramIcon size={16} />
          <span>@{SITE_CONFIG.telegramUsername}</span>
        </a>
        <a href={SITE_CONFIG.phoneHref} className="dock-btn dock-btn--phone" title="Qo‘ng‘iroq qilish">
          <PhoneIcon size={15} />
          <span>{SITE_CONFIG.phoneDisplay}</span>
        </a>
      </div>

      {route !== '/taqqoslash' && comparedCarsList.length > 0 && (
        <div className="floating-compare-bar">
          <div className="floating-compare-bar__thumbs">
            {comparedCarsList.map((c) => (
              <img key={c.id} src={c.image} alt={c.model} title={`${c.brand} ${c.model}`} />
            ))}
          </div>
          <button
            type="button"
            className="floating-compare-bar__btn"
            onClick={() => navigate('/taqqoslash')}
          >
            <ScaleIcon size={14} />
            <span>Taqqoslash ({comparedCarsList.length})</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>
      )}

      {/* ==================== MODALS & TOAST ==================== */}
      {selectedCar && (
        <CarModal
          key={selectedCar.id}
          car={selectedCar}
          currency={currency}
          initialMode={purposeFilter}
          isCompared={compareIds.includes(selectedCar.id)}
          onToggleCompare={toggleCompare}
          onClose={() => setSelectedCar(null)}
          onBooked={(msg) => showToast(msg)}
        />
      )}

      {contactModalContext !== null && (
        <ContactModal
          contextNote={contactModalContext}
          onClose={() => setContactModalContext(null)}
          onSent={(msg) => showToast(msg)}
        />
      )}

      {toast && (
        <div className="toast-banner" role="status">
          <CheckIcon size={15} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
