import { Level } from "../level/Level.js";
import { Item } from "../item/Item.js";
import { randint, contrastColor } from "../utils/utils.js";

export class LevelSelect extends Level {
  setDimensions() {
    this.width = 0;
    this.height = 0;
  }

  setBackgroundColor() {
    this.backgroundColor = "#ffa";
  }

  fadeWinScreenIn() {}

  load() {
    document.getElementById("navbar").style.display = "flex";
        document.getElementById("reset-level").style.display = "none";
  }
}
