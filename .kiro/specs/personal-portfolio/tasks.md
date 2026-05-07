# Implementation Plan: Personal Portfolio – Mamadou Gando Diallo

## Overview

Build a static single-page portfolio using vanilla HTML5, CSS3, and JavaScript. No build tools or backend. All content data lives in `js/data.js`; DOM rendering and interactivity live in `js/main.js`. Tests use Vitest + jsdom for unit tests and fast-check for property-based tests.

## Tasks

- [x] 1. Scaffold project structure and CSS design system
  - Create `index.html` shell with all section stubs (`#hero`, `#about`, `#skills`, `#certifications`, `#projects`, `#contact`)
  - Add CDN `<link>` tags for Inter (Google Fonts) and AOS 2.3.4 stylesheet
  - Add CDN `<script>` tags for AOS 2.3.4 and Particles.js 2.0.0 (end-of-body, `defer`)
  - Create `css/style.css` with all CSS custom properties (`--bg-primary`, `--bg-secondary`, `--bg-tertiary`, `--accent: #FF9900`, `--accent-dim`, `--text-primary`, `--text-secondary`, `--border`, `--glow`)
  - Add base reset, `font-family: 'Inter'`, `scroll-behavior: smooth`, and mobile-first breakpoints (768px, 1024px, 1440px)
  - _Requirements: 8.1, 8.2, 8.3, 9.1, 9.2, 10.1, 10.2, 10.3_

- [x] 2. Create content data file
  - Create `js/data.js` with `CERTIFICATIONS` array (4 entries with `id`, `title`, `validity`, `issuer`, `badgeUrl`, `altText`)
  - Add `ENGAGEMENT_BADGES` array (2 entries) and `TRAINING_BADGES` array (8 entries)
  - Add `PROJECTS` array (3 entries covering ai-ml, serverless, solutions-architecture categories)
  - Add `SKILLS` array (6 categories with `category`, `icon`, `items`)
  - _Requirements: 5.4, 5.5, 5.6, 6.1, 6.3, 4.1_

- [x] 3. Implement navigation component
  - [x] 3.1 Build fixed nav HTML and CSS
    - Add `<nav>` with logo text, desktop link list (6 links), and hamburger button to `index.html`
    - Style nav as `position: fixed`, dark background, with `.active` link style using `--accent`
    - Hide hamburger on ≥768px; hide desktop links on <768px
    - _Requirements: 2.1, 2.2, 2.5_

  - [x] 3.2 Implement hamburger toggle and IntersectionObserver in `js/main.js`
    - Write `initHamburger()`: toggle `.open` class on mobile menu, update `aria-expanded`
    - Write `initNavObserver()`: `IntersectionObserver` with `threshold: 0.5` watching each section; on intersect, remove `.active` from all links and add to matching link
    - Call both functions on `DOMContentLoaded`
    - _Requirements: 2.3, 2.4, 2.6_

  - [x] 3.3 Write property test for active nav link (Property 1)
    - **Property 1: Active nav link matches visible section**
    - **Validates: Requirements 2.4**
    - Tag: `// Feature: personal-portfolio, Property 1: active nav link matches visible section`

  - [x] 3.4 Write property test for hamburger toggle (Property 2)
    - **Property 2: Hamburger menu toggle is idempotent per call**
    - **Validates: Requirements 2.6**
    - Tag: `// Feature: personal-portfolio, Property 2: hamburger menu toggle is idempotent per call`

- [x] 4. Implement Hero section
  - Add hero HTML: `<canvas id="particles-canvas">`, dark overlay div, content div with name, title, tagline, and two CTA buttons
  - Style hero as full-viewport-height, layered with `z-index`, single-column on mobile
  - Add CSS `@keyframes` fade-up for `.hero-name` (delay 0.2s), title (0.4s), tagline (0.6s), buttons (0.8s)
  - In `js/main.js`, write `initParticles()` calling `particlesJS('particles-canvas', {...})` with dark config; call on `DOMContentLoaded`
  - Wire CTA buttons: "View Certifications" scrolls to `#certifications`, "Contact Me" scrolls to `#contact`
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 8.4_

- [x] 5. Implement About section
  - Add about HTML: two-column wrapper, graphic div (AWS-themed SVG or styled placeholder), bio text div
  - Add bio text: "I possess a comprehensive understanding of cloud architecture, infrastructure design, and AI/ML services within the AWS ecosystem. My portfolio showcases extensive hands-on experience. I am passionate about cloud technologies."
  - Apply `data-aos="fade-right"` on graphic, `data-aos="fade-left"` on bio; stack to single column on mobile
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 6. Implement Skills section
  - [x] 6.1 Write `renderSkills()` in `js/main.js`
    - Iterate `SKILLS` array; for each entry generate a card with icon, category label, and skill tags
    - Set `data-aos="fade-up"` and `data-aos-delay` incrementing by 100ms per card
    - Inject cards into `#skills .skills-grid`
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [x] 6.2 Write property test for skill card icon presence (Property 3)
    - **Property 3: Every skill card has a visual representation element**
    - **Validates: Requirements 4.2**
    - Tag: `// Feature: personal-portfolio, Property 3: every skill card has a visual representation element`

  - [x] 6.3 Write property test for skill card stagger delays (Property 4)
    - **Property 4: Skill card stagger delays are bounded**
    - **Validates: Requirements 4.4**
    - Tag: `// Feature: personal-portfolio, Property 4: skill card stagger delays are bounded`

- [x] 7. Implement Certifications section
  - [x] 7.1 Write `renderCertifications()` in `js/main.js`
    - Iterate `CERTIFICATIONS`; for each entry generate a card with `<img src=badgeUrl alt=altText onerror="...">`, fallback `<span class="badge-fallback">`, title, validity, issuer
    - `onerror` handler: `this.style.display='none'; this.nextElementSibling.style.display='block'`
    - Apply `data-aos="zoom-in"` with staggered delays; inject into `#certifications .certs-grid`
    - Render `ENGAGEMENT_BADGES` into `.engagement-badges` subsection
    - Render `TRAINING_BADGES` into `.training-badges` subsection
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.9_

  - [x] 7.2 Add cert card hover styles in `css/style.css`
    - `transform: scale(1.04)`, `box-shadow` with `var(--glow)`, `transition: 0.25s ease`
    - _Requirements: 5.7_

  - [x] 7.3 Write property test for certification card rendering (Property 5)
    - **Property 5: Certification card renders all required data**
    - **Validates: Requirements 5.2, 5.3**
    - Tag: `// Feature: personal-portfolio, Property 5: certification card renders all required data`

  - [x] 7.4 Write property test for badge image fallback (Property 6)
    - **Property 6: Badge image fallback on load error**
    - **Validates: Requirements 5.8**
    - Tag: `// Feature: personal-portfolio, Property 6: badge image fallback on load error`

  - [x] 7.5 Write property test for badge alt text (Property 12)
    - **Property 12: All badge images have non-empty descriptive alt text**
    - **Validates: Requirements 9.3**
    - Tag: `// Feature: personal-portfolio, Property 12: all badge images have non-empty descriptive alt text`

- [x] 8. Implement Projects section
  - [x] 8.1 Write `renderProjects()` in `js/main.js`
    - Iterate `PROJECTS`; for each entry generate a card with title, description, technology tag pills
    - If `link` is non-null, add `<a href=link target="_blank" rel="noopener noreferrer">` anchor
    - Apply `data-aos="fade-up"` with staggered delays; inject into `#projects .projects-grid`
    - _Requirements: 6.1, 6.2, 6.3, 6.5_

  - [x] 8.2 Add project card hover styles in `css/style.css`
    - `transform: translateY(-4px)`, border color shift to `var(--accent)`, `transition: 0.25s ease`
    - _Requirements: 6.4_

  - [x] 8.3 Write property test for project card rendering (Property 7)
    - **Property 7: Project card renders all required data**
    - **Validates: Requirements 6.2**
    - Tag: `// Feature: personal-portfolio, Property 7: project card renders all required data`

  - [x] 8.4 Write property test for external project links (Property 8)
    - **Property 8: External project links open in new tab**
    - **Validates: Requirements 6.5**
    - Tag: `// Feature: personal-portfolio, Property 8: external project links open in new tab`

- [x] 9. Implement Contact section and form validation
  - [x] 9.1 Build contact HTML and CSS
    - Two-column layout: form (left) + social links (right); stack on mobile
    - Form fields: `name` (text, required), `email` (email, required), `message` (textarea, required)
    - Add sibling `.error-msg` span after each field; add `.success-message` div (hidden by default)
    - Add LinkedIn and GitHub anchor tags with visible focus indicators
    - _Requirements: 7.1, 7.5, 9.4_

  - [x] 9.2 Write `validateForm(data)` and form submit handler in `js/main.js`
    - `validateForm({ name, email, message })`: returns `errors` object; checks non-empty/non-whitespace for each field; validates email with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
    - Submit handler: `preventDefault`, run `validateForm`, display inline `.error-msg` per field on failure, hide form and show `.success-message` on success
    - _Requirements: 7.2, 7.3, 7.4_

  - [x] 9.3 Write property test for valid form submission (Property 9)
    - **Property 9: Valid form submission shows confirmation**
    - **Validates: Requirements 7.2**
    - Tag: `// Feature: personal-portfolio, Property 9: valid form submission shows confirmation`

  - [x] 9.4 Write property test for empty field errors (Property 10)
    - **Property 10: Empty fields produce field-specific validation errors**
    - **Validates: Requirements 7.3**
    - Tag: `// Feature: personal-portfolio, Property 10: empty fields produce field-specific validation errors`

  - [x] 9.5 Write property test for invalid email error (Property 11)
    - **Property 11: Invalid email format produces email validation error**
    - **Validates: Requirements 7.4**
    - Tag: `// Feature: personal-portfolio, Property 11: invalid email format produces email validation error`

- [x] 10. Checkpoint — wire everything together and verify structure
  - Call `renderSkills()`, `renderCertifications()`, `renderProjects()` inside `DOMContentLoaded` in `js/main.js`
  - Call `AOS.init({ duration: 600, easing: 'ease-out', once: true })` after renders
  - Verify all sections are present and linked from nav; verify CTA buttons scroll correctly
  - Ensure all tests pass, ask the user if questions arise.
  - _Requirements: 1.5, 1.6, 2.3, 10.4_

- [x] 11. Set up test infrastructure and write unit tests
  - [x] 11.1 Create `package.json` with Vitest, jsdom, and fast-check dev dependencies
    - Add `"test"` script: `vitest --run`
    - Configure `vitest.config.js` with `environment: 'jsdom'`
    - _Requirements: 10.1_

  - [x] 11.2 Write unit tests in `tests/unit.test.js`
    - Hero section is first visible element in DOM
    - Nav contains exactly 6 links (Hero, About, Skills, Certifications, Projects, Contact)
    - Nav element has `position: fixed` in computed styles
    - About section contains the specified bio text
    - Skills section renders all 6 category cards
    - Certifications section renders exactly 4 main certification cards
    - Engagement badges subsection contains exactly 2 entries
    - Projects section renders at least 3 project cards
    - Projects data contains at least one entry per category (ai-ml, serverless, solutions-architecture)
    - Contact form contains name, email, and message fields
    - LinkedIn and GitHub links exist in the contact section
    - `--accent` CSS variable equals `#FF9900`
    - `--bg-primary` CSS variable has luminance below 15%
    - Color contrast ratio between `#f0f0f0` and `#0a0a0a` is ≥ 4.5:1
    - Script tags for AOS and Particles.js reference CDN URLs
    - Particles canvas element exists inside the hero section
    - _Requirements: 1.1, 2.2, 3.2, 4.1, 5.1, 5.5, 6.1, 7.1, 7.5, 8.1, 8.2, 8.3_

- [x] 12. Write property-based tests in `tests/properties.test.js`
  - Set up fast-check import; each test runs minimum 100 iterations
  - Implement property tests for Properties 1–12 as sub-tasks 3.3, 3.4, 6.2, 6.3, 7.3, 7.4, 7.5, 8.3, 8.4, 9.3, 9.4, 9.5 (already listed above)
  - Ensure each test carries the correct tag comment
  - _Requirements: 2.4, 2.6, 4.2, 4.4, 5.2, 5.3, 5.8, 6.2, 6.5, 7.2, 7.3, 7.4, 9.3_

- [x] 13. Final checkpoint — all tests pass
  - Run `npm test` and confirm all unit and property tests pass
  - Verify no horizontal overflow at 320px, 768px, 1024px, 1440px viewport widths
  - Confirm badge fallback renders when `onerror` fires
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- `validateForm` is a pure function — export it from `main.js` to make it directly testable
- Render functions (`renderSkills`, `renderCertifications`, `renderProjects`) should also be exported for unit and property test access
- Property tests are co-located logically with their implementation tasks to catch regressions early
