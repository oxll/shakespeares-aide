import { leaveMainMenu } from "../core/main.js";
import { Level1 } from "../levels/Level1.js";
import { Level3 } from "../levels/Level3.js";
import { Level2 } from "../levels/Level2.js";
import { LevelSelect } from "../levels/LevelSelect.js";
import { disableButtons } from "../utils/utils.js";

export class LevelManager {
  constructor(engine, render) {
    this.engine = engine;
    this.render = render;
    this.levels = [Level1, Level2, Level3, LevelSelect];
    this.levelLockStatus = new Array(this.levels.length).fill(true);
    this.levelLockStatus[0] = false;
    this.level = null;

    this.winScreenOpacity = 0;
  }

  levelWidth() {
    return this.level.width;
  }

  levelHeight() {
    return this.level.height;
  }

  setLevel(LevelClass) {
    this.level?.exit();
    this.level = new LevelClass(this.engine, this.render, this);

    this.level.setDimensions();
    this.level.resizeEnclosure();

    this.level.setBackgroundColor();
    this.level.applyBackgroundColor();

    this.level.setQuote();
    this.level.loadQuote();

    this.level.load();

    this.level.defineBlanks();

    this.level.enter();
  }

  resetLevel() {
    this.setLevel(this.level.constructor);
  }

  nextLevel() {
    const nextIndex = this.levels.indexOf(this.level.constructor) + 1;

    if (nextIndex < this.levels.length) {
      this.setLevel(this.levels[nextIndex]);
    }
  }

  toLevelSelect() {
    this.setLevel(LevelSelect);
  }
}
