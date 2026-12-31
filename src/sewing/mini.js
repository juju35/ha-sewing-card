import { SewingCard } from "./card.js";

export class SewingMiniCard extends SewingCard {
  mini = true;

  static getConfigElement() {
    const editor = SewingCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
