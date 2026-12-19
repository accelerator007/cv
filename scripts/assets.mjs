import sharp from "sharp";
import { mkdir } from "node:fs/promises";
await mkdir("public/media", { recursive: true });
for (const key of ["khos", "logistics", "biometric", "potron", "oman"]) {
  const src = key === "oman" ? "oman-motion" : "project-" + key;
  for (const width of [640, 1400])
    await sharp("public/" + src + ".jpg")
      .resize(width)
      .webp({ quality: 84 })
      .toFile("public/media/" + key + width + ".webp");
}
let seed = 203;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let art = "";
for (let i = 0; i < 750; i++) {
  const x = rand() * 1800,
    y = rand() * 780;
  art +=
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    rand() * 1.4 +
    '" opacity="' +
    rand() * 0.55 +
    '" fill="#ff525b"/>';
}
for (let j = 0; j < 88; j++) {
  const k = j / 87;
  let path = "";
  for (let i = 0; i <= 450; i++) {
    const u = i / 450,
      x = u * 1800;
    const y =
      685 +
      150 * k -
      330 * Math.pow(Math.abs(u - 0.5) * 2, 1.45) +
      Math.sin(14 * u - 4 * k) * 69 +
      Math.sin(23 * u + 2 * k) * 37 +
      Math.cos(10 * u + 4 * k) * 65;
    path += (i ? "L" : "M") + x + " " + y.toFixed(1);
    if (rand() < 0.025)
      art +=
        '<circle cx="' +
        x +
        '" cy="' +
        (y - 60 * rand()) +
        '" r="' +
        rand() * 1.65 +
        '" fill="#ff485a" opacity="' +
        rand() +
        '"/>';
  }
  art +=
    '<path d="' +
    path +
    '" stroke="' +
    (j % 13 === 0 ? "#ff8379" : "#ff263e") +
    '" stroke-width="' +
    (j % 13 === 0 ? 1.6 : 0.85) +
    '" opacity="' +
    (0.27 + 0.56 * (1 - k)) +
    '" ' +
    (j % 4 === 0 ? 'stroke-dasharray="1 4"' : "") +
    "/>";
}
const svg = Buffer.from(
  '<svg width="1800" height="850" xmlns="http://www.w3.org/2000/svg" fill="none">' +
    art +
    "</svg>",
);
const glow = await sharp(svg).blur(22).png().toBuffer();
const wave = await sharp({
  create: { width: 1800, height: 850, channels: 3, background: "#08090c" },
})
  .composite([{ input: glow }, { input: svg }])
  .webp({ quality: 92 })
  .toBuffer();
await sharp(wave).toFile("public/media/terrain.webp");
const label = Buffer.from(
  '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><g text-anchor="middle" font-family="sans-serif"><text x="600" y="280" font-size="122" font-weight="bold" fill="white">ALI AL-AJMI<tspan fill="#ff394f">.</tspan></text><text x="600" y="353" fill="white" font-size="36">Engineer. Builder. Founder.</text></g></svg>',
);
await sharp(wave)
  .resize(1200, 630)
  .composite([{ input: label }])
  .jpeg({ quality: 90 })
  .toFile("public/media/share.jpg");
await sharp(wave)
  .resize(850)
  .webp({ quality: 84 })
  .toFile("public/media/mobile.webp");
