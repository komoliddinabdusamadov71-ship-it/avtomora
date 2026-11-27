export const UZS_RATE = 12850;

export function formatUSD(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

export function formatUZS(amountUSD) {
  const uzs = Math.round((amountUSD * UZS_RATE) / 100000) * 100000;
  return uzs.toLocaleString('en-US').replace(/,/g, ' ') + ' so\u2018m';
}

export function formatMoney(amountUSD, currency = 'USD') {
  return currency === 'UZS' ? formatUZS(amountUSD) : formatUSD(amountUSD);
}

export function calculateLease({ price, downPct, months, annualRate = 0.095 }) {
  const downAmount = (price * downPct) / 100;
  const principal = Math.max(0, price - downAmount);
  const monthlyRate = annualRate / 12;

  let monthlyPayment = 0;
  if (principal > 0 && months > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      monthlyPayment = (principal * (monthlyRate * factor)) / (factor - 1);
    }
  }

  return {
    downAmount,
    principal,
    monthlyPayment,
    totalPayable: downAmount + monthlyPayment * months,
  };
}

export function getWikipediaUrl(wikiTitle, lang = 'en') {
  const encoded = encodeURIComponent(String(wikiTitle || '').replace(/ /g, '_'));
  return `https://${lang}.wikipedia.org/wiki/${encoded}`;
}

export async function fetchWikipediaSummary(wikiTitle) {
  if (!wikiTitle) return null;
  const slug = encodeURIComponent(wikiTitle.replace(/ /g, '_'));
  // Try Uzbek Wikipedia first, fallback to English Wikipedia
  for (const lang of ['uz', 'en']) {
    try {
      const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${slug}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.extract) {
          return {
            lang,
            title: data.title,
            extract: data.extract,
            url: data.content_urls?.desktop?.page || getWikipediaUrl(wikiTitle, lang),
            thumbnail: data.thumbnail?.source || null,
          };
        }
      }
    } catch {
      // continue to fallback
    }
  }
  return {
    lang: 'en',
    title: wikiTitle,
    extract: null,
    url: getWikipediaUrl(wikiTitle, 'en'),
    thumbnail: null,
  };
}
