import { useMemo } from 'react';
import { EXPERIENCES } from '../data/cars';
import { formatMoney } from '../utils/format';
import { ArrowRightIcon } from '../components/Icons';

export default function CategoriesPage({
  cars,
  currency,
  setBrandFilter,
  setCategoryFilter,
  onNavigate,
}) {
  const brandCards = useMemo(() => {
    const map = new Map();
    for (const car of cars) {
      const prev = map.get(car.brand) || { brand: car.brand, count: 0, minPrice: Infinity, image: car.image };
      prev.count += 1;
      if (car.price < prev.minPrice) prev.minPrice = car.price;
      map.set(car.brand, prev);
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [cars]);

  return (
    <section className="section page-top-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">TOIFALAR VA JAHON BRENDLARI</span>
            <h1 className="section-title">Haydash Tajribasi va Markalar</h1>
            <p className="section-desc">
              O‘zingizga mos kuzov turi yoki sevimli avtomobil brendini tanlang — biz darhol katalogga o‘tkazamiz.
            </p>
          </div>
        </div>

        <div className="exp-grid" style={{ marginBottom: 56 }}>
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="exp-card"
              onClick={() => {
                setBrandFilter('Barchasi');
                setCategoryFilter(exp.category);
                onNavigate('/katalog');
              }}
            >
              <img src={exp.image} alt={exp.title} />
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

        {/* Showroom Atmosphere Gallery */}
        <div className="section-header">
          <div>
            <span className="eyebrow">SHOURUM VA TEXNOLOGIYA</span>
            <h2 className="section-title">Premium Muhit va Sifat Nazorati</h2>
          </div>
        </div>

        <div className="gallery-trio" style={{ marginBottom: 56 }}>
          <div className="gallery-card">
            <img src="/images/car-showroom.jpg" alt="Avtomora markaziy shourum" />
            <div className="gallery-card__caption">
              <strong>Markaziy Shourum</strong>
              <span>Har bir avtomobil maxsus yoritilgan VIP galereyada taqdim etiladi.</span>
            </div>
          </div>
          <div className="gallery-card">
            <img src="/images/car-cockpit.jpg" alt="Premium avtomobil saloni" />
            <div className="gallery-card__caption">
              <strong>Nappa Charm va Raqamli Kokpit</strong>
              <span>Eng so‘nggi 2026-yil interyer va multimedia texnologiyalari.</span>
            </div>
          </div>
          <div className="gallery-card">
            <img src="/images/car-ev-charge.jpg" alt="Elektromobil quvvatlash" />
            <div className="gallery-card__caption">
              <strong>800V Tezkor Quvvatlash</strong>
              <span>Shourumlarimizda bepul tezkor DC quvvatlash stansiyalari mavjud.</span>
            </div>
          </div>
        </div>

        {/* All Brands Directory */}
        <div className="section-header">
          <div>
            <span className="eyebrow">BRENDLAR KATALOGI ({brandCards.length} TA MARKA)</span>
            <h2 className="section-title">Marka Bo‘yicha Tanlang</h2>
          </div>
        </div>

        <div className="brands-grid">
          {brandCards.map((item) => (
            <button
              key={item.brand}
              type="button"
              className="brand-tile"
              onClick={() => {
                setCategoryFilter('Barchasi');
                setBrandFilter(item.brand);
                onNavigate('/katalog');
              }}
            >
              <img src={item.image} alt={item.brand} className="brand-tile__thumb" />
              <div className="brand-tile__info">
                <strong>{item.brand}</strong>
                <span>{item.count} ta model · {formatMoney(item.minPrice, currency)} dan</span>
              </div>
              <ArrowRightIcon size={15} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
