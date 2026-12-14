import { test, expect } from "@playwright/test";

test("TS-03: Category filter returns products belonging to the selected category", async ({
  request,
}) => {
  const categoriesResponse = await request.get(
    "https://api.practicesoftwaretesting.com/categories",
  );

  expect(categoriesResponse.status()).toBe(200);

  const categories = await categoriesResponse.json();

  const pliersCategory = categories.find(
    (category: { id: string; name: string }) =>
      category.name === "Pliers",
  );

  expect(pliersCategory).toBeTruthy();

  const response = await request.get(
    "https://api.practicesoftwaretesting.com/products",
    {
      params: {
        by_category: pliersCategory.id,
      },
    },
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(product.category.name).toBe("Pliers");
    expect(product.category.id).toBe(pliersCategory.id);
  }
});