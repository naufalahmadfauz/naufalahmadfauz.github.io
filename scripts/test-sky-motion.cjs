// With the site running: npm install --no-save playwright
// npx playwright install chromium --only-shell
// node scripts/test-sky-motion.cjs [homepage URL]
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const sharp = require("sharp");

const url = process.argv[2] ?? "http://localhost:3000/";
const viewport = { width: 1440, height: 900 };
// The large cloud between the Cirrus title and the Altitude markers.
const clip = { x: 850, y: 140, width: 425, height: 260 };

async function frame(page, ms) {
  await page.locator(".sky").evaluate(async (sky, time) => {
    const animations = sky.getAnimations({ subtree: true });
    for (const animation of animations) animation.pause();
    await Promise.all(animations.map((animation) => animation.ready));
    for (const animation of animations) animation.currentTime = time;
  }, ms);
  return sharp(await page.screenshot({ clip })).greyscale().raw().toBuffer();
}

function checkClouds(before, after) {
  // Try to align the frames by panning. A single sliding picture would match
  // almost exactly, apart from small differences due to subpixel rounding.
  const margin = 56;
  function changed(dx) {
    let count = 0;
    for (let y = 0; y < clip.height; y++) {
      for (let x = margin; x < clip.width - margin; x++) {
        const i = y * clip.width + x;
        if (Math.abs(before[i] - after[i + dx]) >= 6) count++;
      }
    }
    return (100 * count) / ((clip.width - 2 * margin) * clip.height);
  }

  const motion = changed(0);
  let residual = motion;
  for (let dx = -margin; dx <= margin; dx++) residual = Math.min(residual, changed(dx));
  console.log(`Changed in 2.5s: ${motion.toFixed(2)}%; after alignment: ${residual.toFixed(2)}%`);
  assert.ok(motion >= 5, "Expected visible cloud motion at Cirrus");
  assert.ok(residual >= 2, "Expected the clouds to change shape as they drift");
}

async function checkSky(browser, hasTouch) {
  const page = await browser.newPage({ viewport, hasTouch, reducedMotion: "no-preference" });
  await page.goto(url);
  const hover = await page.evaluate(() => matchMedia("(hover: hover)").matches);
  assert.equal(hover, !hasTouch, "Unexpected hover capability in the test browser");
  const mode = hover ? "hover: hover" : "hover: none";
  const sky = page.locator(".sky");
  const states = () =>
    sky.evaluate((el) => el.getAnimations({ subtree: true }).map((a) => a.playState));
  const running = await states();
  assert.ok(running.length && running.every((s) => s === "running"), `Sky motion stopped (${mode})`);
  console.log(`Wide screen (${mode})`);
  checkClouds(await frame(page, 0), await frame(page, 2500));

  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.deepEqual(await states(), [], "Reduced motion should keep the sky still");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.deepEqual(await states(), running, "Motion should resume without a reload");
  await page.setViewportSize({ width: 860, height: 844 });
  assert.deepEqual(await states(), [], "The sky should be still at 860px");
  await page.setViewportSize({ width: 861, height: 844 });
  assert.deepEqual(await states(), running, "The sky should move at 861px");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.deepEqual(await states(), [], "Mobile should keep the sky still");
  await page.close();
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await checkSky(browser, false);
    await checkSky(browser, true);
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
