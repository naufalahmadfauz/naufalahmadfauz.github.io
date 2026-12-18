import { execSync } from "node:child_process";
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import sizes from "./image-sizes.json" with { type: "json" };

process.env.PAGES_URL ||= "https://naufalahmadfauz.github.io/";
execSync("next build", { stdio: "inherit" });

// GitHub Pages doesn't forward the old project URLs after a repository rename.
// Use fixed destinations, retaining queries and fragments for bookmarked sections.
if (new URL(process.env.PAGES_URL).pathname === "/") {
  for (const path of ["/", "/projects/", "/legal/", "/privacy/"]) {
    const directory = `out/portofolio${path}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}index.html`, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Naufal — Page moved</title>
<link rel="canonical" href="${path}">
<script>location.replace("${path}" + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${path}"></noscript>
<a href="${path}">Continue to Naufal’s portfolio</a>
</html>
`);
  }
}

// Pages serves files directly. Generate the variants used by next/image.
const widths = [...sizes.imageSizes, ...sizes.deviceSizes];
for (const directory of ["meta", "work"]) {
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
