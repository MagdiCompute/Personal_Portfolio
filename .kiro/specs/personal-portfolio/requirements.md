# Requirements Document

## Introduction

A modern, visually striking personal portfolio website for Mamadou Gando Diallo, a cloud and AI/ML specialist with 4 AWS certifications and extensive hands-on experience. The site must immediately communicate expertise, showcase certifications with official badge imagery, and leave a strong impression on recruiters, collaborators, and clients. The design uses a dark theme with bold visual effects, smooth animations, and full mobile responsiveness.

## Glossary

- **Portfolio_Site**: The complete single-page or multi-section personal portfolio website
- **Hero_Section**: The first visible section of the page containing the primary introduction
- **Certification_Card**: A UI component displaying an AWS certification badge, title, and validity period
- **Badge_Image**: An official Credly-hosted PNG image representing an AWS certification or engagement badge
- **Skills_Section**: The section displaying technical competencies and AWS service expertise
- **Contact_Section**: The section providing ways to reach Mamadou
- **Visitor**: Any person accessing the Portfolio_Site via a web browser
- **Animation**: CSS or JavaScript-driven visual transitions and effects
- **Viewport**: The visible area of the browser window

---

## Requirements

### Requirement 1: Hero Section

**User Story:** As a visitor, I want to immediately understand who Mamadou is and what he does, so that I can quickly assess his expertise.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL display a Hero_Section as the first visible content within the initial Viewport on all screen sizes.
2. WHEN the Hero_Section loads, THE Portfolio_Site SHALL animate the name "Mamadou Gando Diallo" into view using a text reveal or fade-in effect within 1 second of page load.
3. THE Hero_Section SHALL display a professional title such as "Cloud Architect & AI/ML Engineer" beneath the name.
4. THE Hero_Section SHALL display a concise tagline referencing AWS expertise and passion for cloud technologies.
5. THE Hero_Section SHALL include a call-to-action button that scrolls the Visitor to the Certifications section when clicked.
6. THE Hero_Section SHALL include a secondary call-to-action button that scrolls the Visitor to the Contact section when clicked.
7. WHEN a Visitor views the Hero_Section on a mobile device with a Viewport width below 768px, THE Portfolio_Site SHALL render all Hero_Section content in a single-column layout without horizontal overflow.

---

### Requirement 2: Navigation

**User Story:** As a visitor, I want to navigate between sections easily, so that I can jump to the content most relevant to me.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL display a fixed navigation bar visible at all scroll positions.
2. THE Navigation SHALL contain links to: Hero, About, Skills, Certifications, Projects, and Contact sections.
3. WHEN a Visitor clicks a navigation link, THE Portfolio_Site SHALL smoothly scroll to the corresponding section within 600ms.
4. WHEN a Visitor scrolls past a section, THE Navigation SHALL highlight the corresponding link as active.
5. WHEN a Visitor views the Portfolio_Site on a Viewport width below 768px, THE Navigation SHALL collapse into a hamburger menu icon.
6. WHEN a Visitor taps the hamburger menu icon, THE Navigation SHALL expand to display all section links in a full-width dropdown.

---

### Requirement 3: About Section

**User Story:** As a visitor, I want to read a professional bio, so that I can understand Mamadou's background and motivations.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL display an About section containing Mamadou's full bio text.
2. THE About section SHALL display the bio: "I possess a comprehensive understanding of cloud architecture, infrastructure design, and AI/ML services within the AWS ecosystem. My portfolio showcases extensive hands-on experience. I am passionate about cloud technologies."
3. THE About section SHALL include a visual element such as a profile photo placeholder or an AWS-themed graphic alongside the bio text.
4. WHEN a Visitor scrolls the About section into view, THE Portfolio_Site SHALL trigger a fade-in or slide-in Animation on the section content.

---

### Requirement 4: Skills Section

**User Story:** As a visitor, I want to see Mamadou's technical skills at a glance, so that I can evaluate his fit for cloud and AI/ML roles.

#### Acceptance Criteria

1. THE Skills_Section SHALL display technical competency categories including: Cloud Architecture, AI/ML Services, Infrastructure Design, Serverless, Databases, and Solutions Architecture.
2. THE Skills_Section SHALL visually represent each skill category using icons, tags, or progress indicators.
3. THE Skills_Section SHALL highlight AWS as the primary cloud platform with visual prominence over other items.
4. WHEN a Visitor scrolls the Skills_Section into view, THE Portfolio_Site SHALL animate skill items into view with a staggered delay of no more than 100ms between each item.

---

### Requirement 5: Certifications Section

**User Story:** As a visitor, I want to see Mamadou's official AWS certifications with their badges, so that I can verify his credentials.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL display a dedicated Certifications section containing all 4 AWS certification entries.
2. EACH Certification_Card SHALL display the official Badge_Image loaded from its Credly URL.
3. EACH Certification_Card SHALL display the certification title, validity period, and issuing organization (Amazon Web Services).
4. THE Certifications section SHALL display the following certifications:
   - AWS Certified Machine Learning Engineer – Associate (Dec 2025 – Dec 2028), badge: `https://images.credly.com/images/1a634b4e-3d6b-4a74-b118-c0dcb429e8d2/image.png`
   - AWS Certified AI Practitioner (Feb 2025 – Dec 2028), badge: `https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png`
   - AWS Certified Solutions Architect – Associate (Aug 2024 – Aug 2027), badge: `https://images.credly.com/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png`
   - AWS Certified Cloud Practitioner (Aug 2022 – Dec 2028), badge: `https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png`
5. THE Certifications section SHALL display an Engagement Badges subsection containing:
   - AWS Certified AI Practitioner Early Adopter (Feb 2025)
   - AWS re/Start Graduate (Jul 2022)
6. THE Certifications section SHALL display a Training Badges subsection listing all 8 highlighted AWS Cloud Quest and AWS Educate badges.
7. WHEN a Visitor hovers over a Certification_Card, THE Portfolio_Site SHALL apply a visual highlight effect such as a glow, border animation, or scale transform.
8. IF a Badge_Image fails to load from its Credly URL, THEN THE Portfolio_Site SHALL display the certification title text as a fallback in place of the image.
9. WHEN a Visitor scrolls the Certifications section into view, THE Portfolio_Site SHALL animate Certification_Cards into view with a staggered entrance Animation.

---

### Requirement 6: Projects Section

**User Story:** As a visitor, I want to see examples of Mamadou's work, so that I can assess the practical application of his skills.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL display a Projects section with a minimum of 3 project entries.
2. EACH project entry SHALL display a project title, a brief description referencing AWS services used, and a technology tag list.
3. THE Projects section SHALL include at least one project referencing AI/ML services, one referencing serverless architecture, and one referencing solutions architecture.
4. WHEN a Visitor hovers over a project entry, THE Portfolio_Site SHALL apply a visual highlight effect.
5. WHERE a project has an external link, THE Portfolio_Site SHALL display a link that opens in a new browser tab.

---

### Requirement 7: Contact Section

**User Story:** As a visitor, I want to contact Mamadou, so that I can reach out for opportunities or collaboration.

#### Acceptance Criteria

1. THE Contact_Section SHALL display a contact form with fields for: name, email address, and message.
2. WHEN a Visitor submits the contact form with all fields populated, THE Portfolio_Site SHALL display a confirmation message to the Visitor.
3. IF a Visitor submits the contact form with one or more empty required fields, THEN THE Portfolio_Site SHALL display an inline validation error identifying each empty field.
4. IF a Visitor enters an improperly formatted email address, THEN THE Portfolio_Site SHALL display an inline validation error on the email field before form submission.
5. THE Contact_Section SHALL display links to professional profiles such as LinkedIn and GitHub.

---

### Requirement 8: Visual Design and Theme

**User Story:** As a visitor, I want a visually striking, modern experience, so that the portfolio stands out and reflects Mamadou's technical sophistication.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL apply a dark color theme as the default and only theme, using a background color with a luminance value below 15% (e.g., near-black or deep navy).
2. THE Portfolio_Site SHALL use accent colors consistent with AWS branding (e.g., AWS Orange `#FF9900` or similar) for highlights, borders, and call-to-action elements.
3. THE Portfolio_Site SHALL use a modern sans-serif typeface for all body text and headings.
4. THE Portfolio_Site SHALL include at least one ambient background effect such as a particle system, gradient mesh, or animated geometric pattern in the Hero_Section.
5. WHEN a Visitor loads the Portfolio_Site, THE Portfolio_Site SHALL complete the initial render and display above-the-fold content within 3 seconds on a standard broadband connection.
6. THE Portfolio_Site SHALL achieve a Google Lighthouse performance score of 70 or above when measured in desktop mode.

---

### Requirement 9: Responsiveness and Accessibility

**User Story:** As a visitor on any device, I want the portfolio to display correctly and be usable, so that I can access it from a phone, tablet, or desktop.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render without horizontal scrolling or layout overflow on Viewport widths of 320px, 768px, and 1440px.
2. THE Portfolio_Site SHALL use relative units (rem, %, vw/vh) for font sizes and layout dimensions to support fluid scaling.
3. ALL Badge_Images SHALL include descriptive `alt` text identifying the certification name.
4. ALL interactive elements (buttons, links, form fields) SHALL have a visible focus indicator when navigated via keyboard.
5. THE Portfolio_Site SHALL maintain a color contrast ratio of at least 4.5:1 between body text and its background, as defined by WCAG 2.1 AA.

---

### Requirement 10: Technology Stack

**User Story:** As a developer maintaining this site, I want a clear technology foundation, so that the site is easy to build, deploy, and update.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL be implemented using HTML5, CSS3, and JavaScript, or a React/Next.js framework.
2. THE Portfolio_Site SHALL NOT require a backend server for core functionality; all content SHALL be statically served.
3. WHERE third-party animation libraries are used, THE Portfolio_Site SHALL load them from a CDN or bundle them at build time to avoid runtime fetch failures.
4. THE Portfolio_Site SHALL be deployable to static hosting platforms such as GitHub Pages, Vercel, or Netlify without additional configuration.
