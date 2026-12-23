import { Item } from "../item/Item.js";
import { LetterItem } from "../letter/LetterItem.js";
import { mouse, isOnMainMenu } from "../core/main.js";
import {
  disableButtons,
  enableButtons,
  map,
  randomWinMessage,
} from "../utils/utils.js";

export class Level {
  constructor(engine, render, manager) {
    this.engine = engine;
    this.render = render;
    this.manager = manager;

    this.composite = Matter.Composite.create();
    this.width = 400;
    this.height = 400;
    this.enclosure = new Item(this).addProperty("isStatic", true);
    this.backgroundColor = "#222";

    this.quote = "";
    this.citation = "";

    this.items = [];
    this.blanks = [];
    this.selectedItem = null;

    this.winScreenOpacity = 1;
    this.winScreenIsRendered = false;
  }

  setDimensions() {}

  absRect() {
    let x, y, width, height;

    const levelRatio = this.width / this.height;
    const windowRatio = window.innerWidth / window.innerHeight;

    if (windowRatio < levelRatio) {
      width = this.width;
      height = this.width / windowRatio;
      x = 0;
      y = this.height - height;
    } else {
      width = this.height * windowRatio;
      height = this.height;
      x = this.width / 2 - width / 2;
      y = 0;
    }

    return { x, y, width, height };
  }

  convertToLevel(rect) {
    const levelRatio = this.width / this.height;
    const windowRatio = window.innerWidth / window.innerHeight;

    if (windowRatio < levelRatio) {
      const convertedHeight = this.width / windowRatio;

      const x = map(rect.left, 0, window.innerWidth, 0, this.width);

      const y = map(
        rect.top,
        0,
        window.innerHeight,
        this.height - convertedHeight,
        this.height,
      );

      const w = map(
        rect.right - rect.left,
        0,
        window.innerWidth,
        0,
        this.width,
      );

      const h = map(
        rect.bottom - rect.top,
        0,
        window.innerWidth,
        0,
        this.width,
      );

      return { x, y, w, h };
    } else {
      const convertedWidth = this.height * windowRatio;

      const x = map(
        rect.left,
        0,
        window.innerWidth,
        this.width / 2 - convertedWidth / 2,
        this.width / 2 + convertedWidth / 2,
      );

      const y = map(rect.top, 0, window.innerHeight, 0, this.height);

      const w = map(
        rect.right - rect.left,
        0,
        window.innerHeight,
        0,
        this.height,
      );

      const h = map(
        rect.bottom - rect.top,
        0,
        window.innerHeight,
        0,
        this.height,
      );

      return { x, y, w, h };
    }
  }

  setBackgroundColor() {}

  applyBackgroundColor() {
    document.body.style.backgroundColor = this.backgroundColor;
  }

  setQuote() {}

  formatText(text) {
    text = text.replace(/\[(.*?)\]/g, '<span class="blank">$1</span>');
    text = text.replace(/\*(.*?)\*/g, "<i>$1</i>");

    return text;
  }

  loadQuote() {
    const quote = document.getElementById("quote");
    const citation = document.getElementById("citation");

    quote.innerHTML = this.formatText(this.quote);
    citation.innerHTML = this.formatText(this.citation);
  }

  bodies() {
    return Matter.Composite.allBodies(this.engine.world);
  }

  itemFromPart(part) {
    return this.items.find((item) => item.body === part.parent);
  }

  defineBlanks() {}

  load() {}

  enter() {
    Matter.Composite.add(this.engine.world, this.composite);
  }

  add(body) {
    Matter.Composite.add(this.composite, body);
  }

  remove(body) {
    Matter.Composite.remove(this.composite, body);
  }

  clear() {
    Matter.Composite.clear(this.engine.world, true, false);
  }

  exit() {
    Matter.Composite.remove(this.engine.world, this.composite);
  }

  beforeUpdate() {
    if (!this.selectedItem) return;

    const dx = mouse.x - this.selectedItem.anchor().x;
    const dy = mouse.y - this.selectedItem.anchor().y;

    Matter.Body.setVelocity(this.selectedItem.body, { x: dx, y: dy });
  }

  afterUpdate() {
    if (!this.selectedItem) return;

    if (this.selectedItem.collisions.has(this.enclosure)) {
      Matter.Body.set(this.selectedItem.body, "restitution", 0);
    } else {
      Matter.Body.set(
        this.selectedItem.body,
        "restitution",
        this.selectedItem.defaultRestitution,
      );
    }

    if (!this.selectedItem.collisions.size) return;

    if (this.selectedItem.isMouseOver()) {
      this.selectedItem.anchorTo(mouse.x, mouse.y);
    } else {
      const delta = Matter.Vector.sub(mouse, this.selectedItem.anchor());
      const MAX_DIST = 15;

      if (Matter.Vector.magnitudeSquared(delta) > MAX_DIST * MAX_DIST) {
        this.unselectItem();
      }
    }
  }

  renderUnderlays(ctx) {
    if (this.winScreenIsRendered) return;

    this.items.forEach((item) => {
      item.renderUnderlays(ctx);
    });
  }

  beforeRender(ctx) {}

  renderOverlays(ctx) {
    if (this.winScreenIsRendered) return;

    this.items.forEach((item) => {
      item.renderOverlays(ctx);
    });
  }

  afterRender(ctx) {}

  fadeWinScreenOut(ctx) {
    if (this.hasWon()) return;

    if (this.winScreenOpacity == 1) {
      disableButtons();

      document.getElementById("navbar").style.display = "flex";
      document.getElementById("quote-container").style.display = "block";

      for (const canvas of document.querySelectorAll("canvas")) {
        canvas.style.display = "inline";
      }
    }

    if (this.winScreenOpacity > 0) {
      ctx.fillStyle = `rgb(255, 255, 255, ${this.winScreenOpacity})`;

      ctx.fillRect(
        this.absRect().x,
        this.absRect().y,
        this.absRect().width,
        this.absRect().height,
      );

      document.getElementById("win-screen").style.opacity =
        this.winScreenOpacity;

      this.winScreenOpacity -= 0.02;
    } else {
      this.winScreenOpacity = 0;

      document.getElementById("win-screen").style.display = "none";

      enableButtons();
    }
  }

  fadeWinScreenIn(ctx) {
    if (!this.hasWon()) return;

    if (this.winScreenOpacity == 0) {
      const nextIndex = this.manager.levels.indexOf(this.constructor) + 1;

      if (nextIndex < this.manager.levels.length) {
        this.manager.levelLockStatus[nextIndex] = false;
      }

      document.querySelectorAll("#navbar button").forEach((button) => {
        button.disabled = true;
      });
    }

    if (this.winScreenOpacity < 2) {
      this.winScreenOpacity += 0.015;
    }

    if (this.winScreenOpacity < 1) {
      ctx.fillStyle = `rgb(255, 255, 255, ${this.winScreenOpacity})`;

      ctx.fillRect(
        this.absRect().x,
        this.absRect().y,
        this.absRect().width,
        this.absRect().height,
      );
    } else if (!this.winScreenIsRendered) {
      this.clear();

      ctx.fillStyle = "#fff";

      ctx.fillRect(
        this.absRect().x,
        this.absRect().y,
        this.absRect().width,
        this.absRect().height,
      );

      this.backgroundColor = "#fff";
      this.applyBackgroundColor();

      document.getElementById("navbar").style.display = "none";
      document.getElementById("quote-container").style.display = "none";

      for (const canvas of document.querySelectorAll("canvas")) {
        canvas.style.display = "none";
      }

      document.getElementById("win-screen").style.display = "block";

      if (!isOnMainMenu) {
        if (this.manager.levelLockStatus.at(-1)) {
          document.getElementById("win-msg").textContent = randomWinMessage();
        } else {
          document.getElementById("win-msg").textContent =
            "You beat all the levels!";
        }
      }

      if (!this.manager.levelLockStatus.at(-1)) {
        document.querySelectorAll("#navbar button").forEach((button) => {
          button.disabled = false;
        });
      }

      this.winScreenIsRendered = true;
    } else {
      document.getElementById("win-screen").style.opacity =
        this.winScreenOpacity - 1;
    }
  }

  mousedown() {
    this.selectedItem = this.items.find((item) => {
      return item.isMouseOver();
    });

    this.selectedItem?.anchorTo(mouse.x, mouse.y);
  }

  mouseup() {
    this.updateBlanks();
    this.unselectItem();
  }

  unselectItem() {
    if (!this.selectedItem) return;

    Matter.Body.set(
      this.selectedItem.body,
      "restitution",
      this.selectedItem.defaultRestitution,
    );

    this.selectedItem.unanchor();
    this.selectedItem = null;
  }

  updateBlanks() {
    for (const [index, blank] of document
      .querySelectorAll(".blank")
      .entries()) {
      if (!this.selectedItem) continue;
      if (this.selectedItem !== this.blanks[index].answer) continue;

      const rectBounds = this.convertToLevel(blank.getBoundingClientRect());

      const rectangle = Matter.Bodies.rectangle(
        rectBounds.x + rectBounds.w / 2,
        rectBounds.y + rectBounds.h / 2,
        rectBounds.w,
        rectBounds.h,
      );

      if (!Matter.Collision.collides(this.selectedItem.body, rectangle))
        continue;

      this.remove(this.selectedItem.body);
      this.items = this.items.filter((item) => item !== this.selectedItem);

      this.blanks[index].resolve(blank);
      this.blanks.splice(index, 1);
      return;
    }
  }

  resizeEnclosure() {
    const windowRatio = window.innerWidth / window.innerHeight;
    const levelW = this.width;
    const levelH = this.height;
    const w = levelH * windowRatio;
    const h = levelW / windowRatio;
    const t = Math.max(levelW, levelH);

    this.enclosure.clearParts();

    if (windowRatio < levelW / levelH) {
      this.enclosure
        .addPart("rect", "", -t / 2, levelH - h / 2, t, h)
        .addPart("rect", "", levelW + t / 2, levelH - h / 2, t, h)
        .addPart("rect", "", levelW / 2, levelH - h - t / 2, levelW, t)
        .addPart("rect", "", levelW / 2, levelH + t / 2, levelW, t);
    } else {
      this.enclosure
        .addPart("rect", "", levelW / 2 - w / 2 - t / 2, levelH / 2, t, levelH)
        .addPart("rect", "", levelW / 2 + w / 2 + t / 2, levelH / 2, t, levelH)
        .addPart("rect", "", levelW / 2, -t / 2, w, t)
        .addPart("rect", "", levelW / 2, levelH + t / 2, w, t);
    }

    this.enclosure.build();
  }

  resizeLetterItems() {
    for (const item of this.items) {
      if (item instanceof LetterItem) item.resize();
    }
  }

  hasWon() {
    return isOnMainMenu || !document.querySelector(".blank");
  }
}
