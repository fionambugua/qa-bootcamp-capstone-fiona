# AI Usage Log — Toolshop Release 2.4

## How AI Was Used

AI assistance was used during the capstone for:

- Explaining and debugging Playwright test failures.
- Reviewing API responses and investigating category filter failures.
- Identifying that hardcoded category IDs were unstable.
- Suggesting dynamic category ID lookup for TS-03 and TS-08.
- Supporting the preparation and review of project documentation.
- Structuring the release recommendation and handover preparation.

## Human Review and Validation

I remained responsible for the testing decisions and verification.

I:
- Ran the API requests and inspected the returned category data.
- Reviewed suggested code changes before applying them.
- Executed individual tests after updating them.
- Ran the complete local test suite and confirmed that all 5 tests passed.
- Reviewed the test results and documented outstanding risks.

## Example of Critical Evaluation

Initially, the category filter tests used hardcoded category IDs. Updating these IDs repeatedly did not provide a reliable long-term solution because the live API category IDs kept changing.

After investigating the API responses, I used dynamic category lookup by category name instead. I then ran TS-03, TS-08, and the full test suite to verify the changes.

## Limitations and Responsible Use

AI suggestions were treated as assistance rather than automatically accepted answers. Test output and API responses were used to validate changes.

The final CI result still needs to be checked after the latest updates. AI assistance does not replace independent testing or release approval.
