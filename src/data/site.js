// Single source of truth for links and NZD prices.
// NZD prices are the Voice Recognition Australia store's New Zealand market prices
// as read on 8 December 2026. They move with the exchange rate: re-check before relying on them.
export const VRA = 'https://www.voicerecognition.com.au';
export const pricesAsAt = '8 December 2026';
export const email = 'russell@voicerecognition.com.au';

export const links = {
  srcFree: `${VRA}/products/speech-recognition-cloud-free-edition`,
  srcAll: `${VRA}/collections/speech-to-text-software`,
  srcPersonal: `${VRA}/products/speech-recognition-cloud-personal-edition-1-year-subscription`,
  srcProfessional: `${VRA}/products/speech-recognition-cloud-professional`,
  srcMedical: `${VRA}/products/speech-recognition-cloud-medical`,
  dmo: `${VRA}/products/dragon-medical-one`,
  dragonPro: `${VRA}/collections/dragon-professional`,
  dp16Download: `${VRA}/products/dragon-professional-16-download`,
  dp16Subscription: `${VRA}/products/dragon-professional-16-annual-subscription`,
  dp16Upgrade: `${VRA}/products/dragon-professional-16-upgrade`,
  dp16Student: `${VRA}/products/dragon-professional-16-educational-student`,
};

export const srcEditions = [
  { name: 'Free', price: 'NZ$0', note: 'Free plan, no credit card', url: links.srcFree, cta: 'Download free' },
  { name: 'Personal', price: 'NZ$188', note: 'per year', url: links.srcPersonal, cta: 'See Personal' },
  { name: 'Professional', price: 'NZ$354', note: 'per year', url: links.srcProfessional, cta: 'See Professional', featured: true },
  { name: 'Medical Ultra', price: 'NZ$779', note: 'per year, medical vocabulary included', url: links.srcMedical, cta: 'See Medical Ultra' },
];

export const dp16Options = [
  { name: 'Full licence (download)', price: 'NZ$1,174', url: links.dp16Download },
  { name: 'Annual subscription', price: 'NZ$939', url: links.dp16Subscription },
  { name: 'Upgrade', price: 'from NZ$585', url: links.dp16Upgrade },
  { name: 'Educational / student', price: 'NZ$644', url: links.dp16Student },
];

export const dmoFrom = 'NZ$1,760';
