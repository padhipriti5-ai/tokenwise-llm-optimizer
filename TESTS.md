# TESTS

## 1. Cost Engine Tests

**Test file:** `src/utils/costEngine.test.ts`

Total: 8 tests passed.

### Cost Calculation Tests
- Calculates normal input and output token cost.
- Applies cached input pricing.
- Applies batch discount.
- Prevents double-discounting overlapping tokens.
- Handles invalid negative and NaN values safely.

### Savings Tests
- Calculates monthly and annual savings.
- Returns zero cost for zero requests.
- Does not apply caching when cached pricing is unavailable.

## 2. Model Recommendation Tests

**Test file:** `src/utils/modelRecommendations.test.ts`

Total: 4 tests passed.

- Recommends flagship-tier models for frontier quality.
- Excludes small-tier models for good-enough quality.
- Includes all model tiers for cheapest-that-works quality.
- Compares models across providers and returns the three lowest-cost eligible options.

## 3. LLM Workload Validation Tests

**Test file:** `server/src/utils/workloadValidation.test.ts`

Total: 2 tests passed.

- Accepts a valid LLM-generated workload response.
- Rejects invalid workload values.

## 4. Build Verification

- Frontend production build: Successful.
- Backend TypeScript build: Successful.
- TypeScript compilation: Successful.

## 5. Test Summary

| Test Suite | Passed | Failed |
|---|---:|---:|
| Cost Engine | 8 | 0 |
| Model Recommendations | 4 | 0 |
| LLM Validation | 2 | 0 |
| **Total** | **14** | **0** |

All 14 automated tests passed on December 23, 2026.

## 6. Testing Commands

Run all frontend and backend tests from the project root:

```bash
npx vitest run 