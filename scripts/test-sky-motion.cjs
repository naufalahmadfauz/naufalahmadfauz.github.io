// With the site running: npm install --no-save playwright
// npx playwright install chromium --only-shell
// node scripts/test-sky-motion.cjs [homepage URL]
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const sharp = require("sharp");

const url = process.argv[2] ?? "http://localhost:3000/";
// Sample clear sky beside the Cirrus title on desktop and above it on mobile.
const desktop = {
  viewport: { width: 1440, height: 900 },
  clip: { x: 850, y: 140, width: 425, height: 260 },
};
const phone = {
  viewport: { width: 390, height: 844 },
  clip: { x: 20, y: 175, width: 350, height: 150 },
  isMobile: true,
  hasTouch: true,
};

async function frame(page, clip, ms) {
  await page.locator(".sky").evaluate(async (sky, time) => {
    const animations = sky.getAnimations({ subtree: true });
    for (const animation of animations) animation.pause();
    await Promise.all(animations.map((animation) => animation.ready));
    for (const animation of animations) animation.currentTime = time;
  }, ms);
  return sharp(await page.screenshot({ clip })).greyscale().raw().toBuffer();
}

async function checkClouds(page, clip) {
  const before = await frame(page, clip, 0);
  const after = await frame(page, clip, 2500);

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

async function checkFreckles(page) {
  const canvas = page.locator("canvas.particles");
  const sample = (id) =>
    canvas.evaluate(async (el, id) => {
      document.getElementById(id).scrollIntoView({ behavior: "instant" });
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
      const { data } = el.getContext("2d").getImageData(0, 0, el.width, el.height);
      let ivory = 0;
      let blue = 0;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] > 160 && data[i] > 230) ivory++;
        if (data[i + 3] > 55 && data[i + 2] - data[i] > 50) blue++;
      }
      return { ivory, blue };
    }, id);
  const moving = () =>
    canvas.evaluate(async (el) => {
      const before = el.toDataURL();
      for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame);
      return before !== el.toDataURL();
    });

  assert.deepEqual(await sample("home"), { ivory: 0, blue: 0 });
  for (const id of ["who", "work", "signal", "contact"]) {
    const { ivory, blue } = await sample(id);
    assert.ok(ivory > 30 && blue > 5, `Expected visible freckles at #${id}`);
  }
  assert.notEqual(await page.locator("body").evaluate((el) => getComputedStyle(el).cursor), "none");
  assert.equal(await moving(), false, "Reduced motion should keep the freckles still");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.equal(await moving(), true, "Freckles should resume drifting without a reload");
}

async function checkSky(browser, { viewport, clip, hasTouch, isMobile = false }) {
  const page = await browser.newPage({ viewport, hasTouch, isMobile, reducedMotion: "no-preference" });
  await page.goto(url);
  const hover = await page.evaluate(() => matchMedia("(hover: hover)").matches);
  assert.equal(hover, !hasTouch, "Unexpected hover capability in the test browser");
  const mode = `${viewport.width}px, hover: ${hover ? "hover" : "none"}`;
  const sky = page.locator(".sky");
  const states = () =>
    sky.evaluate((el) => el.getAnimations({ subtree: true }).map((a) => a.playState));
  const running = await states();
  assert.ok(running.length && running.every((s) => s === "running"), `Sky motion stopped (${mode})`);
  console.log(mode);
  await checkClouds(page, clip);

  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.deepEqual(await states(), [], "Reduced motion should keep the sky still");
  await checkFreckles(page);
  assert.deepEqual(await states(), running, "Motion should resume without a reload");
  if (isMobile) {
    await page.setViewportSize({ width: viewport.height, height: viewport.width });
    assert.deepEqual(await states(), running, "The sky should keep moving in landscape");
  }
  await page.close();
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await checkSky(browser, phone);
    await checkSky(browser, { ...desktop, hasTouch: false });
    await checkSky(browser, { ...desktop, hasTouch: true });
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
