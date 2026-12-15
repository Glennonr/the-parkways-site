import { expect, test } from "@playwright/test";

const pages = [
  ["/", "The Parkways"],
  ["/shows", "Shows"],
  ["/music", "Music"],
  ["/gallery", "Photos"],
  ["/merch", "Merch"],
  ["/about", "About the band"],
  ["/bookings", "Book the band"],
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
    }
  });
}

test("the original wordmark and smaller circle logo introduce the setlist", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("header").getByRole("img", { name: "The Parkways" })).toHaveAttribute("src", /logo\.png/);
  const badge = page.getByRole("heading", { level: 1 }).getByRole("img", { name: "The Parkways" });
  await expect(badge).toBeVisible();
  expect((await badge.boundingBox())?.width).toBeLessThan(160);
  await expect(page.getByText("South Jersey Rock and Roll, playing songs that we know you know")).toBeVisible();
  await page.getByRole("link", { name: "See the setlist" }).click();
  await expect(page).toHaveURL(/\/music#setlist$/);
  await expect(page.locator("#setlist").getByText("Hungry Heart", { exact: true })).toBeVisible();
  await expect(page).toHaveTitle(/Music/);
});

test("the mobile menu and gallery work with a keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).press("Enter");
  const menu = page.getByRole("dialog", { name: "The Parkways" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Gallery" }).press("Enter");
  await expect(page).toHaveURL(/\/gallery$/);
  await page.getByRole("button", { name: "Bowery Electric", exact: true }).press("Space");
  const photos = page.getByRole("button", { name: /^Open photo/ });
  await expect(photos).toHaveCount(2);
  const first = photos.first();
  await first.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Bowery Electric" });
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test("music loads the compact preview only when requested", async ({ page }) => {
  await page.goto("/music");
  await expect(page.locator("audio")).not.toHaveAttribute("src");
  const clip = page.waitForResponse(response => new URL(response.url()).pathname === "/audio/waiting-again.mp3");
  await page.getByRole("button", { name: "Play Waiting Again", exact: true }).click();
  expect([200, 206]).toContain((await clip).status());
  const pause = page.getByRole("button", { name: "Pause Waiting Again", exact: true });
  await expect(pause).toBeVisible();
  await pause.click();
  await expect(page.getByRole("button", { name: "Play Waiting Again", exact: true })).toBeVisible();
});

test("the direct contact and venue downloads are available without submitting a booking", async ({ page }) => {
  await page.goto("/bookings");
  await expect(page.getByRole("link", { name: "theparkwaysband@gmail.com" }).first()).toHaveAttribute("href", /^mailto:/);
  await page.getByRole("link", { name: "View press kit" }).click();
  await expect(page).toHaveURL(/\/EPK$/);
  await expect(page.getByRole("link", { name: "Press kit PDF" })).toHaveAttribute("download", "");
  await expect(page.getByRole("link", { name: "Download stage plot" })).toHaveAttribute("href", "/Stage%20Plot.pdf");
});
