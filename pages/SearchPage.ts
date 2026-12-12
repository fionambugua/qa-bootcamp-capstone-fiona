import { Page, Locator, expect } from "@playwright/test";

export class SearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.productNames = page.locator('[data-test="product-name"]');
  }

  async open() {
    await this.page.goto("/", {
      waitUntil: "domcontentloaded",
    });

    await expect(this.searchInput).toBeVisible();
  }

  async searchFor(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async waitForSearchResults(searchTerm: string) {
    await this.page
      .getByRole("heading", {
        name: `Searched for: ${searchTerm}`,
      })
      .waitFor();

    await expect
      .poll(
        async () => {
          const names = await this.productNames.allTextContents();

          return (
            names.length > 0 &&
            names.every((name) =>
              name.trim().toLowerCase().includes(searchTerm.toLowerCase()),
            )
          );
        },
        { timeout: 10000 },
      )
      .toBe(true);
  }
}
