import { useState, useMemo } from 'react';
import {
  ArrowRightIcon,
  PlusIcon,
  TrashIcon,
  WikiIcon,
  ExternalIcon,
  StarIcon,
} from './Icons';
import { formatMoney, calculateLease, getWikipediaUrl } from '../utils/format';

const SPEC_TABS = [
  { id: 'all', label: 'Barcha ko‘rsatkichlar (20+)' },
  { id: 'perf', label: 'Dinamika va Quvvat' },
  { id: 'size', label: 'O‘lcham va Tuzilish' },
  { id: 'finance', label: 'Narx va Moliya' },
];

export default function CompareFinanceSection({
  cars,
  currency = 'USD',
  compareIds,
  onChangeCompare,
  calcCarId,
  onChangeCalcCarId,
  downPct,
  onChangeDownPct,
  onRequestQuote,
  onSelectCar,
}) {
  const [months, setMonths] = useState(36);
  const [specGroup, setSpecGroup] = useState('all');
  const [onlyDiffs, setOnlyDiffs] = useState(false);
  const [searchSlot, setSearchSlot] = useState('');

  // Trade-in calculator state
  const [tradeInYear, setTradeInYear] = useState(2022);
  const [tradeInMileage, setTradeInMileage] = useState(45000);
  const [tradeInSegment, setTradeInSegment] = useState(35000);

  const selectedCars = useMemo(() => {
    const resolved = compareIds
      .map((id) => cars.find((c) => c.id === id))
      .filter(Boolean);
    if (resolved.length < 2) {
      const defaults = [cars[0], cars[2], cars[7]].filter(Boolean);
      for (const d of defaults) {
        if (resolved.length < 2 && !resolved.some((r) => r.id === d.id)) {
          resolved.push(d);
        }
      }
    }
    return resolved.slice(0, 4);
  }, [cars, compareIds]);

  const calcCar = cars.find((c) => c.id === calcCarId) || cars[0];
  const isEvPromo = calcCar.category === 'Elektromobil' && downPct === 0;
  const lease = calculateLease({
    price: calcCar.price,
    downPct,
    months,
    annualRate: isEvPromo ? 0.08 : 0.095,
  });

  // Trade-in estimate
  const agePenalty = Math.max(0, 2026 - tradeInYear) * 0.085;
  const kmPenalty = Math.min(0.32, (tradeInMileage / 100000) * 0.14);
  const estimatedTradeIn = Math.max(
    4500,
    Math.round(tradeInSegment * Math.max(0.28, 1 - agePenalty - kmPenalty))
  );
  const afterTradeInPrice = Math.max(0, calcCar.price - estimatedTradeIn);

  const filteredOptions = useMemo(() => {
    const q = searchSlot.trim().toLowerCase();
    if (!q) return cars;
    return cars.filter(
      (c) =>
        c.brand.toLowerCase().includes(q) ||
        c.model.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [cars, searchSlot]);

  const handleSlotChange = (index, newId) => {
    const next = selectedCars.map((c) => c.id);
    next[index] = newId;
    onChangeCompare(Array.from(new Set(next)));
  };

  const handleAddSlot = () => {
    if (selectedCars.length >= 4) return;
    const candidate = cars.find((c) => !selectedCars.some((s) => s.id === c.id));
    if (candidate) {
      onChangeCompare([...selectedCars.map((c) => c.id), candidate.id]);
    }
  };

  const handleRemoveSlot = (index) => {
    if (selectedCars.length <= 2) return;
    const next = selectedCars.filter((_, idx) => idx !== index).map((c) => c.id);
    onChangeCompare(next);
  };

  // Max values for visual bars
  const maxPower = Math.max(...selectedCars.map((c) => c.specs.powerNum));
  const maxTorque = Math.max(...selectedCars.map((c) => c.specs.torqueNum));
  const maxSpeed = Math.max(...selectedCars.map((c) => c.specs.topSpeedNum));
  const minAccel = Math.min(...selectedCars.map((c) => c.specs.accelNum));
  const minPrice = Math.min(...selectedCars.map((c) => c.price));
  const maxTrunk = Math.max(...selectedCars.map((c) => c.specs.trunkNum));
  const minWeight = Math.min(...selectedCars.map((c) => c.specs.weightNum));
  const maxClearance = Math.max(...selectedCars.map((c) => c.specs.clearanceNum));

  const rows = [
    {
      group: 'finance',
      label: 'Rasmiy narx',
      values: selectedCars.map((c) => formatMoney(c.price, currency)),
      winners: selectedCars.map((c) => c.price === minPrice),
    },
    {
      group: 'finance',
      label: '36 oy lizing (20% boshlang‘ich)',
      values: selectedCars.map(
        (c) =>
          `${formatMoney(
            calculateLease({ price: c.price, downPct: 20, months: 36 }).monthlyPayment,
            currency
          )} / oy`
      ),
      winners: selectedCars.map((c) => c.price === minPrice),
    },
    {
      group: 'finance',
      label: 'Kunlik VIP ijara',
      values: selectedCars.map((c) => `${formatMoney(c.dailyRent, currency)} / kun`),
      winners: selectedCars.map(
        (c) => c.dailyRent === Math.min(...selectedCars.map((x) => x.dailyRent))
      ),
    },
    {
      group: 'finance',
      label: 'Mijozlar bahosi',
      values: selectedCars.map((c) => `★ ${c.rating} (${c.reviewsCount} sharh)`),
      winners: selectedCars.map(
        (c) => c.rating === Math.max(...selectedCars.map((x) => x.rating))
      ),
    },
    {
      group: 'perf',
      label: 'Quvvat (Ot kuchi)',
      values: selectedCars.map((c) => c.specs.power),
      winners: selectedCars.map((c) => c.specs.powerNum === maxPower),
      bars: selectedCars.map((c) => Math.round((c.specs.powerNum / maxPower) * 100)),
    },
    {
      group: 'perf',
      label: 'Aylantiruvchi moment',
      values: selectedCars.map((c) => c.specs.torque),
      winners: selectedCars.map((c) => c.specs.torqueNum === maxTorque),
      bars: selectedCars.map((c) => Math.round((c.specs.torqueNum / maxTorque) * 100)),
    },
    {
      group: 'perf',
      label: '0–100 km/soat tezlanish',
      values: selectedCars.map((c) => c.specs.accel),
      winners: selectedCars.map((c) => c.specs.accelNum === minAccel),
      bars: selectedCars.map((c) => Math.round((minAccel / c.specs.accelNum) * 100)),
    },
    {
      group: 'perf',
      label: 'Maksimal tezlik',
      values: selectedCars.map((c) => c.specs.topSpeed),
      winners: selectedCars.map((c) => c.specs.topSpeedNum === maxSpeed),
      bars: selectedCars.map((c) => Math.round((c.specs.topSpeedNum / maxSpeed) * 100)),
    },
    {
      group: 'perf',
      label: 'Dvigatel / Yurish zaxirasi',
      values: selectedCars.map((c) => c.specs.rangeOrEngine),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'perf',
      label: 'Yoqilg‘i turi',
      values: selectedCars.map((c) => c.specs.fuelType),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'perf',
      label: 'O‘rtacha sarf (100 km)',
      values: selectedCars.map((c) => c.specs.consumption),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'perf',
      label: 'Uzatma (Drive)',
      values: selectedCars.map((c) => c.specs.drive),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'perf',
      label: 'Transmissiya',
      values: selectedCars.map((c) => c.specs.transmission),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'size',
      label: 'Toifa va Yil',
      values: selectedCars.map((c) => `${c.category} · ${c.year}`),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'size',
      label: 'O‘rindiqlar soni',
      values: selectedCars.map((c) => c.specs.seats),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'size',
      label: 'Yukxona hajmi',
      values: selectedCars.map((c) => c.specs.trunk),
      winners: selectedCars.map((c) => c.specs.trunkNum === maxTrunk),
    },
    {
      group: 'size',
      label: 'Avtomobil vazni',
      values: selectedCars.map((c) => c.specs.weight),
      winners: selectedCars.map((c) => c.specs.weightNum === minWeight),
    },
    {
      group: 'size',
      label: 'Umumiy uzunlik',
      values: selectedCars.map((c) => c.specs.length),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'size',
      label: 'Yo‘l klirensi',
      values: selectedCars.map((c) => c.specs.clearance),
      winners: selectedCars.map((c) => c.specs.clearanceNum === maxClearance),
    },
    {
      group: 'finance',
      label: 'Rasmiy kafolat',
      values: selectedCars.map((c) => c.specs.warranty),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'size',
      label: 'Xavfsizlik',
      values: selectedCars.map((c) => c.specs.safety),
      winners: selectedCars.map(() => false),
    },
    {
      group: 'size',
      label: 'Asosiy jihozlar',
      values: selectedCars.map((c) => c.features.slice(0, 3).join(' · ')),
      winners: selectedCars.map(() => false),
    },
  ];

  const visibleRows = rows.filter((row) => {
    if (specGroup !== 'all' && row.group !== specGroup) return false;
    if (onlyDiffs && new Set(row.values).size <= 1) return false;
    return true;
  });

  return (
    <section className="section" id="taqqoslash">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">AQLLI TANLOV STUDIYASI · 2–4 MODEL</span>
            <h2 className="section-title">Katta Taqqoslash, Lizing va Trade-in</h2>
            <p className="section-desc">
              {cars.length} ta avtomobil orasidan 4 tagacha modelni bir vaqtda 20+ ko‘rsatkich bo‘yicha solishtiring, Wikipedia ma’lumotlarini oching va lizing/trade-in hisoblang.
            </p>
          </div>

          {selectedCars.length < 4 && (
            <button type="button" className="outline-pill-btn" onClick={handleAddSlot}>
              <PlusIcon size={15} />
              <span>Yana model qo‘shish ({selectedCars.length}/4)</span>
            </button>
          )}
        </div>

        {/* FULL-WIDTH MULTI-CAR COMPARISON CARD */}
        <div className="studio-card" style={{ marginBottom: 28 }}>
          <div className="compare-toolbar">
            <div className="filter-tabs">
              {SPEC_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSpecGroup(t.id)}
                  className={`filter-tab ${specGroup === t.id ? 'filter-tab--active' : ''}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="compare-toolbar__right">
              <input
                type="text"
                className="compare-search-input"
                placeholder="Ro‘yxatdan tez qidirish (masalan: Ferrari, BYD)..."
                value={searchSlot}
                onChange={(e) => setSearchSlot(e.target.value)}
              />
              <label className="diff-checkbox">
                <input
                  type="checkbox"
                  checked={onlyDiffs}
                  onChange={(e) => setOnlyDiffs(e.target.checked)}
                />
                <span>Faqat farqlar</span>
              </label>
            </div>
          </div>

          <div className="compare-scroll-wrap">
            <table className="compare-table compare-table--multi">
              <thead>
                <tr>
                  <th className="compare-col-label">
                    <div className="compare-legend">
                      <strong>Texnik Parametrlar</strong>
                      <span>Oltin rang — eng yaxshi ko‘rsatkich</span>
                    </div>
                  </th>
                  {selectedCars.map((car, idx) => (
                    <th key={car.id + '-' + idx} className="compare-col-car">
                      <div className="compare-car-header">
                        <div className="compare-car-header__img-wrap" onClick={() => onSelectCar && onSelectCar(car)}>
                          <img src={car.image} alt={`${car.brand} ${car.model}`} />
                          <span className="compare-car-header__badge">{car.badge}</span>
                          {selectedCars.length > 2 && (
                            <button
                              type="button"
                              className="compare-remove-btn"
                              title="Olib tashlash"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveSlot(idx);
                              }}
                            >
                              <TrashIcon size={13} />
                            </button>
                          )}
                        </div>

                        <select
                          className="compare-select"
                          value={car.id}
                          onChange={(e) => handleSlotChange(idx, e.target.value)}
                        >
                          {!filteredOptions.some((o) => o.id === car.id) && (
                            <option value={car.id}>
                              {car.brand} {car.model}
                            </option>
                          )}
                          {filteredOptions.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.brand} {c.model} — {formatMoney(c.price, currency)}
                            </option>
                          ))}
                        </select>

                        <div className="compare-car-header__links">
                          <span className="compare-mini-rating">
                            <StarIcon size={12} /> {car.rating}
                          </span>
                          <a
                            href={getWikipediaUrl(car.wikiTitle, 'en')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="compare-wiki-link"
                          >
                            <WikiIcon size={12} /> Wikipedia <ExternalIcon size={11} />
                          </a>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.label}>
                    <th className="compare-col-label">{row.label}</th>
                    {row.values.map((val, idx) => (
                      <td
                        key={idx}
                        className={row.winners[idx] ? 'compare-win' : ''}
                      >
                        <div className="compare-cell-val">
                          <span>{val}</span>
                          {row.winners[idx] && <span className="win-dot">★</span>}
                        </div>
                        {row.bars && (
                          <div className="compare-bar-track">
                            <div
                              className={`compare-bar-fill ${row.winners[idx] ? 'compare-bar-fill--win' : ''}`}
                              style={{ width: `${Math.max(12, row.bars[idx])}%` }}
                            />
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* BOTTOM 2-COLUMN: LEASE CALCULATOR + TRADE-IN ESTIMATOR */}
        <div className="studio-grid studio-grid--equal">
          <div className="studio-card">
            <div className="studio-card__head">
              <h3 className="studio-card__title">Tezkor Lizing Hisobi</h3>
              {isEvPromo && (
                <span className="promo-chip">EV 0% Aksiya</span>
              )}
            </div>

            <div className="calc-group">
              <div className="calc-label-row">
                <span>Avtomobilni tanlang ({cars.length} model)</span>
                <span style={{ color: 'var(--accent-gold)' }}>{formatMoney(calcCar.price, currency)}</span>
              </div>
              <select
                className="compare-select"
                value={calcCar.id}
                onChange={(e) => onChangeCalcCarId(e.target.value)}
              >
                {cars.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.brand} {c.model} — {formatMoney(c.price, currency)}
                  </option>
                ))}
              </select>
            </div>

            <div className="calc-group">
              <div className="calc-label-row">
                <span>Boshlang‘ich to‘lov</span>
                <span>{downPct}% ({formatMoney(lease.downAmount, currency)})</span>
              </div>
              <input
                className="calc-range"
                type="range"
                min={0}
                max={65}
                step={5}
                value={downPct}
                onChange={(e) => onChangeDownPct(Number(e.target.value))}
              />
            </div>

            <div className="calc-group">
              <div className="calc-label-row">
                <span>Muddat (oy)</span>
                <span>{months} oy</span>
              </div>
              <div className="calc-term-pills">
                {[12, 24, 36, 48, 60, 72].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`calc-term-btn ${months === m ? 'calc-term-btn--active' : ''}`}
                  >
                    {m} oy
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-result-box">
              <span className="calc-monthly-label">Taxminiy oylik to‘lov ({isEvPromo ? '8% yillik EV' : '9.5% yillik'})</span>
              <div className="calc-monthly-val">
                {formatMoney(lease.monthlyPayment, currency)}{' '}
                <span style={{ fontSize: '0.9rem', fontFamily: 'var(--font-sans)', color: 'var(--ink-muted)' }}>/ oy</span>
              </div>
              <div className="calc-breakdown">
                <span>Boshlang‘ich: <strong>{formatMoney(lease.downAmount, currency)}</strong></span>
                <span>Qoldiq summa: <strong>{formatMoney(lease.principal, currency)}</strong></span>
              </div>
            </div>

            <button
              type="button"
              className="btn-dark-pill btn-full"
              style={{ marginTop: 18, padding: '12px 20px' }}
              onClick={() =>
                onRequestQuote(
                  `Lizing hisobi: ${calcCar.brand} ${calcCar.model} — ${downPct}% boshlang‘ich (${months} oy, oyiga ${formatMoney(lease.monthlyPayment, currency)})`
                )
              }
            >
              <span>Ushbu hisob bilan ariza qoldirish</span>
              <ArrowRightIcon />
            </button>
          </div>

          {/* Right: Interactive Trade-In Calculator */}
          <div className="studio-card">
            <div className="studio-card__head">
              <h3 className="studio-card__title">Trade-In Baholash Kalkulyatori</h3>
              <span className="promo-chip">+$3,000 Bonus</span>
            </div>

            <div className="calc-group">
              <div className="calc-label-row">
                <span>Joriy avtomobilingiz toifasi</span>
                <span>{formatMoney(tradeInSegment, currency)}</span>
              </div>
              <select
                className="compare-select"
                value={tradeInSegment}
                onChange={(e) => setTradeInSegment(Number(e.target.value))}
              >
                <option value={18000}>Ekonom / Shahar sedani (Cobalt, Onix, Gentra)</option>
                <option value={28000}>O‘rta klass sedan / krossover (Malibu, Sonata, K5)</option>
                <option value={45000}>Biznes klass / EV (Camry, BYD Han, Song Plus)</option>
                <option value={75000}>Premium SUV / Sedan (Prado, BMW 5, E-Class)</option>
                <option value={125000}>Flagman Luks (Land Cruiser 300, S-Class, Range Rover)</option>
              </select>
            </div>

            <div className="calc-group">
              <div className="calc-label-row">
                <span>Ishlab chiqarilgan yili</span>
                <span>{tradeInYear}-yil</span>
              </div>
              <input
                className="calc-range"
                type="range"
                min={2014}
                max={2025}
                step={1}
                value={tradeInYear}
                onChange={(e) => setTradeInYear(Number(e.target.value))}
              />
            </div>

            <div className="calc-group">
              <div className="calc-label-row">
                <span>Yurgan masofasi</span>
                <span>{tradeInMileage.toLocaleString('en-US')} km</span>
              </div>
              <input
                className="calc-range"
                type="range"
                min={5000}
                max={220000}
                step={5000}
                value={tradeInMileage}
                onChange={(e) => setTradeInMileage(Number(e.target.value))}
              />
            </div>

            <div className="calc-result-box">
              <span className="calc-monthly-label">Eski mashinangizning taxminiy Trade-in qiymati</span>
              <div className="calc-monthly-val" style={{ color: 'var(--accent-gold)' }}>
                {formatMoney(estimatedTradeIn, currency)}
              </div>
              <div className="calc-breakdown">
                <span>Tanlangan ({calcCar.model}): <strong>{formatMoney(calcCar.price, currency)}</strong></span>
                <span>Qo‘shimcha to‘lov: <strong>{formatMoney(afterTradeInPrice, currency)}</strong></span>
              </div>
            </div>

            <button
              type="button"
              className="btn-dark-pill btn-full"
              style={{ marginTop: 18, padding: '12px 20px' }}
              onClick={() =>
                onRequestQuote(
                  `Trade-in so‘rovi: ${tradeInYear}-yil (${tradeInMileage} km) -> ${calcCar.brand} ${calcCar.model}. Taxminiy baho: ${formatMoney(estimatedTradeIn, currency)}`
                )
              }
            >
              <span>30 daqiqada aniq baholatish</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
