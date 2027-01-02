# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- When the helper of the needle does not answer, its age is a dash instead of the hours of the machine. A helper never set can still be, with **Needle changed**

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: the machine of the header sews, and stops when its needle is worn.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Sewing Studio card (`custom:sewing-card`)** with three layouts: patterns (`patterns`), fabric and thread (`stock`), machine and needle (`machine`).
- **Sewing Studio Mini card (`custom:sewing-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **Ready or missing** at a glance, pattern by pattern.
- **Needle changed in one tap**: the counter of the machine is noted in a number helper, and the needle starts again from zero.
- **Visual editor** for both cards, light and dark themes, 22 languages.
- **A header that follows the machine**: the needle turns amber once worn, and red when it has to be changed.
