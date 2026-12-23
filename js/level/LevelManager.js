import { leaveMainMenu } from "../core/main.js";
import { Level1 } from "../levels/Level1.js";
import { Level3 } from "../levels/Level3.js";
import { Level2 } from "../levels/Level2.js";
import { LevelSelect } from "../levels/LevelSelect.js";
import { disableButtons } from "../utils/utils.js";
import { Level4 } from "../levels/Level4.js";
import { Level5 } from "../levels/Level5.js";
import { Level6 } from "../levels/Level6.js";
import { Level7 } from "../levels/Level7.js";
import { Level8 } from "../levels/Level8.js";
import { Level9 } from "../levels/Level9.js";
import { Level10 } from "../levels/Level10.js";
import { Level11 } from "../levels/Level11.js";
import { Level12 } from "../levels/Level12.js";

export class LevelManager {
  constructor(engine, render) {
    this.engine = engine;
    this.render = render;
    this.levels = [
      Level1,
      Level2,
      Level3,
      Level4,
      Level5,
      Level6,
      Level7,
      Level8,
      Level9,
      Level10,
      Level11,
      Level12,
      LevelSelect,
    ];

    const levelGrid = document.getElementById("level-grid");

    for (let i = 0; i < this.levels.length - 1; i++) {
      const button = document.createElement("button");
      button.textContent = i + 1;
      levelGrid.append(button);
    }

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
