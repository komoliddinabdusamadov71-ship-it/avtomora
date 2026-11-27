import CompareFinanceSection from '../components/CompareFinanceSection';

const PRESETS = [
  {
    label: 'Superkarlar Jangi: Porsche vs Ferrari vs Lamborghini vs McLaren',
    ids: ['porsche-911-gt3-rs', 'ferrari-296-gtb', 'lamborghini-revuelto', 'mclaren-750s'],
  },
  {
    label: 'Elektromobillar: Tesla Plaid vs Zeekr FR vs BYD U9 vs Porsche Taycan',
    ids: ['tesla-model-s-plaid', 'zeekr-001-fr', 'byd-yangwang-u9', 'porsche-taycan-turbo-gt'],
  },
  {
    label: 'VIP Krossoverlar: Range Rover vs G 63 AMG vs Lexus LX vs Rolls Cullinan',
    ids: ['range-rover-autobiography', 'mercedes-g63-amg', 'lexus-lx600-vip', 'rolls-cullinan-ii'],
  },
  {
    label: 'O‘zbekiston Xitlari: BYD Song Plus vs Li Auto L9 vs Zeekr 001 vs Tahoe',
    ids: ['byd-song-plus-dmi', 'li-auto-l9', 'zeekr-001-you', 'chevrolet-tahoe-high'],
  },
];

export default function ComparePage({
  cars,
  currency,
  compareIds,
  onChangeCompare,
  calcCarId,
  onChangeCalcCarId,
  downPct,
  onChangeDownPct,
  onRequestQuote,
  onSelectCar,
}) {
  return (
    <div className="page-top-pad">
      <div className="container" style={{ paddingTop: 28 }}>
        <div className="preset-strip">
          <span className="preset-strip__label">Tayyor to‘plamlar:</span>
          <div className="preset-strip__btns">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className="filter-tab filter-tab--sm"
                onClick={() => onChangeCompare(p.ids)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <CompareFinanceSection
        cars={cars}
        currency={currency}
        compareIds={compareIds}
        onChangeCompare={onChangeCompare}
        calcCarId={calcCarId}
        onChangeCalcCarId={onChangeCalcCarId}
        downPct={downPct}
        onChangeDownPct={onChangeDownPct}
        onRequestQuote={onRequestQuote}
        onSelectCar={onSelectCar}
      />
    </div>
  );
}
