import {test, expect} from "@playwright/test";

test("Amazon search", async ({ page}) => {
await page.goto("https://www.amazon.com/");
await page.fill("input@twotabsearchtextbox", "playwright book");
await page.press("input#twotabsearchtextbox", "Enter");

await expect(
   page.locator('span [data-component-type="s-search-results"]')
).toBeVisible();
 });

test("Wikipedia search", async ({page }) => {
await page.goto("https://www.wikipedia.org");
await page.fill('input[name="search"]', "playwright");
await page.press ('input[name="search"]', "Enter");

await expect(page.getByRole("heading", {level: 1}).first()).toBeVisible();
});

test('toggle checkboxes using click', async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/checkboxes");

const checkboxes=page.locator('input[type="checkbox"]')
const count=await checkboxes.count();//2

for (let i=0; i < count; i++){
const cb=checkboxes.nth(i);
const before=await cb.isChecked();// before click --> 10> false; 1-1> true
await cb.click();
const after=await cb.isChecked();// before click>> true; i
expect (before).not.toBe(after);
}
});

test("example.com",async({page}) => {
    await page.goto("https://example.com");
    await page.click("text=learn more");
    await expect(page).toHaveURL(/iana/);
});