# Tests

All tests live in this folder — never next to source files. Mirror the project structure under `test/<module>/`.

| Path | Runner | Contents |
|---|---|---|
| `test/<module>/unit/*.test.ts` | Vitest | Pure logic, hooks, transforms, data integrity |
| `test/<module>/unit/api-routes/*.test.ts` | Vitest | Route handlers (`// @vitest-environment node` on line 1) |
| `test/<module>/integration/*.test.tsx` | Vitest + Testing Library | Component render tests |
| `test/<module>/e2e/*.spec.ts` + `fixtures.ts` | Playwright | One spec per user flow |

## Rules

- Vitest owns `*.test.*`, Playwright owns `*.spec.ts`. Never mix the extensions.
- Vitest globals are off: import `describe`, `it`, `expect`, `vi` from `"vitest"`.
- `test/setup.ts` only registers the jest-dom matchers and cleans up after each test. Mock modules per file (`@/services/i18n` and `next/image` are mocked per integration test; hook tests mock `next-intl`).
- Integration tests render through `test/home/integration/intl.tsx`, which wraps the real `NextIntlClientProvider` with the real `messages/` so English and Arabic strings can both be asserted.
- Do not re-create `test/setup.ts`, `vitest.config.ts` or `playwright.config.ts` — extend them (add new module `src` paths to `coverage.include`).

## Commands

```bash
npm test               # Vitest, run once
npm run test:watch     # Vitest, watch mode
npm run test:coverage  # Vitest with v8 coverage
npm run test:e2e       # Playwright (starts `npm run dev` when nothing is running)
```

## Modules

- `home` — the marketing homepage (`features/home/`, `components/ui/`, `lib/`, `config/`, `services/i18n/`, `messages/`, `components/motion/`, `hooks/`).
