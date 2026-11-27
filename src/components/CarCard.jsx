import { CarIcon, StarIcon, HeartIcon, ScaleIcon, WikiIcon } from './Icons';
import { formatMoney, getWikipediaUrl } from '../utils/format';

export default function CarCard({
  car,
  currency = 'USD',
  purposeFilter = 'Sotib olish',
  isFav = false,
  isCompared = false,
  onSelect,
  onToggleFavorite,
  onToggleCompare,
}) {
  return (
    <article className="car-card" onClick={() => onSelect(car)}>
      <img
        src={car.image}
        alt={`${car.brand} ${car.model}`}
        className="car-card__img"
        loading="lazy"
        style={{ objectPosition: car.imgPosition || 'center center' }}
      />
      <div className="car-card__gradient" />

      <div className="car-card__top">
        <span className="car-card__brand-pill">
          <CarIcon size={13} />
          {car.brand}
        </span>

        <div className="car-card__micro-actions">
          <a
            href={getWikipediaUrl(car.wikiTitle, 'en')}
            target="_blank"
            rel="noopener noreferrer"
            title={`${car.brand} ${car.model} — Wikipedia`}
            className="car-micro-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <WikiIcon size={14} />
          </a>
          <button
            type="button"
            title={isCompared ? 'Taqqoslashdan olib tashlash' : 'Taqqoslashga qo‘shish'}
            className={`car-micro-btn ${isCompared ? 'car-micro-btn--active' : ''}`}
            onClick={(e) => onToggleCompare(e, car.id)}
          >
            <ScaleIcon size={14} />
          </button>
          <button
            type="button"
            title="Saralanganlarga qo‘shish"
            className={`car-micro-btn ${isFav ? 'car-micro-btn--active' : ''}`}
            onClick={(e) => onToggleFavorite(e, car.id)}
          >
            <HeartIcon filled={isFav} size={14} />
          </button>
        </div>
      </div>

      <div className="car-card__bottom">
        <div className="car-card__badge-row">
          <span className="car-card__badge">{car.badge}</span>
          <span className="car-card__cat-tag">{car.category}</span>
        </div>
        <h3 className="car-card__title">{car.model}</h3>
        <p className="car-card__desc">{car.shortDesc}</p>

        <div className="car-card__specs-row">
          <span className="car-card__spec-chip">{car.specs.power}</span>
          <span className="car-card__spec-chip">0–100: {car.specs.accel}</span>
          <span className="car-card__spec-chip">{car.specs.topSpeed}</span>
        </div>

        <div className="car-card__meta">
          <span className="car-card__rating">
            <StarIcon />
            {car.rating} ({car.reviewsCount})
          </span>
          <span className="car-card__price">
            {purposeFilter === 'Ijara' && car.dailyRent
              ? `${formatMoney(car.dailyRent, currency)} / kun`
              : formatMoney(car.price, currency)}
          </span>
        </div>
      </div>
    </article>
  );
}
