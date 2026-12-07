import { Level } from "../level/Level.js";
import { Item } from "../item/Item.js";
import { randint, contrastColor } from "../utils/utils.js";

export class Level2 extends Level {
  setDimensions() {
    this.width = 800;
    this.height = 400;
  }

  setBackgroundColor() {
    this.backgroundColor = "rgb(136, 96, 170)";
  }

  setQuote() {
    this.quote = "“If [music] be the [food] of love, play on”";

    this.citation = "*Tw[elf]th Night* (Act 1, Scene 1)";
  }

  load() {
    this.table1 = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 200, 20)
      .addPart("rectangle", "#562e0c", 0, 50, 20, 100)
      .addPart("rectangle", "#562e0c", 0, 100, 60, 20)
      .addProperty("restitution", 0.8)
      .build(75, 300);

    this.guitar = new Item(this)
      .addPart("circle", "#9a500f", -20, 0, 35)
      .addPart("circle", "#9a500f", 20, 0, 30)
      .addPart("rectangle", "#3e2108", 60, 0, 100, 20)
      .addPart("circle", "#3e2108", -20, 0, 15)
      .build(75, 200);

    this.table2 = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 200, 20)
      .addPart("rectangle", "#562e0c", 0, 50, 20, 100)
      .addPart("rectangle", "#562e0c", 0, 100, 60, 20)
      .addProperty("restitution", 0.8)
      .build(375, 300);

    this.bag = new Item(this)
      .addPart("rectangle", "#816750", -40, 50, 10, 100)
      .addPart("rectangle", "#816750", 0, 100, 75, 10)
      .addPart("rectangle", "#816750", 40, 50, 10, 100)
      .addOverlay("fillRect", "#816750", -40, -60, 80, 100)
      .addProperty("restitution", 0.8)
      .build(375, 200);

    this.apple = new Item(this)
      .addPart("circle", "#a33", 20, 0, 20)
      .addPart("rectangle", "#3e2108", 45, 0, 10, 5)
      .build(375, 200);

    this.table3 = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 200, 20)
      .addPart("rectangle", "#562e0c", 0, 50, 20, 100)
      .addPart("rectangle", "#562e0c", 0, 100, 60, 20)
      .addProperty("restitution", 0.8)
      .build(675, 300);

    this.notElf = new Item(this)
      .addPart("polygon", "darkgreen", 0, 40, 3, 30, {
        angle: Math.PI / 2,
      })
      .addPart("circle", "rgb(214, 165, 113)", 0, 0, 20)
      .addPart("polygon", "red", 0, -25, 3, 15, {
        angle: Math.PI / 2,
      })
      .addPart("circle", "#fff", 0, -50, 6)
      .build(675, 200);

    const sf = 0.1;

    this.elf = new Item(this)
      .addPart("polygon", "rgb(169, 134, 97)", 0, 0, 3, 30, {
        angle: (3 * Math.PI) / 2,
      })
      .addPart("polygon", "darkgreen", 0, 40, 3, 30, {
        angle: Math.PI / 2,
      })
      .addPart("circle", "rgb(214, 165, 113)", 0, 0, sf * 20)
      .addPart("polygon", "red", 0, -25, 3, 15, {
        angle: Math.PI / 2,
      })
      .addPart("circle", "#fff", 0, -50, sf * 6)
      .build(650, 300);

    Matter.Body.scale(this.elf.body, sf, sf);
  }

  defineBlanks() {
    this.blanks = [
      {
        answer: this.guitar,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.apple,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.elf,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
    ];
  }
}
