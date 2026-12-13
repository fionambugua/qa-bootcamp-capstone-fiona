import { test, expect } from "@playwright/test";

test("TS-08: Combined category and price filters return matching products", async ({
  request,
}) => {
  const response = await request.get(
    "https://api.practicesoftwaretesting.com/products",
    {
      params: {
        by_category: "01M9Q6NG1PTAN27WQZC5X6GZB4",
        between: "price,10,30",
      },
    },
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(product.category.name).toBe("Pliers");
    expect(product.category.id).toBe("01M9Q6NG1PTAN27WQZC5X6GZB4");
    expect(product.price).toBeGreaterThanOrEqual(10);
    expect(product.price).toBeLessThanOrEqual(30);
  }
});
