# Defects Report — Toolshop Release 2.4

## Summary

No confirmed application defects were identified in the executed test scope.

## Test and Investigation Observations

### 1. Category ID instability

- **Area:** Category filtering and combined category/price filtering
- **Observation:** The Pliers category ID changed in the live API during testing. Hardcoded IDs caused automated tests to return zero products.
- **Impact:** TS-03 and TS-08 failed intermittently because of unstable test data.
- **Classification:** Test automation / test data maintenance issue, not a confirmed application defect.
- **Action taken:** Updated both tests to retrieve the current Pliers category ID dynamically from the categories API.
- **Retest:** Both tests passed, and the complete local suite passed 5/5 tests.

### 2. Unauthenticated user endpoint responses

- **Area:** User session endpoint
- **Observation:** HTTP 401 responses appeared for `/users/me` during the product search test.
- **Impact:** No test failure was caused by these responses.
- **Classification:** Observation requiring further investigation; not a confirmed defect.
- **Recommended action:** Verify whether unauthenticated requests are expected to return HTTP 401.

## Coverage Limitations

The following scenarios were not included in the executed automated suite:
- Price boundary validation (TS-05)
- Name ascending sort (TS-06)
- Price descending sort (TS-07)
- Pagination after filtering (TS-09)

These remain outstanding verification areas.
