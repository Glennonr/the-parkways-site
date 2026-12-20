import { expect, test } from "@playwright/test";
import { coverSongCategories } from "../../src/common/data/coverSongs";
import { socialLinks } from "../../src/common/data/band";

const pages = [
  ["/", "The Parkways"],
  ["/shows", "Shows"],
  ["/music", "The setlist"],
  ["/gallery", "Photos"],
  ["/merch", "Merch"],
  ["/about", "About the band"],
  ["/bookings", "Hire us"],
  ["/EPK", "Press kit"],
] as const;

test.beforeEach(async ({ page, baseURL }) => {
  await page.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === baseURL && request.method() === "GET" && !url.pathname.startsWith("/api/")) {
      await route.continue();
    } else {
      await route.abort();
    }
  });
});

for (const width of [1440, 390]) {
  test(`all eight pages fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const [url, heading] of pages) {
      const response = await page.goto(url);
      expect(response?.status(), url).toBe(200);
      await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBe(width);
      const footerBottom = await page.locator("footer").evaluate(footer => footer.getBoundingClientRect().bottom + window.scrollY);
      expect(footerBottom, url).toBeCloseTo(await page.evaluate(() => document.documentElement.scrollHeight), 0);
    }
  });
}

test("social links are available in the footer", async ({ page }) => {
  await page.goto("/about");
  const socials = page.getByRole("navigation", { name: "Social media" });
  for (const social of socialLinks) {
    const link = socials.getByRole("link", { name: social.name });
    await expect(link).toHaveAttribute("href", social.href);
    await expect(link.locator("svg")).toBeVisible();
    await expect(link).toHaveText("");
  }
  await expect(page.getByText("Band photo coming soon")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Meet the band" })).toBeVisible();
});

test("the cover-band homepage introduces the setlist", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("header").getByRole("img", { name: "The Parkways" })).toHaveAttribute("src", /circle_logo_current\.png/);
  await expect(page.getByRole("heading", { level: 1, name: "The Parkways" })).toBeAttached();
  await expect(page.getByText("The Parkways are getting repaved.", { exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Road Work Ahead, Expect Noise" })).toBeVisible();
  await expect(page.locator("#home-title img")).toBeHidden();
  expect((await page.getByRole("img", { name: "Road Work Ahead, Expect Noise" }).boundingBox())!.y).toBeLessThan((await page.getByText("The Parkways are getting repaved.", { exact: true }).boundingBox())!.y);
  await expect(page.locator('.rotating-tagline-line[data-active="true"]')).toHaveText("South Jersey Rock and Roll, playing songs that we know you know.");
  await expect(page.getByRole("list", { name: "Featured cover songs" }).locator("li")).toHaveCount(6);
  await expect(page.getByText("Quick Hitters", { exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: "See the setlist" }).click();
  await expect(page).toHaveURL(/\/music#setlist$/);
  await expect(page.locator("#setlist").getByText("Hungry Heart", { exact: true })).toBeVisible();
  await expect(page.locator("#setlist li")).toHaveCount(coverSongCategories.flatMap(category => category.songs).length);
  await expect(page).toHaveTitle(/Music/);
});

test("the homepage tagline cycles without shifting the layout and can be paused", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const activeTagline = page.locator('.rotating-tagline-line[data-active="true"]');
  const taglineControl = page.getByRole("button", { name: "Pause tagline rotation" });
  const initialHeight = (await taglineControl.boundingBox())?.height;
  await expect(activeTagline).toContainText("South Jersey Rock and Roll");

  await page.clock.fastForward(6500);
  await expect(activeTagline).toHaveText("Expect delays.");
  expect((await taglineControl.boundingBox())?.height).toBe(initialHeight);

  await taglineControl.click();
  await page.clock.fastForward(6500);
  await expect(activeTagline).toHaveText("Expect delays.");
  await page.getByRole("button", { name: "Resume tagline rotation" }).click();
  await page.mouse.move(0, 0);
  await page.clock.fastForward(6500);
  await expect(activeTagline).toHaveText("Fresh pavement. Familiar songs");
});

test("homepage visits rotate the song selection while keeping a balance of styles", async ({ page }) => {
  const selections = new Set<string>();

  for (let visit = 0; visit < 3; visit++) {
    await page.goto("/");
    const songs = await page.getByRole("list", { name: "Featured cover songs" }).locator("li").evaluateAll(items =>
      items.map(item => Array.from(item.querySelectorAll("span")).map(span => span.textContent).join(" - ")),
    );

    expect(songs).toHaveLength(6);
    expect(new Set(songs).size).toBe(6);
    expect(new Set(songs.map(song => song.split(" - ")[1])).size).toBe(6);
    expect(coverSongCategories.map(category => songs.filter(song => category.songs.includes(song)).length)).toEqual([2, 2, 1, 1]);
    selections.add(songs.join("|"));
  }

  expect(selections.size).toBeGreaterThan(1);
});

test("the mobile menu works with a keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).press("Enter");
  const menu = page.getByRole("dialog", { name: "The Parkways" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Music" }).press("Enter");
  await expect(page).toHaveURL(/\/music$/);
  await expect(menu).toBeHidden();
  await expect(page.getByRole("heading", { name: "The setlist", exact: true })).toBeVisible();
});

test("the direct contact and current press information are available without submitting a booking", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/bookings");
  const main = page.getByRole("main");
  const email = main.getByRole("link", { name: "Email the band" });
  const pressKit = main.getByRole("link", { name: "View press kit" });
  await expect(email).toHaveAttribute("href", "mailto:theparkwaysband@gmail.com");
  await expect(email).toBeInViewport();
  await expect(pressKit).toBeInViewport();
  await expect(main.locator("form")).toHaveCount(0);
  await pressKit.click();
  await expect(page).toHaveURL(/\/EPK$/);
  await expect(page.getByText("Contact the band for availability and current stage requirements.")).toBeVisible();
  await expect(page.locator("a[download]")).toHaveCount(0);
});

test("the single website omits retired campaign routes and previous media", async ({ page }) => {
  for (const [url] of pages) {
    await page.goto(url);
    const main = page.getByRole("main");
    await expect(main.getByText("Quick Hitters", { exact: true })).toHaveCount(0);
    await expect(main.locator('img[src*="gallery"], img[src*="band_members"], audio, iframe')).toHaveCount(0);
    await expect(page.getByRole("navigation", { name: "Local campaign previews" })).toHaveCount(0);
  }
  for (const route of ["/preview/roadwork", "/preview/detour", "/QuickHitters.webp", "/gallery/Group.png", "/EPK.pdf", "/audio/spin.mp3"]) {
    const response = await page.request.get(route);
    expect(response.status(), route).toBe(404);
  }
});
