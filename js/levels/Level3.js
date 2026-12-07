import { Level } from "../level/Level.js";
import { Item } from "../item/Item.js";
import { randint, contrastColor } from "../utils/utils.js";

export class Level3 extends Level {
  setDimensions() {
    this.width = 800;
    this.height = 400;
  }

  setBackgroundColor() {
    this.backgroundColor = "rgb(165, 176, 213)";
  }

  setQuote() {
    this.quote =
      "“All the [world]'s a s[tag]e, and all the men and women merely [p][l][a][y][e][r][s]”";

    this.citation = "*As You Like It* (Act II, Scene VII)";
  }

  load() {
    this.table = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 200, 20)
      .addPart("rectangle", "#562e0c", -75, 50, 20, 100)
      .addPart("rectangle", "#562e0c", 75, 50, 20, 100)
      .addProperty("restitution", 0.8)
      .build(175, 300);

    this.checkerboard = new Item(this)
      .addPart("rectangle", "#854c1a", 0, 0, 150, 7.5)
      .build(175, 260);

    this.checker1 = new Item(this)
      .addPart("rectangle", "#000", 0, 0, 15, 7.5)
      .build(170, 240);

    this.checker2 = new Item(this)
      .addPart("rectangle", "#000", 0, 0, 15, 7.5)
      .build(135, 240);

    this.checker3 = new Item(this)
      .addPart("rectangle", "#fff", 0, 0, 15, 7.5)
      .build(200, 230);

    this.checker4 = new Item(this)
      .addPart("rectangle", "#fff", 0, 0, 15, 7.5)
      .build(155, 240);

    this.checker5 = new Item(this)
      .addPart("rectangle", "#fff", 0, 0, 15, 7.5)
      .build(200, 230);

    this.checker6 = new Item(this)
      .addPart("rectangle", "#000", 0, 0, 15, 7.5)
      .build(185, 240);

    this.checker7 = new Item(this)
      .addPart("rectangle", "#000", 0, 0, 15, 7.5)
      .build(225, 240);

    this.cabinet = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 15, 250)
      .addPart("rectangle", "#562e0c", -90, -117, 165, 15)
      .addPart("rectangle", "#562e0c", -90, -117 / 2, 165, 15)
      .addPart("rectangle", "#562e0c", -90, 0, 165, 15)
      .addPart("rectangle", "#562e0c", -90, 117 / 2, 165, 15)
      .addPart("rectangle", "#562e0c", -90, 117, 165, 15)
      .addOverlay("rect", "#854c1a", -100, -110, 170, 45)
      .addOverlay("rect", "#854c1a", -100, -50, 170, 45)
      .addOverlay("rect", "#854c1a", -100, 5, 170, 45)
      .addOverlay("rect", "#854c1a", -100, 65, 170, 45)
      .addOverlay(
        "ellipse",
        "#777",
        -10,
        -110 + 45 / 2,
        5,
        5,
        0,
        0,
        Math.PI * 2,
      )
      .addOverlay("ellipse", "#777", -10, -50 + 45 / 2, 5, 5, 0, 0, Math.PI * 2)
      .addOverlay("ellipse", "#777", -10, 10 + 45 / 2, 5, 5, 0, 0, Math.PI * 2)
      .addOverlay("ellipse", "#777", -10, 70 + 45 / 2, 5, 5, 0, 0, Math.PI * 2)
      .build(600, 250);

    this.tag = new Item(this)
      .addPart("rectangle", "red", 0, 0, 20, 10)
      .addPart("polygon", "red", -13, 0, 3, 5)
      .build(600, 250);

    this.globe = new Item(this)
      .addPart("rectangle", "#b82", 0, 60, 50, 7.5)
      .addPart("rectangle", "#b82", 0, 40, 7.5, 30)
      .addPart("circle", "blue", 0, 0, 35)
      .addOverlay(
        "ellipse",
        "#b82",
        0,
        -7.5,
        42.5,
        42.5,
        0,
        Math.PI / 6,
        (7 * Math.PI) / 6,
      )
      .addOverlay("ellipse", "blue", 0, -7.5, 35, 35, 0, 0, Math.PI * 2)
      .addOverlay("ellipse", "green", 0, -7.5, 35, 35, 0, Math.PI * 1.5, 0)
      .addOverlay("ellipse", "green", -5, -7.5, 10, 10, 0, 0, Math.PI * 2)
      .addOverlay("ellipse", "green", 17, 7.5, 4, 7, 0, 0, Math.PI * 2)
      .addOverlay(
        "ellipse",
        "green",
        -5,
        -5,
        30,
        37.5,
        0,
        -Math.PI,
        -Math.PI * 0.55,
      )
      .addOverlay(
        "ellipse",
        "green",
        32,
        -42.5,
        30,
        35,
        0,
        Math.PI * 0.47,
        Math.PI,
      )
      .addOverlay(
        "ellipse",
        "green",
        0,
        -7.5,
        5,
        25,
        Math.PI * 0.1,
        0,
        Math.PI * 0.92,
      )
      .build(600, 50);
  }

  defineBlanks() {
    this.blanks = [
      {
        answer: this.globe,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.tag,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker1,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker2,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker3,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker4,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker5,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker6,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.checker7,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
    ];
  }
}
