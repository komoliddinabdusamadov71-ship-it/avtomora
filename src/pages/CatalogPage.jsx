import { useState, useMemo } from 'react';
import { CATEGORIES, PURPOSES, BUDGET_RANGES } from '../data/cars';
import { SearchIcon } from '../components/Icons';
import CarCard from '../components/CarCard';

const FUEL_TYPES = ['Barchasi', 'Elektro', 'Benzin', 'Gibrid', 'Plug-in Gibrid'];
const PAGE_SIZE = 18;

export default function CatalogPage({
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
  onlyFavorites,
  setOnlyFavorites,
  favorites,
  compareIds,
  onSelectCar,
  onToggleFavorite,
  onToggleCompare,
  onResetFilters,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [fuelFilter, setFuelFilter] = useState('Barchasi');
  const [sortBy, setSortBy] = useState('popular');
  const filterKey = `${brandFilter}|${categoryFilter}|${purposeFilter}|${budgetFilter}|${fuelFilter}|${searchQuery}|${onlyFavorites}|${sortBy}`;
  const [pageState, setPageState] = useState({ key: filterKey, page: 1 });
  const [showAll, setShowAll] = useState(false);
  const page = pageState.key === filterKey ? pageState.page : 1;

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = cars.filter((car) => {
      if (onlyFavorites && !favorites.includes(car.id)) return false;
      if (brandFilter !== 'Barchasi' && car.brand !== brandFilter) return false;
      if (
        categoryFilter !== 'Barchasi' &&
        car.category !== categoryFilter &&
        !car.tags?.includes(categoryFilter)
      ) {
        return false;
      }
      if (fuelFilter !== 'Barchasi' && car.specs.fuelType !== fuelFilter) return false;
      if (!car.purposes.includes(purposeFilter)) return false;

      if (budgetFilter === 'under-60' && car.price >= 60000) return false;
      if (budgetFilter === '60-110' && (car.price < 60000 || car.price > 110000)) return false;
      if (budgetFilter === '110-180' && (car.price < 110000 || car.price > 180000)) return false;
      if (budgetFilter === '180-300' && (car.price < 180000 || car.price > 300000)) return false;
      if (budgetFilter === 'over-300' && car.price <= 300000) return false;

      if (q) {
        const hay = `${car.brand} ${car.model} ${car.category} ${car.shortDesc} ${car.specs.rangeOrEngine}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'accel') sorted.sort((a, b) => a.specs.accelNum - b.specs.accelNum);
    else if (sortBy === 'power') sorted.sort((a, b) => b.specs.powerNum - a.specs.powerNum);
    else sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);

    return sorted;
  }, [cars, brandFilter, categoryFilter, fuelFilter, purposeFilter, budgetFilter, searchQuery, sortBy, onlyFavorites, favorites]);

  const totalPages = Math.max(1, Math.ceil(filteredCars.length / PAGE_SIZE));
  const visibleCars = showAll
    ? filteredCars
    : filteredCars.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasActive =
    brandFilter !== 'Barchasi' ||
    categoryFilter !== 'Barchasi' ||
    fuelFilter !== 'Barchasi' ||
    budgetFilter !== 'all' ||
    searchQuery.trim() !== '' ||
    onlyFavorites;

  return (
    <section className="section page-top-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">TO‘LIQ AVTOMOBIL KATALOGI · {cars.length} MODEL</span>
            <h1 className="section-title">Barcha Avtomobillar ({filteredCars.length} ta topildi)</h1>
            <p className="section-desc">
              Marka, narx, yoqilg‘i turi va tezlik bo‘yicha qidiring. Har bir kartada taqqoslash va Wikipedia tugmasi mavjud.
            </p>
          </div>

          {hasActive && (
            <button
              type="button"
              className="outline-pill-btn"
              onClick={() => {
                onResetFilters();
                setSearchQuery('');
                setFuelFilter('Barchasi');
              }}
            >
              <span>Barcha filtrlarni tozalash</span>
            </button>
          )}
        </div>

        {/* Rich Catalog Filter Panel */}
        <div className="catalog-filter-panel">
          <div className="catalog-search-box">
            <SearchIcon size={17} />
            <input
              type="text"
              placeholder="Model yoki brend nomi bilan qidiring (masalan: Porsche, BYD, V12, Plaid)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className="sort-select"
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            aria-label="Marka"
          >
            {uniqueBrands.map((b) => (
              <option key={b} value={b}>
                {b === 'Barchasi' ? 'Barcha markalar' : b}
              </option>
            ))}
          </select>

          <select
            className="sort-select"
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
            aria-label="Byudjet"
          >
            {BUDGET_RANGES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>

          <select
            className="sort-select"
            value={purposeFilter}
            onChange={(e) => setPurposeFilter(e.target.value)}
            aria-label="Xizmat turi"
          >
            {PURPOSES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Saralash"
          >
            <option value="popular">Saralash: Mashhurlik</option>
            <option value="price-asc">Narx: Arzondan qimmatga</option>
            <option value="price-desc">Narx: Qimmatdan arzonga</option>
            <option value="accel">Tezlanish: Eng tezkor (0–100)</option>
            <option value="power">Quvvat: Eng kuchli (ot kuchi)</option>
          </select>
        </div>

        {/* Category & Fuel Tabs */}
        <div className="catalog-controls">
          <div className="filter-tabs" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setOnlyFavorites(false);
                  setCategoryFilter(cat);
                }}
                className={`filter-tab ${!onlyFavorites && categoryFilter === cat ? 'filter-tab--active' : ''}`}
              >
                {cat}
              </button>
            ))}
            {favorites.length > 0 && (
              <button
                type="button"
                onClick={() => setOnlyFavorites((v) => !v)}
                className={`filter-tab ${onlyFavorites ? 'filter-tab--active' : ''}`}
              >
                Saralangan ({favorites.length})
              </button>
            )}
          </div>

          <div className="filter-tabs">
            {FUEL_TYPES.map((ft) => (
              <button
                key={ft}
                type="button"
                onClick={() => setFuelFilter(ft)}
                className={`filter-tab filter-tab--sm ${fuelFilter === ft ? 'filter-tab--active' : ''}`}
              >
                {ft === 'Barchasi' ? 'Barcha yoqilg‘i' : ft}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        {visibleCars.length === 0 ? (
          <div className="empty-catalog">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', margin: '0 0 8px' }}>
              Tanlangan mezonlar bo‘yicha model topilmadi
            </h3>
            <p style={{ color: 'var(--ink-secondary)', marginBottom: 18 }}>
              Qidiruv so‘zini yoki filtr sozlamalarini o‘zgartirib ko‘ring.
            </p>
            <button
              type="button"
              className="btn-dark-pill"
              onClick={() => {
                onResetFilters();
                setSearchQuery('');
                setFuelFilter('Barchasi');
              }}
              style={{ padding: '11px 22px' }}
            >
              Barcha {cars.length} ta modelni ko‘rsatish
            </button>
          </div>
        ) : (
          <>
            <div className="cars-grid">
              {visibleCars.map((car) => (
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

            {/* Pagination */}
            {filteredCars.length > PAGE_SIZE && (
              <div className="pagination-bar">
                {!showAll && (
                  <div className="pagination-pages">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setPageState({ key: filterKey, page: p });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`page-num-btn ${page === p ? 'page-num-btn--active' : ''}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className="outline-pill-btn"
                  onClick={() => setShowAll((v) => !v)}
                >
                  {showAll
                    ? `Sahifalashga qaytish (${PAGE_SIZE} ta / sahifa)`
                    : `Hammasini bitta sahifada ko‘rish (${filteredCars.length} ta)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
