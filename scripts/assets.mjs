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
const knot = await sharp("public/models/aa.webp").resize(630).png().toBuffer();
const title = Buffer.from(
  '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><text x="68" y="290" font-family="sans-serif" font-size="82" font-weight="bold" fill="white">Ali Al-Ajmi</text><text x="72" y="360" font-family="sans-serif" font-size="32" fill="#b6bdff">Engineer. Builder. Founder.</text></svg>',
);
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#030305" },
})
  .composite([{ input: knot, left: 560, top: 0 }, { input: title }])
  .jpeg({ quality: 92 })
  .toFile("public/media/share.jpg");
await import("./grove.mjs");
const { writeFile } = await import("node:fs/promises");
const {
  siPython,
  siJavascript,
  siArduino,
  siRaspberrypi,
  siLinux,
  siHtml5,
  siCss,
  siEspressif,
} = await import("simple-icons");
for (const icon of [
  siPython,
  siJavascript,
  siArduino,
  siRaspberrypi,
  siLinux,
  siHtml5,
  siCss,
  siEspressif,
]) {
  await writeFile(
    "public/media/" + icon.slug + ".svg",
    icon.svg.replace("<svg ", '<svg fill="#2363ab" '),
  );
}
