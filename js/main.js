/* ============================================================
   main.js – Personal Portfolio: Mamadou Gando Diallo
   ============================================================ */

import { CERTIFICATIONS, ENGAGEMENT_BADGES, TRAINING_BADGES, PROJECTS, SKILLS, TRANSLATIONS } from './data.js';

// ── i18n ─────────────────────────────────────────────────────
let currentLang = 'en';

function t(keyPath) {
  const keys = keyPath.split('.');
  let val = TRANSLATIONS[currentLang];
  for (const k of keys) {
    if (val == null) return keyPath;
    val = val[k];
  }
  return val ?? keyPath;
}

export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });
  document.documentElement.lang = currentLang;
  document.title = currentLang === 'fr'
    ? 'Mamadou Gando Diallo – Architecte Cloud & Ingénieur IA/ML'
    : 'Mamadou Gando Diallo – Cloud Architect & AI/ML Engineer';
}

export function initLangToggle() {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    const flag = btn.querySelector('.lang-flag');
    const code = btn.querySelector('.lang-code');
    flag.textContent = currentLang === 'en' ? '🇬🇧' : '🇫🇷';
    code.textContent = currentLang === 'en' ? 'EN' : 'FR';
    applyTranslations();
  });
}

// ── Navigation: Hamburger Toggle ────────────────────────────
export function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close menu when a mobile link is clicked
  mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

// ── Navigation: Active Link via IntersectionObserver ────────
export function initNavObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => observer.observe(section));
}

// ── Hero: Particles.js Background ───────────────────────────
export function initParticles() {
  if (typeof particlesJS === 'undefined') return;

  particlesJS('particles-canvas', {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 800 } },
      color: { value: '#FF9900' },
      shape: { type: 'circle' },
      opacity: { value: 0.35, random: true },
      size: { value: 2.5, random: true },
      line_linked: {
        enable: true,
        distance: 140,
        color: '#FF9900',
        opacity: 0.15,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.2,
        direction: 'none',
        random: true,
        straight: false,
        out_mode: 'out',
        bounce: false
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: false },
        resize: true
      },
      modes: {
        grab: { distance: 160, line_linked: { opacity: 0.3 } }
      }
    },
    retina_detect: true
  });
}

// ── HTML escape helper ──────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── Skills: Render skill cards ───────────────────────────────
export function renderSkills(skills) {
  const data = skills !== undefined ? skills : SKILLS;
  const grid = document.querySelector('#skills .skills-grid');
  if (!grid) return;

  grid.innerHTML = data.map((skill, index) => {
    const delay = index * 100;
    const tags = skill.items.map(item =>
      `<span class="skill-tag">${item}</span>`
    ).join('');

    return `
      <div class="skill-card" data-aos="fade-up" data-aos-delay="${delay}">
        <div class="skill-card-header">
          <span class="skill-icon" aria-hidden="true">${skill.icon}</span>
          <span class="skill-category">${skill.category}</span>
        </div>
        <div class="skill-tags">${tags}</div>
      </div>`;
  }).join('');
}

// ── Certifications: Render certification cards ───────────────
export function renderCertifications(certs, engagementBadges, trainingBadges) {
  const certData = certs !== undefined ? certs : CERTIFICATIONS;
  const engData  = engagementBadges !== undefined ? engagementBadges : ENGAGEMENT_BADGES;
  const trainData = trainingBadges !== undefined ? trainingBadges : TRAINING_BADGES;

  // Main certification cards
  const certsGrid = document.querySelector('#certifications .certs-grid');
  if (certsGrid) {
    certsGrid.innerHTML = certData.map((cert, index) => {
      const delay = index * 100;
      return `
        <div class="cert-card" data-aos="zoom-in" data-aos-delay="${delay}">
          <div class="cert-badge">
            <img
              src="${escapeHtml(cert.badgeUrl)}"
              alt="${escapeHtml(cert.altText)}"
              class="cert-badge-img"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='block'"
            />
            <span class="badge-fallback" style="display:none">${escapeHtml(cert.title)}</span>
          </div>
          <div class="cert-info">
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-validity">${escapeHtml(cert.validity)}</p>
            <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
          </div>
        </div>`;
    }).join('');
  }

  // Engagement badges subsection
  const engContainer = document.querySelector('.engagement-badges');
  if (engContainer) {
    const list = engData.map((badge, index) => `
      <div class="badge-item" data-aos="fade-up" data-aos-delay="${index * 100}">
        <span class="badge-item-dot" aria-hidden="true"></span>
        <span class="badge-item-title">${badge.title}</span>
        <span class="badge-item-date">${badge.date}</span>
      </div>`).join('');
    // Preserve the heading, append items after it
    const heading = engContainer.querySelector('.subsection-title');
    engContainer.innerHTML = '';
    if (heading) engContainer.appendChild(heading);
    const wrapper = document.createElement('div');
    wrapper.className = 'engagement-badges-grid';
    wrapper.innerHTML = list;
    engContainer.appendChild(wrapper);
  }

  // Training badges subsection
  const trainContainer = document.querySelector('.training-badges');
  if (trainContainer) {
    const list = trainData.map((badge, index) => `
      <div class="badge-item" data-aos="fade-up" data-aos-delay="${index * 100}">
        <span class="badge-item-dot" aria-hidden="true"></span>
        <span class="badge-item-title">${badge.title}</span>
        <span class="badge-item-date">${badge.date}</span>
      </div>`).join('');
    const heading = trainContainer.querySelector('.subsection-title');
    trainContainer.innerHTML = '';
    if (heading) trainContainer.appendChild(heading);
    const wrapper = document.createElement('div');
    wrapper.className = 'training-badges-grid';
    wrapper.innerHTML = list;
    trainContainer.appendChild(wrapper);
  }
}

// ── Projects: Render project cards ──────────────────────────
export function renderProjects(projects) {
  const data = projects !== undefined ? projects : PROJECTS;
  const grid = document.querySelector('#projects .projects-grid');
  if (!grid) return;

  grid.innerHTML = data.map((project, index) => {
    const delay = index * 100;
    const tags = project.tags.map(tag =>
      `<span class="project-tag">${escapeHtml(tag)}</span>`
    ).join('');

    const linkHtml = project.link
      ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="project-link">View Project</a>`
      : '';

    return `
      <div class="project-card" data-aos="fade-up" data-aos-delay="${delay}">
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-description">${escapeHtml(project.description)}</p>
        <div class="project-tags">${tags}</div>
        ${linkHtml}
      </div>`;
  }).join('');
}

// ── Contact: Form Validation ─────────────────────────────────
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateForm({ name, email, message }) {
  const errors = {};
  if (!name || !name.trim()) errors.name = 'Name is required.';
  if (!email || !email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!message || !message.trim()) errors.message = 'Message is required.';
  return errors;
}

export function initContactForm() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('success-message');
  if (!form || !successMsg) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const data = {
      name: form.elements['name'].value,
      email: form.elements['email'].value,
      message: form.elements['message'].value
    };

    const errors = validateForm(data);

    // Clear previous errors
    ['name', 'email', 'message'].forEach(field => {
      const el = document.getElementById(`${field}-error`);
      if (el) el.textContent = '';
    });

    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, msg]) => {
        const el = document.getElementById(`${field}-error`);
        if (el) el.textContent = msg;
      });
      return;
    }

    // Success
    form.style.display = 'none';
    successMsg.style.display = 'block';
  });
}

// ── DOMContentLoaded ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  initNavObserver();
  initParticles();
  renderSkills();
  renderCertifications();
  renderProjects();
  initContactForm();
  initLangToggle();
  applyTranslations();
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 600, easing: 'ease-out', once: true });
  }
});
