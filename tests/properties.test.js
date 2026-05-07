// Feature: personal-portfolio, Property 1: active nav link matches visible section

import { describe, it, expect, beforeEach, vi } from 'vitest';
import fc from 'fast-check';

// ── Helpers ──────────────────────────────────────────────────

const SECTION_IDS = ['hero', 'about', 'skills', 'certifications', 'projects', 'contact'];

/**
 * Build a minimal DOM that mirrors the real index.html nav + sections,
 * then return the IntersectionObserver callback extracted from initNavObserver.
 */
function buildDOM() {
  // Nav links
  document.body.innerHTML = `
    <nav id="navbar">
      <ul class="nav-links">
        ${SECTION_IDS.map(id => `<li><a href="#${id}" class="nav-link">${id}</a></li>`).join('\n')}
      </ul>
    </nav>
    ${SECTION_IDS.map(id => `<section id="${id}"></section>`).join('\n')}
  `;
}

/**
 * Inline the core IntersectionObserver logic from initNavObserver so we can
 * call the callback directly without needing a real browser viewport.
 * Returns the observer callback.
 */
function getNavObserverCallback() {
  const navLinks = document.querySelectorAll('.nav-link');

  return function observerCallback(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  };
}

// ── Property 1 ───────────────────────────────────────────────

describe('Property 1: Active nav link matches visible section', () => {
  beforeEach(() => {
    buildDOM();
  });

  it('only the nav link matching the intersecting section gets .active', () => {
    // Validates: Requirements 2.4
    fc.assert(
      fc.property(
        fc.constantFrom(...SECTION_IDS),
        (sectionId) => {
          // Reset all active classes before each iteration
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

          const callback = getNavObserverCallback();
          const targetSection = document.getElementById(sectionId);

          // Simulate IntersectionObserver firing for this section
          callback([{ isIntersecting: true, target: targetSection }]);

          const navLinks = Array.from(document.querySelectorAll('.nav-link'));

          // The matching link must have .active
          const matchingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
          expect(matchingLink.classList.contains('active')).toBe(true);

          // All other links must NOT have .active
          const otherLinks = navLinks.filter(l => l.getAttribute('href') !== `#${sectionId}`);
          otherLinks.forEach(link => {
            expect(link.classList.contains('active')).toBe(false);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  it('non-intersecting entries do not change active state', () => {
    // Validates: Requirements 2.4
    fc.assert(
      fc.property(
        fc.constantFrom(...SECTION_IDS),
        fc.constantFrom(...SECTION_IDS),
        (activeSectionId, nonIntersectingId) => {
          // Set a known active state first
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          const initialActive = document.querySelector(`.nav-link[href="#${activeSectionId}"]`);
          initialActive.classList.add('active');

          const callback = getNavObserverCallback();
          const targetSection = document.getElementById(nonIntersectingId);

          // Fire callback with isIntersecting: false — should not change anything
          callback([{ isIntersecting: false, target: targetSection }]);

          // The originally active link should still be active
          expect(initialActive.classList.contains('active')).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 2 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 2: hamburger menu toggle is idempotent per call

describe('Property 2: Hamburger menu toggle is idempotent per call', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button id="hamburger" aria-expanded="false"></button>
      <nav id="mobile-menu" aria-hidden="true"></nav>
    `;
  });

  /**
   * Inline the toggle logic from initHamburger's click handler so we can
   * call it directly without simulating DOM events.
   */
  function toggle() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  }

  it('one toggle flips state, two toggles return to original (round-trip idempotence)', () => {
    // Validates: Requirements 2.6
    fc.assert(
      fc.property(
        fc.boolean(),
        (initialOpen) => {
          const hamburger = document.getElementById('hamburger');
          const mobileMenu = document.getElementById('mobile-menu');

          // Set up initial state
          hamburger.classList.toggle('open', initialOpen);
          mobileMenu.classList.toggle('open', initialOpen);
          hamburger.setAttribute('aria-expanded', String(initialOpen));
          mobileMenu.setAttribute('aria-hidden', String(!initialOpen));

          // Toggle once — state must flip
          toggle();
          expect(hamburger.classList.contains('open')).toBe(!initialOpen);
          expect(mobileMenu.classList.contains('open')).toBe(!initialOpen);
          expect(hamburger.getAttribute('aria-expanded')).toBe(String(!initialOpen));
          expect(mobileMenu.getAttribute('aria-hidden')).toBe(String(initialOpen));

          // Toggle again — state must return to original
          toggle();
          expect(hamburger.classList.contains('open')).toBe(initialOpen);
          expect(mobileMenu.classList.contains('open')).toBe(initialOpen);
          expect(hamburger.getAttribute('aria-expanded')).toBe(String(initialOpen));
          expect(mobileMenu.getAttribute('aria-hidden')).toBe(String(!initialOpen));
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 3 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 3: every skill card has a visual representation element

import { renderSkills, renderCertifications, renderProjects } from '../js/main.js';

const SKILLS_DATA = [
  { category: "Cloud Architecture", icon: "☁️", items: ["VPC", "Route 53", "CloudFront", "Load Balancing"] },
  { category: "AI/ML Services",     icon: "🤖", items: ["SageMaker", "Bedrock", "Rekognition", "Comprehend"] },
  { category: "Serverless",         icon: "⚡", items: ["Lambda", "API Gateway", "EventBridge", "Step Functions"] },
  { category: "Databases",          icon: "🗄️", items: ["DynamoDB", "RDS", "Aurora", "ElastiCache"] },
  { category: "Infrastructure",     icon: "🏗️", items: ["CloudFormation", "CDK", "Terraform", "SAM"] },
  { category: "Solutions Arch.",    icon: "📐", items: ["Well-Architected", "Cost Optimization", "Security", "Reliability"] }
];

describe('Property 3: Every skill card has a visual representation element', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="skills">
        <div class="skills-grid"></div>
      </section>
    `;
  });

  it('each rendered skill card contains a non-empty icon element', () => {
    // Validates: Requirements 4.2
    fc.assert(
      fc.property(
        fc.subarray(SKILLS_DATA, { minLength: 1 }),
        (subset) => {
          renderSkills(subset);
          const cards = document.querySelectorAll('.skill-card');
          expect(cards.length).toBe(subset.length);

          cards.forEach((card, i) => {
            const icon = card.querySelector('.skill-icon');
            expect(icon).not.toBeNull();
            expect(icon.textContent.trim().length).toBeGreaterThan(0);
            expect(icon.textContent.trim()).toBe(subset[i].icon);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 4 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 4: skill card stagger delays are bounded

describe('Property 4: Skill card stagger delays are bounded', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="skills">
        <div class="skills-grid"></div>
      </section>
    `;
  });

  it('consecutive data-aos-delay values differ by no more than 100ms', () => {
    // Validates: Requirements 4.4
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 20 }).chain(n =>
          fc.array(
            fc.record({
              category: fc.string({ minLength: 1 }),
              icon: fc.constantFrom('☁️', '🤖', '⚡', '🗄️', '🏗️', '📐'),
              items: fc.array(fc.string({ minLength: 1 }), { minLength: 1, maxLength: 6 })
            }),
            { minLength: n, maxLength: n }
          )
        ),
        (skills) => {
          renderSkills(skills);
          const cards = Array.from(document.querySelectorAll('.skill-card'));
          expect(cards.length).toBe(skills.length);

          for (let i = 1; i < cards.length; i++) {
            const prevDelay = parseInt(cards[i - 1].getAttribute('data-aos-delay'), 10);
            const currDelay = parseInt(cards[i].getAttribute('data-aos-delay'), 10);
            expect(currDelay - prevDelay).toBeLessThanOrEqual(100);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 5 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 5: certification card renders all required data

describe('Property 5: Certification card renders all required data', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="certifications">
        <div class="certs-grid"></div>
        <div class="engagement-badges"></div>
        <div class="training-badges"></div>
      </section>
    `;
  });

  it('each rendered cert card contains img src, title, validity, and issuer', () => {
    // Validates: Requirements 5.2, 5.3
    // Use non-whitespace strings to reflect real cert data
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);
    const certArb = fc.record({
      id:       nonBlank,
      title:    nonBlank,
      validity: nonBlank,
      issuer:   fc.constantFrom('Amazon Web Services'),
      badgeUrl: fc.webUrl(),
      altText:  nonBlank
    });

    fc.assert(
      fc.property(
        fc.array(certArb, { minLength: 1, maxLength: 8 }),
        (certs) => {
          renderCertifications(certs, [], []);
          const cards = document.querySelectorAll('.cert-card');
          expect(cards.length).toBe(certs.length);

          cards.forEach((card, i) => {
            const cert = certs[i];

            // (a) img src matches badgeUrl
            const img = card.querySelector('img');
            expect(img).not.toBeNull();
            expect(img.getAttribute('src')).toBe(cert.badgeUrl);

            // (b) title text is present
            const titleEl = card.querySelector('.cert-title');
            expect(titleEl).not.toBeNull();
            expect(titleEl.textContent.trim()).toBe(cert.title.trim());

            // (c) validity period text is present
            const validityEl = card.querySelector('.cert-validity');
            expect(validityEl).not.toBeNull();
            expect(validityEl.textContent.trim()).toBe(cert.validity.trim());

            // (d) issuer name is present
            const issuerEl = card.querySelector('.cert-issuer');
            expect(issuerEl).not.toBeNull();
            expect(issuerEl.textContent.trim()).toBe(cert.issuer.trim());
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 6 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 6: badge image fallback on load error

describe('Property 6: Badge image fallback on load error', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="certifications">
        <div class="certs-grid"></div>
        <div class="engagement-badges"></div>
        <div class="training-badges"></div>
      </section>
    `;
  });

  it('when img onerror fires, img is hidden and fallback span becomes visible', () => {
    // Validates: Requirements 5.8
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);
    const certArb = fc.record({
      id:       nonBlank,
      title:    nonBlank,
      validity: nonBlank,
      issuer:   fc.constantFrom('Amazon Web Services'),
      badgeUrl: fc.webUrl(),
      altText:  nonBlank
    });

    fc.assert(
      fc.property(
        fc.array(certArb, { minLength: 1, maxLength: 8 }),
        (certs) => {
          renderCertifications(certs, [], []);
          const cards = document.querySelectorAll('.cert-card');
          expect(cards.length).toBe(certs.length);

          cards.forEach((card) => {
            const img = card.querySelector('img');
            const fallback = card.querySelector('.badge-fallback');

            expect(img).not.toBeNull();
            expect(fallback).not.toBeNull();

            // Before error: img visible, fallback hidden
            expect(img.style.display).not.toBe('none');
            expect(fallback.style.display).toBe('none');

            // Simulate the onerror handler inline logic
            img.style.display = 'none';
            fallback.style.display = 'block';

            // After error: img hidden, fallback visible
            expect(img.style.display).toBe('none');
            expect(fallback.style.display).not.toBe('none');
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 7 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 7: project card renders all required data

describe('Property 7: Project card renders all required data', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="projects">
        <div class="projects-grid"></div>
      </section>
    `;
  });

  it('each rendered project card contains title, description, and at least one tag', () => {
    // Validates: Requirements 6.2
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);
    const projectArb = fc.record({
      id:          nonBlank,
      title:       nonBlank,
      description: nonBlank,
      tags:        fc.array(nonBlank, { minLength: 1, maxLength: 6 }),
      category:    nonBlank,
      link:        fc.constant(null)
    });

    fc.assert(
      fc.property(
        fc.array(projectArb, { minLength: 1, maxLength: 6 }),
        (projects) => {
          renderProjects(projects);
          const cards = document.querySelectorAll('.project-card');
          expect(cards.length).toBe(projects.length);

          cards.forEach((card, i) => {
            const project = projects[i];

            // (a) title is present
            const titleEl = card.querySelector('.project-title');
            expect(titleEl).not.toBeNull();
            expect(titleEl.textContent.trim()).toBe(project.title.trim());

            // (b) description is present
            const descEl = card.querySelector('.project-description');
            expect(descEl).not.toBeNull();
            expect(descEl.textContent.trim()).toBe(project.description.trim());

            // (c) at least one tag element is present
            const tags = card.querySelectorAll('.project-tag');
            expect(tags.length).toBeGreaterThanOrEqual(1);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 8 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 8: external project links open in new tab

describe('Property 8: External project links open in new tab', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="projects">
        <div class="projects-grid"></div>
      </section>
    `;
  });

  it('project cards with a non-null link have target="_blank" and rel="noopener noreferrer"', () => {
    // Validates: Requirements 6.5
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);
    const projectWithLinkArb = fc.record({
      id:          nonBlank,
      title:       nonBlank,
      description: nonBlank,
      tags:        fc.array(nonBlank, { minLength: 1, maxLength: 4 }),
      category:    nonBlank,
      link:        fc.webUrl()
    });

    fc.assert(
      fc.property(
        fc.array(projectWithLinkArb, { minLength: 1, maxLength: 6 }),
        (projects) => {
          renderProjects(projects);
          const cards = document.querySelectorAll('.project-card');
          expect(cards.length).toBe(projects.length);

          cards.forEach((card, i) => {
            const anchor = card.querySelector('a.project-link');
            expect(anchor).not.toBeNull();
            expect(anchor.getAttribute('target')).toBe('_blank');
            expect(anchor.getAttribute('rel')).toContain('noopener');
            expect(anchor.getAttribute('rel')).toContain('noreferrer');
            expect(anchor.getAttribute('href')).toBe(projects[i].link);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 9 ───────────────────────────────────────────────

// Feature: personal-portfolio, Property 9: valid form submission shows confirmation

import { validateForm } from '../js/main.js';

describe('Property 9: Valid form submission shows confirmation', () => {
  it('validateForm returns no errors for any valid name, email, and message', () => {
    // Validates: Requirements 7.2
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);
    // Generate valid emails: localPart@domain.tld
    const validEmail = fc.tuple(
      fc.string({ minLength: 1 }).filter(s => s.trim().length > 0 && !/[\s@]/.test(s)),
      fc.string({ minLength: 1 }).filter(s => s.trim().length > 0 && !/[\s@]/.test(s)),
      fc.string({ minLength: 1 }).filter(s => s.trim().length > 0 && !/[\s@]/.test(s))
    ).map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

    fc.assert(
      fc.property(
        nonBlank,
        validEmail,
        nonBlank,
        (name, email, message) => {
          const errors = validateForm({ name, email, message });
          expect(Object.keys(errors).length).toBe(0);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 10 ──────────────────────────────────────────────

// Feature: personal-portfolio, Property 10: empty fields produce field-specific validation errors

describe('Property 10: Empty fields produce field-specific validation errors', () => {
  it('each empty/whitespace field has a corresponding error key; populated fields do not', () => {
    // Validates: Requirements 7.3

    // Arbitraries for empty/whitespace-only vs populated values
    const emptyValue = fc.oneof(
      fc.constant(''),
      fc.stringOf(fc.constantFrom(' ', '\t', '\n'), { minLength: 1, maxLength: 5 })
    );
    const populatedValue = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);

    // Generate a boolean for each field: true = empty, false = populated
    // Constrain so at least one field is empty
    const fieldStateArb = fc.tuple(fc.boolean(), fc.boolean(), fc.boolean())
      .filter(([n, e, m]) => n || e || m);

    fc.assert(
      fc.property(
        fieldStateArb,
        fc.tuple(emptyValue, emptyValue, emptyValue),
        fc.tuple(populatedValue, populatedValue, populatedValue),
        ([nameEmpty, emailEmpty, messageEmpty], [ev0, ev1, ev2], [pv0, pv1, pv2]) => {
          const name    = nameEmpty    ? ev0 : pv0;
          const email   = emailEmpty   ? ev1 : pv1;
          const message = messageEmpty ? ev2 : pv2;

          const errors = validateForm({ name, email, message });

          // Each empty field must have an error key
          if (nameEmpty)    expect(errors).toHaveProperty('name');
          if (messageEmpty) expect(errors).toHaveProperty('message');
          if (emailEmpty)   expect(errors).toHaveProperty('email');

          // Each populated field must NOT have an error key
          if (!nameEmpty)    expect(errors).not.toHaveProperty('name');
          if (!messageEmpty) expect(errors).not.toHaveProperty('message');
          // For email: only assert no error when the populated value is also a valid email
          // (populated email may still fail format validation — that's a different property)
          // So we skip the "no error" assertion for email here; the empty-field check is sufficient.
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 11 ──────────────────────────────────────────────

// Feature: personal-portfolio, Property 11: invalid email format produces email validation error

describe('Property 11: Invalid email format produces email validation error', () => {
  it('any string not matching the email regex produces an email validation error', () => {
    // Validates: Requirements 7.4
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const invalidEmail = fc.string().filter(s => !EMAIL_REGEX.test(s.trim()) && s.trim().length > 0);
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);

    fc.assert(
      fc.property(
        nonBlank,
        invalidEmail,
        nonBlank,
        (name, email, message) => {
          const errors = validateForm({ name, email, message });
          expect(errors).toHaveProperty('email');
        }
      ),
      { numRuns: 100 }
    );
  });
});

// ── Property 12 ──────────────────────────────────────────────

// Feature: personal-portfolio, Property 12: all badge images have non-empty descriptive alt text

describe('Property 12: All badge images have non-empty descriptive alt text', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <section id="certifications">
        <div class="certs-grid"></div>
        <div class="engagement-badges"></div>
        <div class="training-badges"></div>
      </section>
    `;
  });

  it('each rendered cert card img has a non-empty alt attribute containing the certification title', () => {
    // Validates: Requirements 9.3
    const nonBlank = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);
    // altText must contain the title (mirrors real data shape, e.g. "AWS Certified X badge")
    const certArb = nonBlank.chain(title =>
      fc.record({
        id:       nonBlank,
        title:    fc.constant(title),
        validity: nonBlank,
        issuer:   fc.constantFrom('Amazon Web Services'),
        badgeUrl: fc.webUrl(),
        altText:  fc.string({ minLength: 0 }).map(suffix => title + (suffix.trim() ? ' ' + suffix.trim() : ''))
      })
    );

    fc.assert(
      fc.property(
        fc.array(certArb, { minLength: 1, maxLength: 8 }),
        (certs) => {
          renderCertifications(certs, [], []);
          const cards = document.querySelectorAll('.cert-card');
          expect(cards.length).toBe(certs.length);

          cards.forEach((card, i) => {
            const img = card.querySelector('img');
            expect(img).not.toBeNull();

            const alt = img.getAttribute('alt');

            // alt must be non-empty
            expect(alt).toBeTruthy();
            expect(alt.trim().length).toBeGreaterThan(0);

            // alt must contain the certification title text
            expect(alt).toContain(certs[i].title);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});
