
# Toolshop Release 2.4 — Test Plan

## 1. Scope

This plan covers testing the product discovery features described in the Toolshop Release 2.4 brief:

- Search for products by name.
- Filter products by category.
- Filter products by price range.
- Sort products by name.
- Sort products by price.
- Check that results are accurate, quick and easy for shoppers to understand.
- Check pagination when filters or sorting are applied.

Testing will cover the UI and the documented API where the API supports the behaviour.

## 2. Exclusions

| Excluded area | Reason |
|---|---|
| User registration and login | Not part of the Release 2.4 brief. |
| Shopping cart and checkout | Not part of the product search, filter and sort feature. |
| Payment processing | Outside the stated feature scope. |
| Creating, editing or deleting products | No source code or product-management access; not part of this brief. |
| Backend code changes | QA is testing the available live site and API, not changing the product. |
| Unrelated website features | Limited time should be spent on the release requirements and their risks. |


## 3. Assumptions

The following behaviours are confirmed by the product owner:

- Search is case-insensitive.
- Search matches partial product names anywhere in the name.
- An empty search displays the full catalogue.
- Leading and trailing spaces are ignored.
- Special characters are treated as plain text and must not break the page.
- Price range boundaries are inclusive.
- Search, category and price filters can be combined.
- Sorting applies to all results, not just the visible page.
- No-result searches display a clear message, never a blank page.
- Search and filtering should respond within approximately 2 seconds under normal conditions.

The following behaviours remain assumptions because the product owner has not decided them:

- Equal-price products should have a consistent order. The exact tie-breaking rule is not specified.
- Category multi-selection behaviour is not confirmed.
- Behaviour when the minimum price exceeds the maximum price is not confirmed.
- Maximum search length is not specified.
- Mobile and accessibility requirements are not defined for this release.
- API support for product-name search remains unverified because no name-search parameter was identified in the API documentation explored.


## 4. Risks

Likelihood and impact are QA estimates based on the feature brief and exploration. They should be reviewed when the product owner responds.

| Risk | Likelihood | Impact | Why it matters | Test idea |
|---|---|---|---|---|
| Search returns irrelevant or incomplete products | High | High | Shoppers may not find the product they need. | Search using a known product name and inspect relevance. |
| Price filter returns products outside the selected range | Medium | High | Shoppers may see products that do not meet their budget. | Apply a price range and verify returned prices, including boundaries. |
| Category filter returns products from the wrong category | Medium | High | Shoppers may be shown irrelevant products. | Select a category and verify the category of returned products. |
| Combined filters produce incorrect results | Medium | High | Shoppers may receive results that do not satisfy all selected criteria. | Combine category and price filters and verify both conditions. |
| Sorting displays products in the wrong order | Medium | Medium | Shoppers may struggle to compare products. | Check ascending and descending name and price order. |
| Pagination omits or repeats products | Medium | Medium | Shoppers may miss products or see duplicates. | Compare products across pages after applying a filter. |
| Search or filtering is too slow | Medium | Medium | Slow results may frustrate shoppers. | Observe response behaviour and record timings for representative searches. |

## 5. Scenarios

Expected-result sources:
- **Brief:** the Release 2.4 feature brief.
- **API documentation:** the documented GET /products parameters.
- **Assumption:** an expected behaviour that still needs product-owner confirmation.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS-01 | Search using a valid product name | Open the product page; enter a known product name; submit the search. | Results are relevant to the entered product name. | Brief; partial-match behaviour is an assumption pending confirmation. | UI | Yes |
| TS-02 | Search using a name with no matching product | Enter a deliberately unmatched search term and submit. | A clear empty state is shown; unrelated products are not presented as matches. | Assumption pending product-owner confirmation. | UI | No — confirm the expected empty-state behaviour first. |
| TS-03 | Filter products by category | Select a category and inspect the returned products. | Every returned product belongs to the selected category. | Brief; API documentation describes the `by_category` parameter. | UI/API | No — initially keep manual until a stable category and test data are selected. |
| TS-04 | Filter products within a price range | Send GET /products with `between=price,10,30`; inspect returned product prices. | Returned products have prices within the selected range. | API documentation; inclusive boundaries are an assumption. | API | Yes |
| TS-05 | Include products at price boundaries | Apply a price range where available products have prices equal to the minimum or maximum. | Products exactly at either boundary are included. | Assumption pending product-owner confirmation. | API | No — confirm boundary rules and suitable test data first. |
| TS-06 | Sort products by name ascending | Select name ascending sort and inspect the order. | Product names appear in ascending alphabetical order. | Brief; API documentation supports `sort=name,asc`. | UI/API | No — lower priority than the selected automation cases. |
| TS-07 | Sort products by price descending | Select price descending sort and inspect the order. | Product prices appear from highest to lowest. | Brief; API documentation supports `sort=price,desc`. | UI/API | No — lower priority than the selected automation cases. |
| TS-08 | Combine category and price filters | Select a category and apply a price range; inspect the results. | Every result belongs to the selected category and is within the selected price range. | Assumption; API documentation describes the individual filter parameters. | UI/API | No — confirm combined-filter behaviour and data first. |
| TS-09 | Navigate through filtered results | Apply a filter; move through the available result pages; compare product IDs across pages. | Products remain consistent with the filter, with no missing or repeated products across pages. | API documentation describes pagination; no-duplicates expectation is an assumption. | API | No — exploratory check first. |

**Exploration evidence already collected:** the API price-filter request using `between=price,10,30` returned HTTP 200. The prices inspected on the returned page were within the requested range. The response showed `per_page: 9`, `total: 22` and `last_page: 3` at the time of that check. These values are observations, not fixed test expectations; the catalogue can change.

**API search note:** the documented GET /products parameters explored included `by_brand`, `by_category`, `is_rental`, `between`, `sort` and `page`. No product-name search parameter was identified. API search support therefore remains unverified and should be raised with the product owner or API team.

## 6. Test data and environment

**Environment**
- Toolshop live website, used as the stand-in for Release 2.4.
- Toolshop API and its available API documentation.
- Browser for UI checks.
- API client or browser-based API documentation for API checks.

**Test data**
- A product name observed in the live catalogue for positive search testing.
- A search term that does not match a product for negative search testing.
- A category currently available in the catalogue.
- Price range 10–30 for the price-filter check already explored.
- Products with prices at or near range boundaries, if available.
- Products with different names and prices for sorting checks.

Do not hard-code product IDs or catalogue counts. Record the product names, IDs and prices observed during each execution as evidence, and refresh the data if the catalogue changes.

## 7. Release criteria

**Recommend SHIP when:**
- The in-scope search, category filter, price filter and sorting behaviours meet their agreed expected results.
- No open critical or high-impact defects remain in the core product-discovery flows.
- API responses return the correct products for the tested filters and sorting options.
- Results are understandable to shoppers.
- Test evidence is recorded and the product owner has clarified important open questions.

**Recommend HOLD when:**
- Search regularly returns irrelevant or missing products.
- Price or category filters return products that do not meet the selected criteria.
- Sorting produces an incorrect order.
- A critical or high-impact defect blocks a core product-discovery flow.
- There is insufficient evidence to assess a major release risk.

**Recommend SHIP WITH KNOWN RISKS when:**
- Core product-discovery flows work and no critical defect remains.
- Remaining defects are limited in impact, documented with evidence, and explicitly accepted by the product owner.
- Any untested or uncertain behaviour is clearly disclosed in the release recommendation.

**Release limitation:** this recommendation is based on testing the live Toolshop site and API as a stand-in for Release 2.4. It is conditional on the live environment matching the release candidate. If that cannot be confirmed, the recommendation must state this limitation.

## 8. Execution Results

The following results reflect testing and automation completed during the QA exercise. Results are based on the Toolshop live website and API at the time of execution.

| ID | Execution method | Result | Evidence / observation |
|---|---|---|---|
| TS-01 | Playwright UI | passed | Automated search returned consistent product results. No confirmed product defect has been established. |
| TS-02 | Manual UI | Passed | Searching for `zzqproduct999` displayed `0 products found for 'zzqproduct999'` and `There are no products found.` |
| TS-03 | Playwright API | Passed | Category-filter test returned products belonging to the selected Pliers category. |
| TS-04 | Playwright API | Passed | Price-filter test returned products within the selected 10–30 range. |
| TS-05 | Not executed | Pending | Boundary values still require suitable test data and execution. |
| TS-06 | Not executed | Pending | Name ascending sort requires execution. |
| TS-07 | Not executed | Pending | Price descending sort requires execution. |
| TS-08 | Playwright API | Passed | Combined category and price filters returned products belonging to Pliers and within the 10–30 price range. |
| TS-09 | Not executed | Pending | Pagination after filtering requires exploratory testing. |

### Automation notes

- TS-03, TS-04 and TS-08 have automated API coverage.
- TS-01 passed
- TS-02 has been manually verified; UI automation remains to be completed.
- The remaining scenarios require execution before final release confidence can be assessed.

### Execution limitations

Test results reflect the live website and API at the time of execution. Product catalogue contents, prices and identifiers may change. The automated tests should therefore validate expected behaviour rather than depend on fixed catalogue counts.