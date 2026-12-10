import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/SearchPage";

test("TS-01: Search returns products matching a partial product name", async ({
  page,
}) => {
    test.fixme(
      true,
      "Search results are inconsistent during automated execution; investigation is pending.",
    );
  const searchPage = new SearchPage(page);
  page.on("response", async (response) => {
    const url = new URL(response.url());

    if (
      url.hostname === "api.practicesoftwaretesting.com" &&
      url.pathname === "/products"
    ) {
      console.log("API METHOD:", response.request().method());
      console.log("API URL:", response.url());

      try {
        const body = await response.json();
        console.log(
          "API PRODUCT NAMES:",
          body.data?.map((product: { name: string }) => product.name),
        );
      } catch {
        console.log("Could not read API response body");
      }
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
    expect(name.toLowerCase()).toContain("pliers");
  }
});
