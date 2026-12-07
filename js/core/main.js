/*
 * TODO:
 *
 */
import { createEngine } from "./engine.js";
import { LevelManager } from "../level/LevelManager.js";
import { Level1 } from "../levels/Level1.js";
import { Level2 } from "../levels/Level2.js";
import { LevelSelect } from "../levels/LevelSelect.js";

const { engine, render, runner } = createEngine();

const backdrop = document.getElementById("backdrop");

const manager = new LevelManager(engine, render);

export let isOnMainMenu = true;

export function leaveMainMenu() {
  isOnMainMenu = false;
}

document.querySelector("#win-screen .select-level").style.display = "none";

let dx = 0,
  dy = 0,
  k = 1;

export const mouse = { x: 0, y: 0 };

Matter.Runner.run(runner, engine);
Matter.Render.run(render);

manager.setLevel(Level1);
resize();

Matter.Events.on(engine, "collisionStart", (e) => {
  e.pairs.forEach((pair) => {
    if (!manager.level) return;

    const itemA = manager.level.itemFromPart(pair.bodyA);
    const itemB = manager.level.itemFromPart(pair.bodyB);

    if (!itemA || !itemB) return;

    itemA.collisions.add(itemB);
    itemB.collisions.add(itemA);
  });
});

Matter.Events.on(engine, "collisionActive", (e) => {
  e.pairs.forEach((pair) => {
    if (!manager.level) return;

    const itemA = manager.level.itemFromPart(pair.bodyA);
    const itemB = manager.level.itemFromPart(pair.bodyB);

    if (!itemA || !itemB) return;

    itemA.collisions.add(itemB);
    itemB.collisions.add(itemA);
  });
});

Matter.Events.on(engine, "collisionEnd", (e) => {
  e.pairs.forEach((pair) => {
    if (!manager.level) return;

    const itemA = manager.level.itemFromPart(pair.bodyA);
    const itemB = manager.level.itemFromPart(pair.bodyB);

    if (!itemA || !itemB) return;

    itemA.collisions.add(itemB);
    itemB.collisions.add(itemA);
  });
});

Matter.Events.on(engine, "beforeUpdate", () => {
  if (!manager.level) return;

  manager.level.items.forEach((item) => {
    item.collisions.clear();
  });

  manager.level.beforeUpdate();
});

Matter.Events.on(engine, "afterUpdate", () => {
  manager.level?.afterUpdate();
});

Matter.Events.on(render, "beforeRender", () => {
  if (!manager.level) return;

  const ctx = backdrop.getContext("2d");

  ctx.clearRect(0, 0, backdrop.width, backdrop.height);

  ctx.save();

  ctx.translate(dx, dy);
  ctx.scale(k, k);

  manager.level.beforeRender(ctx);
  manager.level.renderUnderlays(ctx);

  ctx.restore();
});

Matter.Events.on(render, "afterRender", () => {
  if (!manager.level) return;

  const ctx = render.context;

  ctx.translate(dx, dy);
  ctx.scale(k, k);

  manager.level.renderOverlays(ctx);
  manager.level.afterRender(ctx);
  manager.level.fadeWinScreenOut(ctx);
  manager.level.fadeWinScreenIn(ctx);
});

window.addEventListener("mousedown", () => {
  manager.level?.mousedown();
});

window.addEventListener("mousemove", (event) => {
  mouse.screenX = event.clientX;
  mouse.screenY = event.clientY;

  const bounds = render.bounds;
  const scaleX = (bounds.max.x - bounds.min.x) / render.options.width;
  const scaleY = (bounds.max.y - bounds.min.y) / render.options.height;

  mouse.x = bounds.min.x + mouse.screenX * scaleX;
  mouse.y = bounds.min.y + mouse.screenY * scaleY;
});

window.addEventListener("mouseup", () => {
  manager.level?.mouseup();
});

document
  .getElementById("reset-level")
  .addEventListener("click", () => manager.resetLevel());

document.getElementById("next-level").addEventListener("click", () => {
  if (isOnMainMenu) {
    leaveMainMenu();

    document.getElementById("next-level").textContent = "Next Level";

    document.querySelector("#win-screen .select-level").style.display = "block";
    document.getElementById("info-div").style.display = "block";
    manager.setLevel(Level1);
  } else {
    manager.nextLevel();
  }
});

document.querySelectorAll(".info").forEach((button) => {
  button.addEventListener("click", () => {
    let display = document.getElementById("info-div").style.display;

    document.getElementById("info-div").style.display =
      display === "none" ? "block" : "none";
  });
});

document.querySelectorAll(".select-level").forEach((button) => {
  button.addEventListener("click", () => {
    manager.toLevelSelect();
  });
});

const buttonGrid = document.querySelectorAll("#level-grid button").entries();

for (const [index, button] of buttonGrid) {
  button.addEventListener("click", () => {
    document.getElementById("level-select-p").style.display = "none";
    document.getElementById("level-select").style.display = "none";

    document.querySelector("#navbar .select-level").style.display = "flex";
    document.getElementById("reset-level").style.display = "flex";

    manager.setLevel(manager.levels[index]);
  });
}

window.addEventListener("resize", resize);

function resize() {
  const quoteContainer = document.getElementById("quote-container");

  render.canvas.width = backdrop.width = window.innerWidth;
  render.canvas.height = backdrop.height = window.innerHeight;
  render.options.width = window.innerWidth;
  render.options.height = window.innerHeight;

  const levelRatio = manager.levelWidth() / manager.levelHeight();
  const windowRatio = window.innerWidth / window.innerHeight;

  if (windowRatio < levelRatio) {
    const scaledWindowHeight = manager.levelWidth() / windowRatio;
    render.bounds.min.x = 0;
    render.bounds.max.x = manager.levelWidth();
    render.bounds.min.y = manager.levelHeight() - scaledWindowHeight;
    render.bounds.max.y = manager.levelHeight();

    const scaledLevelHeight = window.innerWidth / levelRatio;
    dx = 0;
    dy = window.innerHeight - scaledLevelHeight;
    k = window.innerWidth / manager.levelWidth();

    quoteContainer.style.width = "100vw";
  } else {
    const scaledWindowWidth = manager.levelHeight() * windowRatio;
    render.bounds.min.x = manager.levelWidth() / 2 - scaledWindowWidth / 2;
    render.bounds.max.x = manager.levelWidth() / 2 + scaledWindowWidth / 2;
    render.bounds.min.y = 0;
    render.bounds.max.y = manager.levelHeight();

    const scaledLevelWidth = window.innerHeight * levelRatio;
    dx = window.innerWidth / 2 - scaledLevelWidth / 2;
    dy = 0;
    k = window.innerHeight / manager.levelHeight();

    const percentWindowWidth = (scaledLevelWidth / window.innerWidth) * 100;
    quoteContainer.style.width = `${percentWindowWidth}vw`;
  }

  manager.level.resizeEnclosure();
  manager.level.resizeLetterItems();
}
