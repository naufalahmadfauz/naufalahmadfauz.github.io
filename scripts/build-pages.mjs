import { execSync } from "node:child_process";
import { copyFile, mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";
import sizes from "./image-sizes.json" with { type: "json" };

process.env.PAGES_URL ||= "https://naufalahmadfauz.github.io/portofolio/";
execSync("next build", { stdio: "inherit" });

// Pages serves files directly. Generate the variants used by next/image, including
// the photos that only appear after filtering or opening the lightbox.
const widths = [...sizes.imageSizes, ...sizes.deviceSizes];
for (const directory of ["meta", "work", "gallery"]) {
  const files = await readdir(`public/${directory}`);
  const output = `out/images/${directory}`;
  await mkdir(output, { recursive: true });
  for (const file of files) {
    if (!/\.(png|webp|jpe?g)$/i.test(file) || /^(favicon-|share\.)/.test(file)) continue;
    const source = `public/${directory}/${file}`;
    const { autoOrient } = await sharp(source).metadata();
    let fullSize;
    for (const width of widths) {
      const target = `${output}/${file}.${width}.avif`;
      if (fullSize) {
        await copyFile(fullSize, target);
        continue;
      }
      await sharp(source)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 55, effort: 3 })
        .toFile(target);
      if (width >= autoOrient.width) fullSize = target;
    }
  }
  console.log(`Generated responsive images for ${directory}`);
}
