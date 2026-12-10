import { test, expect } from "@playwright/test";

test("TS-04: Price filter returns products within the selected range", async ({
  request,
}) => {
  const response = await request.get(
    "https://api.practicesoftwaretesting.com/products",
    {
      params: {
        between: "price,10,30",
      },
    },
  );

  
  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(product.price).toBeGreaterThanOrEqual(10);
    expect(product.price).toBeLessThanOrEqual(30);
  }
});
