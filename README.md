# ha-sewing-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-sewing-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-sewing-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-sewing-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-sewing-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-sewing-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-sewing-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-sewing-card)](https://github.com/juju35/ha-sewing-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-sewing-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/images/icon.svg" alt="Sewing Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-sewing-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Lovelace card to match sewing patterns with your fabric and thread stash and track machine needle hours.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sewing-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Sewing Studio | `custom:sewing-card` | The illustrated header, then one of three layouts: `patterns`, `stock`, `machine` |
| Sewing Studio Mini | `custom:sewing-mini-card` | The header alone; a button unfolds the full card |

## Features

- **Ready or missing** at a glance, pattern by pattern
- **Needle changed in one tap**: the counter of the machine is noted in a number helper, and the needle starts again from zero
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- **A header that follows the machine**: the needle turns amber once worn, and red when it has to be changed
- No external dependency: the scenes and the icons are drawn in SVG

### Sewing Studio

- **Patterns (`patterns`)**: What can be sewn now: each pattern against the fabric and the thread in stock.
- **Fabric and thread (`stock`)**: Lengths of fabric, spools and colours.
- **Machine and needle (`machine`)**: Hours on the needle against the hours it is good for.

### Sewing Studio Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| Any `sensor`, `input_number` or `counter` in hours, such as [History stats](https://www.home-assistant.io/integrations/history_stats/) on the plug of the machine | Running hours of the machine |
| [Number helper](https://www.home-assistant.io/integrations/input_number/) (`input_number`) or `number` | The hours of the machine when the needle was last changed; written by the **Needle changed** button |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: patterns, fabrics and threads are written in the options. The **Needle changed** button needs both `needle_entity` and the hours of the machine.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sewing-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-sewing-card` — Category: **Dashboard** (Lovelace)
3. Open **Sewing Studio Card** and click **Install**
4. Restart Home Assistant

### Manual

1. Download `sewing-card.js` (and `sewing-card.i18n.*.js` for non-English languages) from the [latest release](https://github.com/juju35/ha-sewing-card/releases).
2. Copy the files into `/config/www/community/ha-sewing-card/`.
3. Add `/local/community/ha-sewing-card/sewing-card.js` as a **JavaScript Module** resource in **Settings → Dashboards → Resources**.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:sewing-card
```

### Full example

```yaml
type: custom:sewing-card
layout: patterns
machine_hours: 4.5
needle_hours: 8
fabrics:
  - name: Denim
    meters: 3.5
  - name: Poplin
    meters: 1
threads:
  - name: Ochre
    color: "#d97706"
    spools: 3
  - name: Slate
    color: "#475569"
    spools: 1
patterns:
  - name: Work Jacket
    fabric: Denim
    meters: 2.4
    thread: Ochre
  - name: Wrap Apron
    fabric: Poplin
    meters: 1.8
    thread: Slate
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Sewing Studio` | Title of the card |
| `layout` | both | `patterns` | `patterns`, `stock` or `machine` |
| `hours_entity` | both | — | Running hours of the machine |
| `needle_entity` | both | — | The number helper that keeps the hours at the last needle change (maximum above the hours of the machine) |
| `needle_hours` | both | `8` | Hours a needle is good for |
| `machine_hours` | both | — | **YAML only.** The hours, written by hand when there is no `hours_entity` |
| `machine_name` | both | `Sewing Machine` | **YAML only.** Name of the machine |
| `needle_type` | both | — | **YAML only.** Needle in place, such as `Universal 80/12` |
| `fabrics` | both | — | **YAML only.** The fabrics (see below) |
| `threads` | both | — | **YAML only.** The threads (see below) |
| `patterns` | both | — | **YAML only.** The patterns (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The machine of the header sews, and stops when its needle is worn. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a fabric (`fabrics`)

| Key | Default | Description |
|---|---|---|
| `name` | — | Name |
| `meters` | — | Length in stock |

### Keys of a thread (`threads`)

| Key | Default | Description |
|---|---|---|
| `name` | — | Name |
| `color` | pink | Colour of the swatch, as a hex code |
| `spools` | `1` | Spools in stock |

### Keys of a pattern (`patterns`)

| Key | Default | Description |
|---|---|---|
| `name` | — | Name |
| `fabric` | — | Name of the fabric it needs |
| `meters` | `1.5` | Length it needs |
| `thread` | — | Name or colour of the thread it needs |

## Screenshots

### Animations

The machine sews while its needle is good:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/sewing.gif" alt="the machine sews while its needle is good, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/sewing-dark.gif" alt="the machine sews while its needle is good, dark" width="380"> |

### Sewing Studio

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/patterns.png" alt="Sewing Studio, patterns, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/patterns-dark.png" alt="Sewing Studio, patterns, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/stock.png" alt="Sewing Studio, fabric and thread, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/stock-dark.png" alt="Sewing Studio, fabric and thread, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/machine.png" alt="Sewing Studio, machine and needle, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/machine-dark.png" alt="Sewing Studio, machine and needle, dark" width="380"> |

### Sewing Studio Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/mini.png" alt="Sewing Studio Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/screenshots/mini-dark.png" alt="Sewing Studio Mini, dark" width="380"> |

## How it works

A pattern is ready when its fabric is long enough and its thread has a spool left. The hours of the needle are the hours of the machine minus those noted at the last change: amber from 75 % of `needle_hours`, red once they are reached.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-sewing-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The card follows Home Assistant's language across 22 languages:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Serbian (Cyrillic) | `sr` |
| Serbian (Latin) | `sr-Latn` |
| Romanian | `ro` |
| Danish | `da` |
| Swedish | `sv` |
| Bulgarian | `bg` |
| Russian | `ru` |
| Ukrainian | `uk` |
| Hungarian | `hu` |
| Slovak | `sk` |
| Czech | `cs` |
| Slovenian | `sl` |
| Latvian | `lv` |
| Greek | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-sewing-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
