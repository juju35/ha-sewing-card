<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-sewing-card/main/images/icon.svg" alt="Sewing Studio Card" width="128" height="128">
</p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-sewing-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<h1 align="center">Sewing Studio Card</h1>

<p align="center">
  Lovelace card for a sewing studio in Home Assistant: fabric and thread stock, patterns, machine hours and needle changes.
</p>

<p align="center">
  <a href="https://github.com/juju35/ha-sewing-card/releases"><img src="https://img.shields.io/github/v/release/juju35/ha-sewing-card?style=flat-square" alt="Release"></a>
  <a href="https://github.com/juju35/ha-sewing-card/blob/main/LICENSE"><img src="https://img.shields.io/github/license/juju35/ha-sewing-card?style=flat-square" alt="License"></a>
  <a href="https://github.com/juju35/ha-sewing-card/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/juju35/ha-sewing-card/validate.yml?branch=main&label=validate&style=flat-square" alt="Validate"></a>
  <a href="https://github.com/juju35/ha-sewing-card/actions/workflows/hacs.yml"><img src="https://img.shields.io/github/actions/workflow/status/juju35/ha-sewing-card/hacs.yml?branch=main&label=Marketplace&style=flat-square" alt="Marketplace"></a>
  <a href="https://buymeacoffee.com/julienstep9"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=flat-square&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee"></a>
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sewing-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>
</p>

| Card | Type | What it shows |
|---|---|---|
| Sewing Studio | `custom:sewing-card` | Full studio card with 3 layouts (`patterns`, `stock`, `machine`), fabric/thread matching and needle-change tracking |
| Sewing Studio Mini | `custom:sewing-mini-card` | Compact 90 px illustrated header with status pill and detail button to open the full card |

## Features

### Patterns (`layout: patterns`)
- Match available fabric meters and thread spools against each pattern.

### Fabric & thread (`layout: stock`)
- 2-column stock overview with color swatches and remaining meters.

### Machine & needle (`layout: machine`)
- Track machine hours against the needle change threshold with a one-tap needle reset.

### Mini card (`custom:sewing-mini-card`)
- Compact 90 px illustrated banner stopping on the ground bar, with a top-right detail button (`mdi:arrow-expand` / `mdi:arrow-collapse`).

## Prerequisites

- Home Assistant `2024.8.0` or newer.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sewing-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>

Then click **Install** and restart Home Assistant.

Or manually:
1. Open **Settings → Marketplace** in Home Assistant.
2. Open the top-right menu → **Custom repositories**.
3. Add `https://github.com/juju35/ha-sewing-card` as **Dashboard** (`plugin`).
4. Search for **Sewing Studio Card**, click **Install** and restart Home Assistant.

### Manual

1. Download `sewing-card.js` (and `sewing-card.i18n.*.js` for non-English languages) from the [latest release](https://github.com/juju35/ha-sewing-card/releases).
2. Copy the files into `/config/www/community/ha-sewing-card/`.
3. Add `/local/community/ha-sewing-card/sewing-card.js` as a **JavaScript Module** resource in **Settings → Dashboards → Resources**.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both `custom:sewing-card` and `custom:sewing-mini-card` include a full visual editor. Lists (`fabrics`, `threads`, `patterns`) are configured in YAML only.

### YAML example

```yaml
type: custom:sewing-card
layout: patterns
needle_hours: 8
fabrics:
  - name: Linen
    meters: 3.0
threads:
  - name: Ecru
    color: "#eab308"
    spools: 2
patterns:
  - name: Summer Shirt
    fabric: Linen
    meters: 2.0
    thread: Ecru
```

### Options

| Option | Type | Default | Editor | Description |
|---|---|---|---|---|
| `title` | string | Auto | both | Custom header title |
| `layout` | string | `patterns` | both | Card layout: `patterns`, `stock` or `machine` |
| `illustration` | boolean | `true` | both | Show the 90 px illustrated header |
| `illustration_theme` | string | `auto` | both | `auto` (follows HA theme), `day` or `night` |
| `needle_hours` | number | `8` | both | Hours before needle change alert |
| `zoom` | boolean | `true` | mini | Show the detail button on `custom:sewing-mini-card` |
| `fabrics` | list | — | YAML only | Fabric stock entries |
| `threads` | list | — | YAML only | Thread spool entries |
| `patterns` | list | — | YAML only | Pattern definitions |

## Screenshots

| Light | Dark |
|---|---|
| <img src="screenshots/patterns.png" alt="Patterns layout (light)" width="380"> | <img src="screenshots/patterns-dark.png" alt="Patterns layout (dark)" width="380"> |
| <img src="screenshots/stock.png" alt="Stock layout (light)" width="380"> | <img src="screenshots/stock-dark.png" alt="Stock layout (dark)" width="380"> |
| <img src="screenshots/machine.png" alt="Machine layout (light)" width="380"> | <img src="screenshots/machine-dark.png" alt="Machine layout (dark)" width="380"> |
| <img src="screenshots/mini.png" alt="Mini card (light)" width="380"> | <img src="screenshots/mini-dark.png" alt="Mini card (dark)" width="380"> |

## How it works

The card cross-checks configured fabric meters and thread spools against each pattern and tracks sewing machine runtime against the needle-change threshold.

## Development

```bash
npm install
npm run check
npm test
```

### Releasing

1. Update the version in `package.json`, run `npm install` and add `## X.Y.Z - YYYY-MM-DD` to `CHANGELOG.md`.
2. Merge the bump PR into `main` and run **Release** manually.

## Translations

The card follows Home Assistant's language across 22 languages:

| Language | Code |
|---|---|
| French | `fr` |
| English | `en` |
| German | `de` |
| Spanish | `es` |
| Italian | `it` |
| Dutch | `nl` |
| Portuguese | `pt` |
| Polish | `pl` |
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

## License

[MIT](https://github.com/juju35/ha-sewing-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
