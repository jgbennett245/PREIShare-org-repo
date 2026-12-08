# ---
# docs/ci/ci-scripts-notes.md (scaffold — fill with YOUR real commands)

# CI scripts notes — PREIshare dashboard

## Package manager
- CI uses: npm   # change if inventory says pnpm or yarn
- Lockfile present: package-lock.json

## Scripts CI calls (must match package.json and pr-ci.yml)
| CI step    | package.json script | Exact local command        | Purpose                          |
|------------|---------------------|----------------------------|----------------------------------|
| Install    | (npm ci)            | npm ci                     | Clean install from lockfile      |
| Typecheck  | typecheck           | npm run typecheck          | TypeScript without emit          |
| Build      | build               | npm run build              | Production build                 |
| Lint       | lint                | npm run lint               | Style and common bug checks      |
| Test       | test                | npm run test               | Automated unit/simple tests      |

## package.json script entries (only if you added or stabilized any)
```json
{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "vite build",
    "lint": "eslint .",
    "test": "vitest run"
  }
}
```
Replace each command with what your inventory actually found. Prefer `vitest run` (or equivalent non-watch mode) in CI so the job exits.

## Intentional gaps
- No full browser end-to-end suite in PR CI yet (keep human/manual or later sprint).
- Secrets and production deploys are out of scope for this workflow.

## How to reproduce a CI failure locally
1. git checkout the PR branch
2. npm ci
3. npm run typecheck && npm run build && npm run lint && npm run test
4. Fix until all four pass, then push again