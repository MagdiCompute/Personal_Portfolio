# Tech Stack

## Runtime
- Vanilla JavaScript (ES modules, `"type": "module"`)
- No framework — plain HTML/CSS/JS

## Libraries (CDN, no npm install)
- [AOS 2.3.4](https://cdn.jsdelivr.net/npm/aos@2.3.4/) — scroll animations
- [Particles.js 2.0.0](https://cdn.jsdelivr.net/npm/particles.js@2.0.0/) — hero background
- [Inter](https://fonts.google.com/specimen/Inter) — Google Fonts

## Dev Dependencies (npm)
- `vitest ^1.6.0` — test runner
- `jsdom ^24.0.0` — DOM environment for tests
- `fast-check ^3.19.0` — property-based testing
- `@vitest/coverage-v8 ^1.6.0` — coverage

## Commands
```bash
npm test          # run all tests once (vitest --run)
```

## Test Environment
- vitest configured with `environment: 'jsdom'`
- Unit tests use `vm` module to evaluate JS files in a jsdom context (strips ES module syntax at runtime)
- Property tests import render functions directly via ES module imports
- Always use `--run` flag (never watch mode) when running tests programmatically
