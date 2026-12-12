import { test, expect } from "@playwright/test";

test("TS-03: Category filter returns products belonging to the selected category", async ({
  request,
}) => {
  const response = await request.get(
    "https://api.practicesoftwaretesting.com/products",
    {
      params: {
        by_category: "01M9H6DBN186NM1Z6CD1BXJGRY",
      },
    },
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(product.category.name).toBe("Pliers");
    expect(product.category.id).toBe("01M9H6DBN186NM1Z6CD1BXJGRY");
  }
});
