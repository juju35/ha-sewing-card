# CLAUDE.md

Guide for working on `ha-sewing-card`, aligned with `juju35/homeassistant-projects` (`docs/NEW-PROJECT.md`).

## Commits & Git

- Conventional Commits in English, imperative, lower case, max 72 chars (`commitlint.config.cjs`).
- Author identity: `juju35 <julienstephan29@gmail.com>`. Never force-push.

## Local Checks

```bash
npm run check
npm test
npx jscpd .
```

## Architecture

- ES modules in `src/sewing/`, assembled by `scripts/bundle.mjs`, split by language via `scripts/i18n-split.mjs`, and minified by `scripts/minify.mjs`.
- `dist/` is never committed.
- Use **Marketplace** wording in user-facing docs, never HACS.
