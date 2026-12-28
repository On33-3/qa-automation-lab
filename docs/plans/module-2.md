# Module 2 plan: API automation (first slice)

## Goal
Show working automation early: a login API test that runs on every pull request against the pinned Juice Shop.

## Deliverables
- Playwright + TypeScript project with lint and type check
- `tests/api/login.spec.ts`: valid and invalid credentials
- `.github/workflows/tests.yml`
- README with a status badge and how to run the tests

## Steps
1. Set up the project and a guard that refuses a non-local `BASE_URL`.
2. Write the login tests. Each test creates its own user.
3. Run them locally against the container.
4. Add the workflow and open the pull request.

## Done when
- `npx playwright test` passes locally and in the pull request checks.
- A wrong `BASE_URL` (non-local host) stops the run before any request.

## Out of scope
Basket and checkout API tests (next slice), UI tests.

## Plan vs. result
Filled in at the end.
