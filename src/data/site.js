// Single source of truth for links and NZD prices.
// NZD prices are the Voice Recognition Australia store's New Zealand market prices
// as read on 8 December 2026. They move with the exchange rate: re-check before relying on them.
export const VRA = 'https://www.voicerecognition.com.au';
export const pricesAsAt = '8 December 2026';

// Every store link carries ?country=NZ so the store opens in its New Zealand market (NZD prices).
export const links = {
  srcFree: `${VRA}/products/speech-recognition-cloud-free-edition?country=NZ`,
  // The store's plans page and audio-transcription page print fixed Australian-dollar prices, so NZ visitors are not sent there.
  srcAll: '/speech-recognition-cloud/#prices',
  srcDownload: `${VRA}/products/speech-recognition-cloud-free-edition?country=NZ`,
  srcMedicalTrial: `${VRA}/pages/medical-speech-to-text-software?country=NZ`,
  srcPersonal: `${VRA}/products/speech-recognition-cloud-personal-edition-1-year-subscription?country=NZ`,
  srcProfessional: `${VRA}/products/speech-recognition-cloud-professional?country=NZ`,
  srcMedical: `${VRA}/products/speech-recognition-cloud-medical?country=NZ`,
  dmo: `${VRA}/products/dragon-medical-one?country=NZ`,
  dragonPro: `${VRA}/collections/dragon-professional?country=NZ`,
  dp16Download: `${VRA}/products/dragon-professional-16-download?country=NZ`,
  dp16Subscription: `${VRA}/products/dragon-professional-16-annual-subscription?country=NZ`,
  dp16Upgrade: `${VRA}/products/dragon-professional-16-upgrade?country=NZ`,
  dp16Student: `${VRA}/products/dragon-professional-16-educational-student?country=NZ`,
};

export const srcEditions = [
  { name: 'Free', price: 'NZ$0', note: 'Free plan, no credit card', url: links.srcFree, cta: 'Download free' },
  { name: 'Personal', price: 'NZ$188', note: 'per year', url: links.srcPersonal, cta: 'See Personal' },
  { name: 'Professional', price: 'NZ$353', note: 'per year', url: links.srcProfessional, cta: 'See Professional', featured: true },
  { name: 'Medical Ultra', price: 'NZ$777', note: 'per year, medical vocabulary included', url: links.srcMedical, cta: 'See Medical Ultra' },
];

export const dp16Options = [
  { name: 'Full licence (download)', price: 'NZ$1,172', url: links.dp16Download },
  { name: 'Annual subscription', price: 'NZ$937', url: links.dp16Subscription },
  { name: 'Upgrade', price: 'from NZ$584', url: links.dp16Upgrade },
  { name: 'Educational / student', price: 'NZ$643', url: links.dp16Student },
];

export const dmoFrom = 'NZ$1,399';

// Photos: generated with the network image Worker and stored in the shared image bucket.
export const R2 = 'https://pub-c7a09e1ddb7c45e6a38fcdca1e4b6897.r2.dev';
export const photos = {
  hero: { src: `${R2}/voicerecognition-nz/2026/12/08/speech-recognition-new-zealand-doctor-dictating-phone-42327244.jpg`, alt: 'A doctor in a clinic corridor dictating a voice note into his phone' },
  dmo: { src: `${R2}/voicerecognition-nz/2026/12/08/dragon-medical-one-new-zealand-gp-dictating-notes-02851956.jpg`, alt: 'A general practitioner dictating clinical notes at her desk with a handheld microphone' },
  guideDmoPhone: { src: `${R2}/voicerecognition-nz/2026/12/08/dragon-medical-one-nz-guide-doctor-dictating-phone-between-r-74b9c14c.jpg`, alt: 'A doctor in a clinic corridor dictating into his phone, with a consulting room computer behind him' },
  guideDmoDesk: { src: `${R2}/voicerecognition-nz/2026/12/08/dragon-medical-one-nz-guide-specialist-dictating-letter-head-7339e35d.jpg`, alt: 'A specialist at her desk dictating a letter with a handheld microphone' },
  dragonPro: { src: `${R2}/voicerecognition-nz/2026/12/08/dragon-professional-16-new-zealand-lawyer-dictating-headset-f6abf0aa.jpg`, alt: 'A lawyer dictating at his desk with a headset microphone and a Windows laptop' },
};
// Logo: the Voice Recognition Australia wordmark, served from the store, cropped above its "AUSTRALIA" line.
export const logoSrc = `${VRA}/cdn/shop/files/vra-logo-cobalt-header.png?width=600`;

// Videos: the same files the Voice Recognition Australia homepage plays, served from the store's video CDN.
export const videos = {
  desk: 'https://cdn.shopify.com/videos/c/o/v/ea48a9fe597943f19fa245971602c459.mp4',
  phone: 'https://cdn.shopify.com/videos/c/o/v/990ecec908c64030bc4f14e1444407b4.mp4',
  russellLandscape: 'https://cdn.shopify.com/videos/c/o/v/e5cd685011d6455b9b1d49a5afdc18fd.mp4',
  russellVertical: 'https://cdn.shopify.com/videos/c/o/v/1c2af8a95ee54d3e9e57e3d652120d8a.mp4',
};
