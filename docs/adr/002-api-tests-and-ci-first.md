# ADR-002: Bring API tests and CI forward

## Status
Accepted

## Context
The roadmap places CI in Module 4, after API and UI automation. Until then the repository has documents but no running tests.

## Decision
Build a first vertical slice now: one API test (login) running in GitHub Actions on every pull request. Git practices (Module 1) are applied in the same pull request.

## Consequences
- Good: every later test is checked by CI from the start.
- Cost: the workflow starts small. Sharding, caching and tiered gates are still Module 4 work.
- The `BASE_URL` guard, left for Module 4, is needed now.
