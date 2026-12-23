# Apex Blocks website

Marketing, support and privacy pages for the Apex Blocks mobile game: https://apexblocks.mrrymer.com

Next.js, exported as plain HTML. No server, cookies, analytics or third-party requests.

| Page | Used by |
| --- | --- |
| `/` | App Store marketing URL |
| `/support/` | App Store support URL, and Help & support in the game |
| `/privacy/` | App Store privacy URL, and Privacy policy in the game |
| `/app-ads.txt` | AdMob seller verification |

**Don't rename these paths.** The game links to them.

## Run it

```
npm install
npm run dev
```

## Deploy (Netlify)

1. Add new project > Import from GitHub > this repo. `netlify.toml` fills in the build settings.
2. Before the first deploy, add an environment variable: `SUPPORT_EMAIL`. The build stops without it.
3. Domain management > add `apexblocks.mrrymer.com`.

Every push to `main` deploys.

## Launch day

In `lib/site.ts`, set `appStoreId` and `appStoreUrl`, then push. The start lights go out and the download button appears.

## Rules

- Never call the game "Apex" on its own, and keep BLOCKS larger than APEX in the logo.
- No real motorsport brands, series, teams, drivers or circuits.
- If the privacy policy wording changes, update its effective date.

Fonts: Barlow Condensed and Inter, SIL Open Font License 1.1, bundled from Fontsource.
Game name, artwork and screenshots © 2026 Helvin Rymer. All rights reserved.
