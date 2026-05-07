# Project Structure

```
/
├── index.html          # Single HTML file — all sections, CDN script tags
├── css/
│   └── style.css       # All styles — CSS custom properties, responsive grid, animations
├── js/
│   ├── data.js         # Exported data arrays: CERTIFICATIONS, ENGAGEMENT_BADGES,
│   │                   # TRAINING_BADGES, PROJECTS, SKILLS
│   └── main.js         # All behaviour: render functions, nav, form validation, particles
├── tests/
│   ├── unit.test.js    # DOM/render unit tests (uses vm + jsdom to load main.js)
│   └── properties.test.js  # Property-based tests (fast-check, imports main.js directly)
├── package.json
└── vitest.config.js
```

## Key Conventions

- All content lives in `js/data.js` as named exports — never hardcode content in `main.js` or `index.html`
- `main.js` render functions accept optional data arguments (fall back to imported constants) — this is required for testability
- HTML sections are empty shells; content is injected by `render*()` functions on `DOMContentLoaded`
- CSS uses custom properties defined in `:root` for all colours, spacing, and transitions — never use raw values
- Responsive breakpoints: mobile-first, with `@media (min-width: 768px)` and `@media (min-width: 1024px)`
- All user-facing strings rendered into the DOM must be passed through `escapeHtml()` to prevent XSS
- External links must have `target="_blank" rel="noopener noreferrer"`
- Interactive elements need `aria-*` attributes; decorative elements get `aria-hidden="true"`
