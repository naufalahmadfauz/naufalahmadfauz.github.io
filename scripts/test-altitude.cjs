// Use the same Playwright setup as test-sky-motion.cjs, then run:
// node scripts/test-altitude.cjs <static homepage URL including the trailing slash>
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const home = new URL(process.argv[2]);
const stops = [
  ["home", "12,000 m"],
  ["who", "6,000 m"],
  ["work", "2,000 m"],
  ["signal", "500 m"],
  ["contact", "0 m"],
];

async function checkStop(page, [id, altitude]) {
  await page.waitForFunction(
    ([id, altitude]) =>
      location.hash === `#${id}` &&
      document.querySelector('.rail-stop[aria-current="true"]')?.hash === `#${id}` &&
      document.querySelector(".gauge output")?.value === altitude,
    [id, altitude],
  );
  const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
  assert.ok(Math.abs(top) <= 1, `${id} missed its stop by ${top}px`);
}

async function checkRailGlow(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(5000);
  const start = Date.now();
  await page.clock.install({ time: start });
  await page.goto(home.href);
  await page.waitForFunction(() => document.querySelector(".menu-foot b")?.textContent);
  await page.evaluate(() => document.fonts.ready);

  // Select Cumulus while the wheel animation is between pixels. A one-pixel
  // undershoot leaves Altocumulus lit even though the URL says #work.
  await page.clock.pauseAt(start + 60000);
  await page.clock.runFor(32);
  await page.evaluate(() => {
    document.body.dispatchEvent(new WheelEvent("wheel", { deltaY: 106, bubbles: true, cancelable: true }));
    document.querySelector('.rail-stop[href="#work"]').click();
  });
  await page.clock.runFor(1600);
  await page.clock.resume();
  await checkStop(page, stops[2]);

  await page.emulateMedia({ reducedMotion: "reduce" });
  const tops = await page.locator("[data-altitude]").evaluateAll((layers) =>
    layers.map((layer) => Math.round(layer.getBoundingClientRect().top + scrollY)),
  );
  for (const [index, [id]] of stops.entries()) {
    // The current Layer stays lit through the last pixel before the next stop.
    const top = index + 1 < tops.length ? tops[index + 1] - 1 : tops[index];
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), top);
    await page.waitForFunction(
      (id) => document.querySelector('.rail-stop[aria-current="true"]')?.hash === `#${id}`,
      id,
    );
    const labels = await page.locator(".rail-stop").evaluateAll((links) =>
      links.map((link) => ({
        hash: link.hash,
        name: getComputedStyle(link).textShadow,
        altitude: getComputedStyle(link.querySelector("span")).textShadow,
        backdrop: getComputedStyle(link, "::before").backgroundImage,
      })),
    );
    const current = labels[index];
    assert.notEqual(current.name, "none");
    assert.equal(current.altitude, current.name);
    assert.ok(labels.every((label) => label.backdrop === "none"), "Glow should only light the text");
    const lit = labels.filter((label) => label.name === current.name).map((label) => label.hash);
    assert.deepEqual(lit, [`#${id}`], `Unexpected rail glow at ${top}px`);
  }
  console.log("Desktop: interrupted scroll and glow between stops passed");
  await page.close();
}

async function checkNavigation(browser, mobile) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    hasTouch: mobile,
    reducedMotion: mobile ? "reduce" : "no-preference",
  });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(home.href);
  await page.waitForFunction(() => document.querySelector(".menu-foot b")?.textContent);
  assert.equal(await page.locator(".gauge output").textContent(), stops[0][1]);
  for (const stop of [...stops.slice(1), stops[0]]) {
    const [id] = stop;
    if (mobile) await page.locator(".menu-button").click();
    const nav = mobile ? ".menu-layers" : ".rail";
    await page.locator(`${nav} a[href="#${id}"]`).click();
    await checkStop(page, stop);
  }

  await page.goto(new URL("projects/", home).href);
  await page.locator(".menu-button").click();
  await page.locator('.menu-layers a[href$="/#work"]').click();
  await checkStop(page, stops[2]);
  assert.deepEqual(errors, []);
  console.log(`${mobile ? "Mobile" : "Desktop"}: five stops and Catalog return passed`);
  await page.close();
}

async function checkBookmarks(browser) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10000);
  const old = home.pathname === "/" ? new URL("portofolio/", home) : home;
  for (const [hash, index] of [["surface", 0], ["work", 2], ["photos", 3], ["void", 4]]) {
    await page.goto(new URL(`?from=bookmark#${hash}`, old).href);
    await page.locator("main h1").waitFor();
    if (hash === "photos" && await page.locator("#photos").count()) {
      await page.waitForFunction(() =>
        Math.abs(document.getElementById("photos").getBoundingClientRect().top) <= 1 &&
        document.querySelector('.rail-stop[aria-current="true"]')?.hash === "#signal"
      );
      assert.equal(page.url(), `${home.href}?from=bookmark#photos`);
      continue;
    }
    await checkStop(page, stops[index]);
    assert.equal(page.url(), `${home.href}?from=bookmark#${stops[index][0]}`);
  }
  for (const path of ["projects/", "legal/#contact", "privacy/#contact"]) {
    await page.goto(new URL(path, old).href);
    await page.waitForURL(new URL(path, home).href);
    await page.locator("main h1").waitFor();
  }
  console.log("Bookmarks: routes, query strings and section links passed");
  await page.close();
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await checkRailGlow(browser);
    await checkNavigation(browser, false);
    await checkNavigation(browser, true);
    await checkBookmarks(browser);
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
