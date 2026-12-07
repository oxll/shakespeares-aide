import { Level } from "../level/Level.js";
import { Item } from "../item/Item.js";
import { randint, contrastColor } from "../utils/utils.js";

export class Level1 extends Level {
  setDimensions() {
    this.width = 800;
    this.height = 400;
  }

  setBackgroundColor() {
    this.backgroundColor = "#ffa";
  }

  setQuote() {
    this.quote = "“To be, or not to be, t[hat] is the [quest]ion”";

    this.citation = "*[Ham]let* (Act III, Scene I)";
  }

  load() {
    this.table = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 300, 20)
      .addPart("rectangle", "#562e0c", -120, 50, 20, 100)
      .addPart("rectangle", "#562e0c", 120, 50, 20, 100)
      .addProperty("restitution", 0.8)
      .build(175, 300);

    this.coatRack = new Item(this)
      .addPart("rectangle", "#562e0c", 0, 0, 8, 300)
      .addPart("rectangle", "#562e0c", -12.5, -115, 8, 50, {
        angle: Math.PI * 0.85,
      })
      .addPart("rectangle", "#562e0c", 12.5, -115, 8, 50, {
        angle: Math.PI * -0.85,
      })
      .addPart("rectangle", "#562e0c", -20, -65, 8, 65, {
        angle: Math.PI * 0.775,
      })
      .addPart("rectangle", "#562e0c", 20, -65, 8, 65, {
        angle: Math.PI * -0.775,
      })
      .addPart("rectangle", "#562e0c", -20, 140, 8, 60, {
        angle: Math.PI / 3,
      })
      .addPart("rectangle", "#562e0c", 20, 140, 8, 60, {
        angle: (Math.PI * 2) / 3,
      })
      .addPart("circle", "#562e0c", -27.5, -140, 8)
      .addPart("circle", "#562e0c", 0, -155, 8)
      .addPart("circle", "#562e0c", 26.5, -140, 8)
      .addPart("circle", "#562e0c", -45, -93.5, 8)
      .addPart("circle", "#562e0c", 45, -93.5, 8)
      .addPart("circle", "#562e0c", -45, 155, 8)
      .addPart("circle", "#562e0c", 0, 155, 8)
      .addPart("circle", "#562e0c", 45, 155, 8)
      .build(450, 200);

    this.hat = new Item(this)
      .addPart("rect", "brown", 0, 120, 50, 50)
      .addPart("rect", "brown", 0, 140, 80, 20)
      .build(100, 200);

    this.plate = new Item(this)
      .addPart("rect", "lightgrey", 0, 140, 80, 5)
      .addPart("rect", "lightgrey", 0, 145, 50, 5)
      .addProperty("restitution", 0.5)
      .build(250, 240);

    this.bread1 = new Item(this)
      .addPart("rect", "tan", 0, 0, 50, 5)
      .addProperty("restitution", 0.5)
      .build(245, 200);

    this.cheese = new Item(this)
      .addPart("rect", "beige", 0, 0, 40, 3)
      .addProperty("restitution", 0.5)
      .build(245, 210);

    this.ham = new Item(this)
      .addPart("rect", "pink", 0, 0, 40, 6)
      .addProperty("restitution", 0.5)
      .build(245, 220);

    this.bread2 = new Item(this)
      .addPart("rect", "tan", 0, 0, 50, 5)
      .addProperty("restitution", 0.5)
      .build(245, 230);

    this.bookshelf = new Item(this)
      .addPart("rectangle", "#562e0c", 0, -125, 150, 20)
      .addPart("rectangle", "#562e0c", 0, 0, 150, 20)
      .addPart("rectangle", "#562e0c", 0, 125, 150, 20)
      .addUnderlay("fillRect", "#a35918", -70, -120, 140, 240)
      .addUnderlay("fillRect", "#562e0c", -70, -120, 20, 240)
      .addUnderlay("fillRect", "#562e0c", -70 + 120, -120, 20, 240)
      .build(650, 200);

    const titles = [
      "Ethics",
      "Logic",
      "The Odyssey",
      "Geography",
      "Optics",
      "Chemistry",
      "Physics",
      "Mathematics",
      "Astronomy",
      "Biology",
    ];

    for (let i = 1; i <= 10; i++) {
      const r = randint(0, 256);
      const g = randint(0, 256);
      const b = randint(0, 256);

      const color = `rgb(${r}, ${g}, ${b})`;
      const inverseColor = contrastColor(r, g, b);

      this[`book${i}`] = new Item(this)
        .addPart(
          "rectangle",
          color,
          610 + 20 * ((i - 1) % 5),
          150 + (i > 5 ? 100 : 0),
          60 + Math.random() * 30,
          20,
        )
        .addOverlay("fillText", inverseColor, titles[i - 1], 0, 4)
        .build();

      Matter.Body.setAngle(this[`book${i}`].body, Math.PI / 2);

      if (titles[i - 1] === "The Odyssey") {
        this.odyssey = this[`book${i}`];
      }
    }
  }

  defineBlanks() {
    this.blanks = [
      {
        answer: this.hat,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.odyssey,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
      {
        answer: this.ham,
        resolve(blank) {
          blank.outerHTML = blank.innerHTML;
        },
      },
    ];
  }

  beforeRender(ctx) {
    ctx.fillStyle = "#3e2812";
    ctx.fillRect(100, 100, 100, 100);
    ctx.fillStyle = "skyblue";
    ctx.fillRect(105, 105, 90, 90);
    ctx.fillStyle = "#3e2812";
    ctx.fillRect(147.5, 100, 5, 100);
    ctx.fillRect(100, 147.5, 100, 5);
  }
}
