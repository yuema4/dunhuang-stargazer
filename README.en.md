<p align="center"><img src="https://raw.githubusercontent.com/yuema4/dunhuang-stargazer/main/docs/images/logo.png" width="180" alt="Dunhuang Stargazer logo with stars, a flowing ribbon and dunes"></p>

# Dunhuang Stargazer · 敦煌寻星记

**Discover the twenty-eight Chinese lunar mansions through stargazing exercises and the Dunhuang star atlas.**

[Play online](https://dunhuang-stargazer-lingxia.yuema418.chatgpt.site) · [简体中文](README.md) · **English**

A Chinese-language educational browser game connecting traditional Chinese astronomy with an ancient star atlas. Follow clues to identify stars, recognize familiar patterns from changing viewpoints, and collect discoveries in a stargazing journal.

> The documentation is bilingual. The game interface is currently in Chinese.

## What you can explore

| Chapter | Lunar mansions, in traditional order |
| --- | --- |
| Azure Dragon of the East | 角、亢、氐、房、心、尾、箕 |
| Black Tortoise of the North | 斗、牛、女、虚、危、室、壁 |
| White Tiger of the West | 奎、娄、胃、昴、毕、觜、参 |
| Vermilion Bird of the South | 井、鬼、柳、星、张、翼、轸 |

- **Thirty lessons:** all twenty-eight mansions, plus an introduction to finding north with the Big Dipper and an atlas exploration lesson.
- **Guided practice:** star identification, progressive hints, two review rounds with changed viewpoints, and a knowledge question.
- **Stargazing journal:** collected discoveries, completion counts, and independent recognition results.
- **Automatic saving:** completed lessons are stored in the current browser. There is no cross-device sync or mid-lesson resume; clearing browser data removes the records.
- **Mouse, touch, and keyboard:** select stars, drag the sky, or use Tab and Enter to choose a target.

## Project imagery

The image above is an AI-generated brand illustration, not an astronomical diagram. The image below is the historical polar-region atlas image used in the game’s atlas lesson; **it is not a gameplay screenshot**.

<p align="center"><img src="https://raw.githubusercontent.com/yuema4/dunhuang-stargazer/main/docs/images/game-preview.png" width="900" alt="Dunhuang Stargazer gameplay preview"></p>

<p align="center"><img src="https://raw.githubusercontent.com/yuema4/dunhuang-stargazer/main/public/dunhuang-polar.jpg" width="640" alt="Historical polar-region image from the Dunhuang star atlas used in the game"></p>

Source: [NASA APOD · The Dunhuang Star Atlas, June 19, 2009](https://apod.nasa.gov/apod/ap090619.html). Image credit: J.-M. Bonnet-Bidaud, F. Praderie, S. Whitfield. Manuscript: British Library, Or.8210/S.3326.

## Run locally

Requirements: **Node.js ≥ 22.13** and **pnpm**.

```sh
git clone https://github.com/yuema4/dunhuang-stargazer.git
cd dunhuang-stargazer
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed in your terminal. To run the checks and build:

```sh
node tests/game-flow.cjs
pnpm exec tsc --noEmit
pnpm build
```

Built with React, TypeScript, vinext, and Tailwind CSS. The live game is hosted on Sites; GitHub stores the source code. Automatic GitHub Pages deployment is not configured. Installing dependencies for the first time requires internet access.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Game interface and interactions |
| `app/globals.css` | Night-sky theme and responsive layout |
| `lib/lessons.ts` | Lessons, four-symbol grouping, and learning content |
| `lib/progress.ts` | Progress persistence, recovery, and legacy compatibility |
| `public/data/mansions.json` | Teaching star-map data for the twenty-three added mansions |
| `public/data/ATTRIBUTION.txt` | Catalog sources, modifications, and licensing |
| `scripts/build-mansions.py` | Rebuild teaching data from external catalogs; not needed for normal use |
| `tests/game-flow.cjs` | Thirty-lesson flow and progress tests |
| `docs/images/logo.png` | Project brand illustration |
| `docs/images/game-preview.png` | Online gameplay preview |

## Educational scope and licensing

This is an introductory learning game, not a real-time sky chart or a precise registration of historical atlas coordinates. Each lesson uses an independent scale; background stars are decorative. The Wings lesson includes fifteen principal stars verified in the selected source, rather than all twenty-two traditionally described stars. Game results do not certify outdoor observing proficiency.

The added diagrams reference HYG v4.0 and Stellarium’s Chinese sky culture. Attribution and **CC BY-SA 4.0** terms for the derived catalog and lines are documented in [the data notice](public/data/ATTRIBUTION.txt). The historical image remains subject to its source’s rights information. Third-party asset licenses do not license the whole project; no open-source license has yet been assigned to the original application code.
