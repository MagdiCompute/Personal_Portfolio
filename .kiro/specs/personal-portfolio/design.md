# Design Document: Personal Portfolio – Mamadou Gando Diallo

## Overview

A static, single-page personal portfolio website built with vanilla HTML5, CSS3, and JavaScript. The site targets recruiters, collaborators, and clients who want to quickly assess Mamadou's cloud and AI/ML expertise. It uses a dark theme with AWS Orange (#FF9900) accents, smooth scroll-triggered animations via AOS, and a Particles.js hero background.

No build tools, no backend, no framework. The prototype ships as a small set of static files deployable to GitHub Pages, Vercel, or Netlify with zero configuration.

### Design Goals

- Immediate visual impact: hero loads in under 3 seconds, above-the-fold content is striking
- Credential credibility: official Credly badge images displayed prominently
- Mobile-first: every layout decision starts at 320px and scales up
- Maintainability: all content data lives in a single JS data file, not scattered through HTML

---

## Architecture

The site is a static multi-file structure (no bundler required):

```
personal-portfolio/
├── index.html          # Single HTML shell, all sections present
├── css/
│   └── style.css       # All styles, CSS custom properties for theming
├── js/
│   ├── data.js         # All content data (certs, projects, skills)
│   └── main.js         # DOM manipulation, nav, form validation, particles init
└── assets/
    └── (optional local images / favicon)
```

### Dependency Loading Strategy

All third-party libraries load from CDN with `defer` or at end-of-body to avoid render blocking:

| Library | Version | Purpose | CDN |
|---|---|---|---|
| AOS | 2.3.4 | Scroll-triggered animations | jsDelivr |
| Particles.js | 2.0.0 | Hero ambient background | jsDelivr |

No npm, no webpack, no transpilation. The site works by opening `index.html` directly in a browser.

### Deployment

The repo root (or a `/docs` folder) is pointed at GitHub Pages, or the directory is dropped into Vercel/Netlify. No build step required.

---

## Components and Interfaces

### Navigation Component

Fixed `<nav>` at the top of the viewport. Contains:
- Logo/name text (left)
- Desktop link list (right): Hero · About · Skills · Certifications · Projects · Contact
- Hamburger button (hidden on desktop, visible ≤768px)
- Mobile dropdown menu (full-width, toggled by hamburger)

Active-link highlighting is driven by an `IntersectionObserver` watching each section. When a section enters the viewport at ≥50% visibility, the corresponding nav link receives the `.active` class.

Smooth scrolling is handled by `scroll-behavior: smooth` on `html` plus `scrollIntoView({ behavior: 'smooth' })` for programmatic calls.

### Hero Section Component

Full-viewport-height `<section id="hero">`. Layers (bottom to top):
1. `<canvas id="particles-canvas">` — Particles.js renders here
2. Dark overlay `div` — reduces particle brightness for text legibility
3. Content `div` — name, title, tagline, two CTA buttons

Name animation: CSS `@keyframes` fade-up triggered on `.hero-name` with `animation-delay: 0.2s`. Title and tagline follow with increasing delays (0.4s, 0.6s). Buttons appear at 0.8s.

### About Section Component

Two-column layout on desktop (graphic left, bio right), single-column on mobile. The graphic is an AWS-themed SVG icon or a styled placeholder div with an AWS logo. AOS `fade-right` on the graphic, `fade-left` on the bio text.

### Skills Section Component

Grid of skill category cards. Each card has an icon (emoji or SVG), a category label, and a list of specific skills as tags. AWS is visually prominent via an orange border or badge. AOS `fade-up` with staggered `data-aos-delay` increments of 100ms per card.

### Certifications Section Component

Three subsections:
1. **Main Certifications** — 4 cards in a responsive grid (2×2 on desktop, 1-col on mobile)
2. **Engagement Badges** — 2 smaller cards
3. **Training Badges** — 8 compact badge entries

Each `CertificationCard` contains:
- `<img>` with Credly URL as `src` and descriptive `alt` text
- `onerror` handler that hides the image and shows a fallback `<span>` with the cert title
- Title, validity period, issuer label

Hover effect: CSS `transform: scale(1.04)` + `box-shadow` with orange glow, `transition: 0.25s ease`.

AOS `zoom-in` with staggered delays on each card.

### Projects Section Component

Grid of project cards (3-col desktop, 1-col mobile). Each card:
- Project title
- Description paragraph
- Technology tag list (pill badges)
- Optional external link (opens `target="_blank" rel="noopener noreferrer"`)

Hover: `translateY(-4px)` lift + border color shift to orange.

### Contact Section Component

Two-column layout: form (left) + social links (right), stacks on mobile.

Form fields: `name` (text), `email` (email), `message` (textarea). All marked `required`.

Validation logic (in `main.js`):
- On submit, prevent default
- Check each field for empty/whitespace → show inline `.error-msg` span
- Validate email with regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- If all valid → hide form, show `.success-message` div

Social links: LinkedIn and GitHub as icon+text anchor tags.

---

## Data Models

All content is defined in `js/data.js` as exported constants (or plain `const` globals for no-module simplicity).

### Certification

```js
const CERTIFICATIONS = [
  {
    id: "ml-engineer-associate",
    title: "AWS Certified Machine Learning Engineer – Associate",
    validity: "Dec 2025 – Dec 2028",
    issuer: "Amazon Web Services",
    badgeUrl: "https://images.credly.com/images/1a634b4e-3d6b-4a74-b118-c0dcb429e8d2/image.png",
    altText: "AWS Certified Machine Learning Engineer – Associate badge"
  },
  {
    id: "ai-practitioner",
    title: "AWS Certified AI Practitioner",
    validity: "Feb 2025 – Dec 2028",
    issuer: "Amazon Web Services",
    badgeUrl: "https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png",
    altText: "AWS Certified AI Practitioner badge"
  },
  {
    id: "solutions-architect-associate",
    title: "AWS Certified Solutions Architect – Associate",
    validity: "Aug 2024 – Aug 2027",
    issuer: "Amazon Web Services",
    badgeUrl: "https://images.credly.com/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png",
    altText: "AWS Certified Solutions Architect – Associate badge"
  },
  {
    id: "cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    validity: "Aug 2022 – Dec 2028",
    issuer: "Amazon Web Services",
    badgeUrl: "https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png",
    altText: "AWS Certified Cloud Practitioner badge"
  }
];
```

### EngagementBadge

```js
const ENGAGEMENT_BADGES = [
  {
    id: "ai-practitioner-early-adopter",
    title: "AWS Certified AI Practitioner Early Adopter",
    date: "Feb 2025"
  },
  {
    id: "restart-graduate",
    title: "AWS re/Start Graduate",
    date: "Jul 2022"
  }
];
```

### Project

```js
const PROJECTS = [
  {
    id: "ml-pipeline",
    title: "Serverless ML Inference Pipeline",
    description: "End-to-end ML inference pipeline using AWS Lambda, SageMaker endpoints, and API Gateway. Processes real-time prediction requests with sub-100ms latency.",
    tags: ["AWS Lambda", "SageMaker", "API Gateway", "Python"],
    category: "ai-ml",
    link: null
  },
  {
    id: "serverless-api",
    title: "Event-Driven Serverless API",
    description: "Fully serverless REST API built with AWS Lambda, DynamoDB, and EventBridge. Auto-scales to zero cost when idle.",
    tags: ["AWS Lambda", "DynamoDB", "EventBridge", "SAM"],
    category: "serverless",
    link: null
  },
  {
    id: "multi-region-arch",
    title: "Multi-Region Solutions Architecture",
    description: "Highly available multi-region architecture using Route 53 failover, RDS Multi-AZ, and CloudFront for global content delivery.",
    tags: ["Route 53", "RDS", "CloudFront", "VPC"],
    category: "solutions-architecture",
    link: null
  }
];
```

### Skill

```js
const SKILLS = [
  { category: "Cloud Architecture", icon: "☁️", items: ["VPC", "Route 53", "CloudFront", "Load Balancing"] },
  { category: "AI/ML Services",     icon: "🤖", items: ["SageMaker", "Bedrock", "Rekognition", "Comprehend"] },
  { category: "Serverless",         icon: "⚡", items: ["Lambda", "API Gateway", "EventBridge", "Step Functions"] },
  { category: "Databases",          icon: "🗄️", items: ["DynamoDB", "RDS", "Aurora", "ElastiCache"] },
  { category: "Infrastructure",     icon: "🏗️", items: ["CloudFormation", "CDK", "Terraform", "SAM"] },
  { category: "Solutions Arch.",    icon: "📐", items: ["Well-Architected", "Cost Optimization", "Security", "Reliability"] }
];
```

### ContactFormState (runtime, not persisted)

```js
// Managed in main.js, not data.js
{
  name: string,
  email: string,
  message: string,
  errors: { name?: string, email?: string, message?: string },
  submitted: boolean
}
```

---

## Visual Design System

### Color Tokens (CSS Custom Properties)

```css
:root {
  --bg-primary:    #0a0a0a;   /* near-black page background */
  --bg-secondary:  #111111;   /* card/section backgrounds */
  --bg-tertiary:   #1a1a1a;   /* elevated surfaces */
  --accent:        #FF9900;   /* AWS Orange – CTAs, borders, highlights */
  --accent-dim:    #cc7a00;   /* hover state for accent */
  --text-primary:  #f0f0f0;   /* body text */
  --text-secondary:#a0a0a0;   /* muted labels */
  --border:        #2a2a2a;   /* subtle dividers */
  --glow:          rgba(255, 153, 0, 0.3); /* orange glow for hover effects */
}
```

### Typography

- Font: `Inter` (Google Fonts CDN) for all text
- Fallback: `system-ui, -apple-system, sans-serif`
- Scale: `clamp()` for fluid sizing (e.g., hero name: `clamp(2.5rem, 6vw, 5rem)`)

### Breakpoints

```css
/* Mobile-first */
/* base: 320px+ */
@media (min-width: 768px)  { /* tablet */ }
@media (min-width: 1024px) { /* desktop */ }
@media (min-width: 1440px) { /* wide */ }
```

### Animation Timing

- AOS default duration: 600ms, easing: `ease-out`
- Stagger delay: 100ms per item
- Hero text: CSS keyframes, 0.2s–0.8s staggered delays
- Hover transitions: 0.25s ease

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

**Property Reflection:** After reviewing all testable criteria, several overlap. Criteria 5.2 and 5.3 both test certification card rendering — they are combined into one comprehensive card-rendering property. Criteria 7.3 and 7.4 both test form validation error display — they are kept separate because they test distinct validation paths (empty fields vs. malformed email). Criteria 9.3 (alt text) and 5.2 (badge image src) are kept separate as they test different attributes. All remaining properties provide unique validation value.

---

### Property 1: Active nav link matches visible section

*For any* section on the page, when that section enters the viewport (≥50% visibility), the navigation link corresponding to that section should receive the `.active` class, and no other nav link should be active simultaneously.

**Validates: Requirements 2.4**

---

### Property 2: Hamburger menu toggle is idempotent per call

*For any* initial state of the mobile menu (open or closed), calling the toggle function once should flip the state, and calling it twice should return to the original state (round-trip idempotence).

**Validates: Requirements 2.6**

---

### Property 3: Every skill card has a visual representation element

*For any* skill category in the SKILLS data array, the rendered skill card should contain at least one icon or visual indicator element (non-empty icon field rendered into the DOM).

**Validates: Requirements 4.2**

---

### Property 4: Skill card stagger delays are bounded

*For any* list of rendered skill cards, the `data-aos-delay` attribute on each consecutive card should differ by no more than 100ms from the previous card's delay.

**Validates: Requirements 4.4**

---

### Property 5: Certification card renders all required data

*For any* certification object in the CERTIFICATIONS array, the rendered HTML card should contain: (a) an `<img>` element whose `src` matches the certification's `badgeUrl`, (b) the certification `title` text, (c) the `validity` period text, and (d) the issuer name "Amazon Web Services".

**Validates: Requirements 5.2, 5.3**

---

### Property 6: Badge image fallback on load error

*For any* certification card, when the badge `<img>` element fires an `onerror` event, the fallback text element should become visible and the broken image should be hidden.

**Validates: Requirements 5.8**

---

### Property 7: Project card renders all required data

*For any* project object in the PROJECTS array, the rendered HTML card should contain: (a) the project `title`, (b) the `description` text, and (c) at least one technology tag element.

**Validates: Requirements 6.2**

---

### Property 8: External project links open in new tab

*For any* project object whose `link` field is non-null, the rendered anchor element should have `target="_blank"` and `rel="noopener noreferrer"`.

**Validates: Requirements 6.5**

---

### Property 9: Valid form submission shows confirmation

*For any* form submission where name, email (valid format), and message are all non-empty non-whitespace strings, the form validation function should return no errors and the success state should be triggered.

**Validates: Requirements 7.2**

---

### Property 10: Empty fields produce field-specific validation errors

*For any* combination of empty or whitespace-only form fields (name, email, message), the validation function should return an error entry for each empty field and no error for fields that are populated.

**Validates: Requirements 7.3**

---

### Property 11: Invalid email format produces email validation error

*For any* string that does not match the pattern `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, submitting it as the email field value should produce an email validation error regardless of whether other fields are valid.

**Validates: Requirements 7.4**

---

### Property 12: All badge images have non-empty descriptive alt text

*For any* certification in the CERTIFICATIONS array, the rendered `<img>` element should have a non-empty `alt` attribute that contains the certification title text.

**Validates: Requirements 9.3**

---

## Error Handling

### Badge Image Load Failure

Each `<img>` for a certification badge has an inline `onerror` handler:

```html
<img src="..." alt="..." onerror="this.style.display='none'; this.nextElementSibling.style.display='block'">
<span class="badge-fallback" style="display:none">AWS Certified Machine Learning Engineer – Associate</span>
```

This ensures the cert title is always visible even if Credly is unreachable.

### Contact Form Validation Errors

Validation runs client-side on submit. Each field has a sibling `.error-msg` span that is shown/hidden by the validator. Errors are cleared on re-submit attempt. No server errors are possible since the form is static (no actual submission endpoint in the prototype — the success state is shown immediately after client-side validation passes).

### CDN Dependency Failure

If AOS or Particles.js fail to load from CDN, the page degrades gracefully:
- AOS: elements are visible by default (no `opacity:0` without JS); animations simply don't trigger
- Particles.js: the hero canvas stays empty; the dark overlay and text remain fully readable
- Both libraries are loaded with `defer` so they never block rendering

### Missing Data

The `renderCertifications()`, `renderProjects()`, and `renderSkills()` functions in `main.js` iterate over their respective data arrays. If an array is empty, the section renders an empty container — no JS errors are thrown.

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are required. Unit tests cover specific examples, DOM structure, and integration points. Property tests verify universal behaviors across generated inputs.

### Unit Tests (specific examples and integration)

Use a lightweight test runner (e.g., Vitest or Jest with jsdom) for DOM-based tests:

- Hero section is the first visible element in the DOM
- Nav contains exactly 6 links: Hero, About, Skills, Certifications, Projects, Contact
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

### Property-Based Tests

Use **fast-check** (JavaScript PBT library) for property tests. Each test runs a minimum of **100 iterations**.

Tag format: `// Feature: personal-portfolio, Property {N}: {property_text}`

**Property 1 — Active nav link matches visible section**
Generate: random section IDs from the known set. Simulate IntersectionObserver callback with that section. Assert: only the matching nav link has `.active`, all others do not.
`// Feature: personal-portfolio, Property 1: active nav link matches visible section`

**Property 2 — Hamburger menu toggle round-trip**
Generate: random initial boolean state (open/closed). Call toggle once, assert state flipped. Call toggle again, assert state returned to original.
`// Feature: personal-portfolio, Property 2: hamburger menu toggle is idempotent per call`

**Property 3 — Every skill card has a visual representation element**
Generate: random subsets of the SKILLS array. Render them. Assert each rendered card contains a non-empty icon element.
`// Feature: personal-portfolio, Property 3: every skill card has a visual representation element`

**Property 4 — Skill card stagger delays are bounded**
Generate: random-length lists of skill cards (1–20 items). Render with stagger logic. Assert consecutive `data-aos-delay` values differ by ≤ 100.
`// Feature: personal-portfolio, Property 4: skill card stagger delays are bounded`

**Property 5 — Certification card renders all required data**
Generate: random certification objects (valid shape). Render each. Assert img src, title, validity, and issuer are all present in the output HTML.
`// Feature: personal-portfolio, Property 5: certification card renders all required data`

**Property 6 — Badge image fallback on load error**
Generate: random certification objects. Render card. Fire onerror on the img. Assert fallback span is visible and img is hidden.
`// Feature: personal-portfolio, Property 6: badge image fallback on load error`

**Property 7 — Project card renders all required data**
Generate: random project objects (valid shape). Render each. Assert title, description, and at least one tag are present.
`// Feature: personal-portfolio, Property 7: project card renders all required data`

**Property 8 — External project links open in new tab**
Generate: random project objects where link is a non-null URL string. Render. Assert anchor has `target="_blank"` and `rel` contains `noopener`.
`// Feature: personal-portfolio, Property 8: external project links open in new tab`

**Property 9 — Valid form submission shows confirmation**
Generate: random non-empty, non-whitespace strings for name, message, and valid email strings. Run validator. Assert zero errors returned.
`// Feature: personal-portfolio, Property 9: valid form submission shows confirmation`

**Property 10 — Empty fields produce field-specific validation errors**
Generate: random combinations of empty/non-empty values for name, email, message (at least one empty). Run validator. Assert error exists for each empty field and not for populated fields.
`// Feature: personal-portfolio, Property 10: empty fields produce field-specific validation errors`

**Property 11 — Invalid email format produces email validation error**
Generate: random strings that do not match the email regex. Run validator with valid name, invalid email, valid message. Assert email error is present.
`// Feature: personal-portfolio, Property 11: invalid email format produces email validation error`

**Property 12 — All badge images have non-empty descriptive alt text**
Generate: random certification objects. Render. Assert the img alt attribute is non-empty and contains the certification title.
`// Feature: personal-portfolio, Property 12: all badge images have non-empty descriptive alt text`
