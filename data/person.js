// Single source of truth for the Person entity (schema.org JSON-LD).
// build.js injects it into index.html and about.html, and case pages point
// their `author` at PERSON_ID. Edit here, never in the page HTML.
//
// The `description` is the one-liner. Keep it word for word the same as the
// first FAQ answer on about.html, llms.txt, the GitHub profile README and the
// Substack about page: models trust what they see repeated.

const SITE = 'https://akshatkharbanda.com';
const PERSON_ID = `${SITE}/#person`;

// Bump when the About page content changes. Drives the visible "Last updated"
// line and ProfilePage dateModified.
const ABOUT_UPDATED = '2026-12-19';

const ONE_LINER = "Akshat Kharbanda (The Business Backpacker) is a product marketer and AI strategist based in Gurugram, India. He helps leaders pick the few AI bets worth making, builds the first version, and stays until people use it. INSEAD and BITS Pilani; formerly Novo Nordisk in Bengaluru, Copenhagen and London.";

const credential = (name, org, url) => ({
  "@type": "EducationalOccupationalCredential",
  "name": name,
  "credentialCategory": "certificate",
  "recognizedBy": { "@type": "Organization", "name": org },
  "url": url
});

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  "name": "Akshat Kharbanda",
  "givenName": "Akshat",
  "familyName": "Kharbanda",
  "alternateName": "The Business Backpacker",
  "url": `${SITE}/`,
  "mainEntityOfPage": `${SITE}/about`,
  "image": `${SITE}/public/images/akshat-avatar.jpg`,
  "jobTitle": "Product marketer and AI strategist",
  "description": ONE_LINER,
  "knowsAbout": [
    "Product marketing",
    "Go-to-market strategy",
    "AI strategy",
    "AI adoption",
    "AI agents and automation",
    "Cross-cultural strategy",
    "0→1 strategy",
    "Market shaping",
    "Brand strategy",
    "Healthcare and pharma strategy"
  ],
  "knowsLanguage": ["English", "Hindi", "German"],
  "homeLocation": {
    "@type": "Place",
    "name": "Gurugram, Haryana, India"
  },
  "alumniOf": [
    { "@type": "CollegeOrUniversity", "name": "INSEAD", "url": "https://www.insead.edu" },
    { "@type": "CollegeOrUniversity", "name": "BITS Pilani", "url": "https://www.bits-pilani.ac.in" }
  ],
  "worksFor": [
    { "@type": "Organization", "name": "Clinton Health Access Initiative", "url": "https://www.clintonhealthaccess.org" },
    { "@type": "Organization", "name": "LevelUp Labs" }
  ],
  "hasCredential": [
    credential("Claude Certified Architect, Foundations", "Anthropic", "https://www.credly.com/badges/8ebc2491-3671-4ae6-ad22-b1f9efa09ce5"),
    credential("Claude Enterprise Champion", "Anthropic", "https://www.credly.com/badges/dd03c182-9d4c-4f58-bfa3-1a955658b519"),
    credential("McKinsey Forward Program", "McKinsey & Company", "https://www.credly.com/badges/d7e8f5f3-2a84-4544-baef-cf41ea947d66")
  ],
  "sameAs": [
    "https://www.linkedin.com/in/akshat-kharbanda/",
    "https://www.instagram.com/thebusinessbackpacker/",
    "https://thebusinessbackpacker.substack.com",
    "https://github.com/Akshat2430"
  ]
};

module.exports = { SITE, PERSON_ID, ABOUT_UPDATED, ONE_LINER, person };
