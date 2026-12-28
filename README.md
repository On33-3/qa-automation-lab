# qa-automation-lab

[![tests](https://github.com/On33-3/qa-automation-lab/actions/workflows/tests.yml/badge.svg)](https://github.com/On33-3/qa-automation-lab/actions/workflows/tests.yml)

QA lab on [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/), running locally in Docker.

## What is tested today

| Area | Tests |
|------|-------|
| Login API | valid credentials and wrong password |

Each test registers its own user, so tests can run in parallel. The run stops if `BASE_URL` is not a local host.

## Run it

Requires Docker and Node 22 or newer.

```bash
docker compose up -d
npm ci
npm test
```

## Decisions

- [Test strategy](docs/test-strategy.md): what is tested first and why
- [Decision records](docs/adr/)
- [Roadmap](ROADMAP.md)
