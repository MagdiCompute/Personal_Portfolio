/**
 * Unit tests for Personal Portfolio – Mamadou Gando Diallo
 * Requirements: 1.1, 2.2, 3.2, 4.1, 5.1, 5.5, 6.1, 7.1, 7.5, 8.1, 8.2, 8.3
 */

import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';
import vm from 'vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// ── DOM builder ───────────────────────────────────────────────

/**
 * Build a jsdom window with data.js and main.js evaluated via vm so that
 * function declarations and const globals land in the vm context (which
 * is the window object), making them callable as window.renderSkills() etc.
 */
function buildWindow() {
  const html = readFileSync(resolve(root, 'index.html'), 'utf-8');
  const dom = new JSDOM(html, { url: 'http://localhost/' });
  const { window } = dom;

  // Stub browser APIs jsdom doesn't provide
  window.particlesJS = () => {};
  window.AOS = { init: () => {} };
  window.IntersectionObserver = class {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  const ctx = vm.createContext(window);

  // Evaluate data.js — strip ES module export keywords so vm can parse it
  const dataCode = readFileSync(resolve(root, 'js/data.js'), 'utf-8')
    .replace(/^export\s+const/gm, 'const');
  vm.runInContext(dataCode, ctx);

  // Evaluate main.js — strip ES module syntax so vm can parse it
  const mainCode = readFileSync(resolve(root, 'js/main.js'), 'utf-8')
    .replace(/^import\s+.*?from\s+['"][^'"]+['"]\s*;?\s*$/gm, '')
    .replace(/^export\s+function/gm, 'function')
    .replace(/^export\s+const/gm, 'const');
  vm.runInContext(mainCode, ctx);

  // `const` declarations live in the vm script scope, not on the context object.
  // Expose the data arrays onto window by running a getter script in the same context.
  vm.runInContext(
    'window.__data = { CERTIFICATIONS, PROJECTS, SKILLS, ENGAGEMENT_BADGES, TRAINING_BADGES };',
    ctx
  );

  return { dom, window, ctx };
}

// ── CSS helpers ───────────────────────────────────────────────

/** Parse a hex colour (#rrggbb or #rgb) into { r, g, b } 0-255. */
function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

/** Relative luminance per WCAG 2.1. */
function relativeLuminance({ r, g, b }) {
  const ch = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

/** WCAG contrast ratio between two hex colours. */
function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hexToRgb(hex1));
  const l2 = relativeLuminance(hexToRgb(hex2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Read a CSS custom property value from the raw stylesheet.
 * jsdom doesn't compute CSS variables, so we parse the file directly.
 */
function getCSSVar(varName) {
  const css = readFileSync(resolve(root, 'css/style.css'), 'utf-8');
  const match = css.match(new RegExp(`${varName}\\s*:\\s*([^;]+);`));
  return match ? match[1].trim() : null;
}

// ── Shared setup ─────────────────────────────────────────────

let window;
let document;

beforeAll(() => {
  const result = buildWindow();
  window = result.window;
  document = window.document;

  // Call render functions directly — they are now on the vm context (window)
  window.renderSkills();
  window.renderCertifications();
  window.renderProjects();
});

// ─────────────────────────────────────────────────────────────
// Tests
// ─────────────────────────────────────────────────────────────

describe('Hero section', () => {
  it('is the first visible section in the DOM (Req 1.1)', () => {
    const sections = document.querySelectorAll('section');
    expect(sections.length).toBeGreaterThan(0);
    expect(sections[0].id).toBe('hero');
  });

  it('contains a particles canvas element (Req 8.4)', () => {
    const hero = document.getElementById('hero');
    const canvas = hero.querySelector('#particles-canvas');
    expect(canvas).not.toBeNull();
    expect(canvas.tagName.toLowerCase()).toBe('canvas');
  });
});

describe('Navigation', () => {
  it('contains exactly 6 links (Req 2.2)', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    expect(navLinks.length).toBe(6);
  });

  it('links point to Hero, About, Skills, Certifications, Projects, Contact (Req 2.2)', () => {
    const hrefs = Array.from(document.querySelectorAll('.nav-link')).map(a => a.getAttribute('href'));
    expect(hrefs).toEqual(['#hero', '#about', '#skills', '#certifications', '#projects', '#contact']);
  });

  it('nav element has position: fixed in CSS (Req 2.1)', () => {
    // jsdom doesn't compute styles from external stylesheets; verify via raw CSS
    const css = readFileSync(resolve(root, 'css/style.css'), 'utf-8');
    expect(css).toMatch(/#navbar\s*\{[^}]*position\s*:\s*fixed/s);
  });
});

describe('About section', () => {
  it('contains the specified bio text (Req 3.2)', () => {
    const about = document.getElementById('about');
    expect(about).not.toBeNull();
    expect(about.textContent).toContain(
      'I possess a comprehensive understanding of cloud architecture, infrastructure design, and AI/ML services within the AWS ecosystem.'
    );
    expect(about.textContent).toContain('I am passionate about cloud technologies.');
  });
});

describe('Skills section', () => {
  it('renders all 6 category cards (Req 4.1)', () => {
    const cards = document.querySelectorAll('#skills .skill-card');
    expect(cards.length).toBe(6);
  });

  it('includes Cloud Architecture, AI/ML Services, Serverless, Databases, Infrastructure, Solutions Arch. (Req 4.1)', () => {
    const categories = Array.from(document.querySelectorAll('.skill-category')).map(el => el.textContent.trim());
    expect(categories).toContain('Cloud Architecture');
    expect(categories).toContain('AI/ML Services');
    expect(categories).toContain('Serverless');
    expect(categories).toContain('Databases');
    expect(categories).toContain('Infrastructure');
    expect(categories.some(c => c.includes('Solutions'))).toBe(true);
  });
});

describe('Certifications section', () => {
  it('renders exactly 4 main certification cards (Req 5.1)', () => {
    const cards = document.querySelectorAll('#certifications .certs-grid .cert-card');
    expect(cards.length).toBe(4);
  });

  it('engagement badges subsection contains exactly 2 entries (Req 5.5)', () => {
    const items = document.querySelectorAll('.engagement-badges .badge-item');
    expect(items.length).toBe(2);
  });
});

describe('Projects section', () => {
  it('renders at least 3 project cards (Req 6.1)', () => {
    const cards = document.querySelectorAll('#projects .project-card');
    expect(cards.length).toBeGreaterThanOrEqual(3);
  });

  it('data contains at least one entry per category: ai-ml, serverless, solutions-architecture (Req 6.3)', () => {
    const categories = window.__data.PROJECTS.map(p => p.category);
    expect(categories).toContain('ai-ml');
    expect(categories).toContain('serverless');
    expect(categories).toContain('solutions-architecture');
  });
});

describe('Contact section', () => {
  it('contains phone, email, and address contact info (Req 7.1)', () => {
    const contact = document.getElementById('contact');
    expect(contact).not.toBeNull();
    expect(contact.querySelector('a[href^="tel:"]')).not.toBeNull();
    expect(contact.querySelector('a[href^="mailto:"]')).not.toBeNull();
    expect(contact.textContent).toContain('Doumanzana');
  });

  it('contains LinkedIn and GitHub links (Req 7.5)', () => {
    const contact = document.getElementById('contact');
    const hrefs = Array.from(contact.querySelectorAll('a')).map(a => a.getAttribute('href') || '');
    expect(hrefs.some(h => h.includes('linkedin.com'))).toBe(true);
    expect(hrefs.some(h => h.includes('github.com'))).toBe(true);
  });
});

describe('Visual design – CSS custom properties (Req 8.1, 8.2)', () => {
  it('--accent CSS variable equals #FF9900', () => {
    const value = getCSSVar('--accent');
    expect(value).toBe('#FF9900');
  });

  it('--bg-primary CSS variable has luminance below 15%', () => {
    const value = getCSSVar('--bg-primary');
    expect(value).not.toBeNull();
    const lum = relativeLuminance(hexToRgb(value));
    expect(lum).toBeLessThan(0.15);
  });

  it('color contrast ratio between #f0f0f0 and #0a0a0a is ≥ 4.5:1 (Req 9.5)', () => {
    const ratio = contrastRatio('#f0f0f0', '#0a0a0a');
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});

describe('CDN script tags (Req 8.3, 10.3)', () => {
  it('AOS script tag references a CDN URL', () => {
    const scripts = Array.from(document.querySelectorAll('script[src]'));
    const aosSrc = scripts.find(s => s.src.includes('aos'));
    expect(aosSrc).not.toBeUndefined();
    expect(aosSrc.src).toMatch(/cdn\.|jsdelivr|unpkg/i);
  });

  it('Particles.js script tag references a CDN URL', () => {
    const scripts = Array.from(document.querySelectorAll('script[src]'));
    const particlesSrc = scripts.find(s => s.src.includes('particles'));
    expect(particlesSrc).not.toBeUndefined();
    expect(particlesSrc.src).toMatch(/cdn\.|jsdelivr|unpkg/i);
  });
});
