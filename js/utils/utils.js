export function map(value, start1, stop1, start2, stop2) {
  return ((value - start1) / (stop1 - start1)) * (stop2 - start2) + start2;
}

export function random(start, end) {
  return start + Math.random() * (end - start);
}

export function randint(start, end) {
  return Math.floor(random(start, end));
}

function getLuminance(r, g, b) {
  const [red, green, blue] = [r, g, b].map((channel) => {
    const sRGB = channel / 255;
    return sRGB <= 0.03928
      ? sRGB / 12.92
      : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrastColor(r, g, b) {
  const luminance = getLuminance(r, g, b);
  return luminance > 0.179 ? "black" : "white";
}

const winMessages = ["Congratulations!", "Well done!"];

export function randomWinMessage() {
  return winMessages[randint(0, winMessages.length)];
}

export function disableButtons() {
  document.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
  });
}

export function enableButtons() {
  document.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
  });
}
