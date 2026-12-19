// Draw a layered date grove at build time. The browser only decodes a single WebP.
import sharp from "sharp";
const sequence = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const leaf =
  '<path d="M0 0Q98 -83 200 0Q96 -77 0 5"/>' +
  sequence(40, (i) => {
    const t = (i + 1) / 42,
      x = t * 200,
      y = -158 * t * (1 - t),
      d = 6 + Math.sin(t * Math.PI) * 35;
    return (
      '<path d="M' +
      x +
      " " +
      y +
      "q10 4 " +
      d * 0.45 +
      " " +
      d +
      "q-11 -18 -" +
      (d * 0.45 + 4) +
      " -" +
      d +
      "m2 2q14 -16 " +
      d +
      " -" +
      d * 0.68 +
      "q-12 3 -" +
      d +
      " " +
      d * 0.68 +
      '"/>'
    );
  });
function palm(x, y, s, c) {
  return (
    '<g fill="' +
    c +
    '" transform="translate(' +
    x +
    " " +
    y +
    ") scale(" +
    s +
    ')"><path d="M-10 0Q8 250 -23 580H20Q29 280 9 0Z"/>' +
    sequence(
      16,
      (i) =>
        '<use xlink:href="#leaf" transform="scale(' +
        (i % 2 ? 1 : -1) +
        " 1) rotate(" +
        (-65 + Math.floor(i / 2) * 19 + (i % 2) * 6) +
        ") scale(" +
        (0.55 + 0.4 * Math.abs(Math.sin(i * 3.8))) +
        ' 1)"/>',
    ) +
    "</g>"
  );
}
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1800" height="1050" viewBox="0 0 1800 1050"><defs><g id="leaf">' +
  leaf +
  '</g><radialGradient id="sky" cx="67%" cy="60%" r="69%"><stop stop-color="#3a9574"/><stop offset=".6" stop-color="#094639"/><stop offset="1" stop-color="#010e0b"/></radialGradient></defs><path fill="url(#sky)" d="M0 0H1800V1050H0Z"/>' +
  sequence(10, (i) =>
    palm(170 * i + 44, 719 + Math.cos(i * 5) * 60, 0.75, "#155247"),
  ) +
  sequence(6, (i) =>
    palm(i * 320 + 107, 600 + Math.cos(i * 4) * 94, 1.2, "#0b372b"),
  ) +
  palm(890, 364, 1.48, "#072921") +
  palm(1650, 219, 1.89, "#041c16") +
  palm(310, 100, 2.8, "#011714") +
  "</svg>";
for (const w of [640, 1600])
  await sharp(Buffer.from(svg))
    .resize(w)
    .webp({ quality: 87 })
    .toFile("public/media/grove" + w + ".webp");
