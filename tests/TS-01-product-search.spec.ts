import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/SearchPage";

test("TS-01: Search returns products matching a partial product name", async ({
  page,
}) => {
  const searchPage = new SearchPage(page);

  page.on("pageerror", (error) => {
    console.log("PAGE ERROR:", error.message);
  });

  page.on("requestfailed", (request) => {
    console.log(
      "REQUEST FAILED:",
      request.method(),
      request.url(),
      request.failure()?.errorText,
    );
  });

  page.on("response", (response) => {
    if (response.status() >= 400) {
      console.log("HTTP ERROR:", response.status(), response.url());
    }
  });

  await searchPage.open();
  await searchPage.searchFor("pliers");
  await searchPage.waitForSearchResults("pliers");

  await expect(searchPage.productNames.first()).toBeVisible();

  const names = await searchPage.productNames.allTextContents();

  console.log("Products returned by search:", names);

  expect(names.length).toBeGreaterThan(0);

  for (const name of names) {
    expect(name.trim().toLowerCase()).toContain("pliers");
  }
});
