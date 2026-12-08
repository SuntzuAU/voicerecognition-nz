# voicerecognition-nz

Site for https://voicerecognition.co.nz (Voice Recognition New Zealand, operated by Voice Recognition Australia).

Astro, static output. Four pages: home, Speech Recognition Cloud, Dragon Medical One, Dragon Professional. Buy buttons link to the matching pages on https://www.voicerecognition.com.au.

## Cloudflare Pages settings

- Build command: `npm run build`
- Output directory: `dist`
- Custom domains: `voicerecognition.co.nz` and `www.voicerecognition.co.nz`

## Where things live

- `src/data/site.js`: every store link and NZD price. Prices were read from the store's New Zealand market on 8 December 2026 and move with the exchange rate.
- `src/layouts/Base.astro`: header, footer, contact band and all shared styles.
- `src/pages/index.astro`: homepage, including the live dictation demo (same widget as speechrecognition.cloud; element ids must not change).

## Open items

- Logo: text wordmark until the new logo is supplied.
- Live demo: confirm the transcription service accepts requests from voicerecognition.co.nz.
- Contact: email only. Add a phone number New Zealand callers can use, and an ActiveCampaign form if wanted.
- Analytics: no Google Analytics tag yet.
