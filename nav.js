// nav.js — shared navigation and footer.
// One menu on every page (Dec 2026 simplification): Work · Speaking · About ·
// Book a call. The homepage used to be a chooser with no menu and two doors
// (work with me / create with me); it now carries the consulting pitch itself.
//
// build.js calls navMarkup() at build time and writes the nav and footer into
// each page between BUILD:nav / BUILD:footer markers, so crawlers that do not
// run JavaScript (GPTBot, PerplexityBot, ClaudeBot) still see every link. In
// the browser this file only injects them when a page was not pre-rendered.

function getCurrentPage() {
  const path = window.location.pathname;
  if (path === '/' || path.endsWith('/')) return '';
  if (path.includes('/speaking')) return 'speaking';
  if (path.includes('/work')) return 'work';
  if (path.includes('/about')) return 'about';
  return '';
}

function getRoot() {
  const path = window.location.pathname;
  if (path.includes('/work/') || path.includes('/tools/')) return '../';
  return './';
}

function navMarkup(current, root, year) {
  const linkHTML = l => `<a href="${l.href}" ${current === l.key ? 'aria-current="page"' : ''} class="${current === l.key ? 'active' : ''}">${l.label}</a>`;
  const links = [
    { href: `${root}work`, label: 'Work', key: 'work' },
    { href: `${root}speaking`, label: 'Speaking', key: 'speaking' },
    { href: `${root}about`, label: 'About', key: 'about' },
  ];
  // Book a call goes to the contact band at the bottom of the homepage.
  const talk = section => `<a href="${root}#contact" class="${section === 'footer' ? 'footer-book' : 'nav-talk'}" onclick="if(typeof va==='function'){va('event',{name:'cta_click',data:{cta:'primary',section:'${section}'}})}">Book a call</a>`;

  const navHTML = `
      <a href="#main-content" class="skip-link">Skip to content</a><nav aria-label="Main navigation">
        <div class="nav-inner">
          <a href="${root}" class="nav-logo">Akshat Kharbanda<small>The Business Backpacker</small></a>
          <ul class="nav-links">
            ${links.map(l => `<li>${linkHTML(l)}</li>`).join('')}
            <li>${talk('nav')}</li>
          </ul>
          <button class="nav-mobile-toggle" aria-label="Menu" aria-expanded="false" aria-controls="mobileMenu" onclick="toggleMobileMenu()">
            <span></span><span></span><span></span>
          </button>
        </div>
        <div class="nav-mobile-menu" id="mobileMenu">
          ${links.map(linkHTML).join('')}
          ${talk('nav')}
        </div>
      </nav>
    `;

  const footerHTML = `
      <footer>
        <div class="footer-inner">
          <span class="footer-name"><svg class="footer-route" viewBox="0 0 160 50" aria-hidden="true"><use href="${root}public/images/field-marks.svg#route" /></svg>Akshat Kharbanda &copy; ${year}</span>
          <nav class="footer-pages" aria-label="More pages">
            ${talk('footer')}
          </nav>
          <div class="footer-links">
            <a href="https://linkedin.com/in/akshat-kharbanda" target="_blank">LinkedIn</a>
            <a href="https://www.instagram.com/thebusinessbackpacker/" target="_blank">Instagram</a>
            <a href="https://thebusinessbackpacker.substack.com" target="_blank">Substack</a>
            <a href="mailto:workwithakshatkharbanda@gmail.com" onclick="if(typeof va==='function'){va('event',{name:'mailto_click',data:{location:'footer'}})}">Email</a>
          </div>
        </div>
      </footer>
    `;

  return { navHTML, footerHTML };
}

function injectNav() {
  const main = document.querySelector('main');
  if (main) { main.id = 'main-content'; main.tabIndex = -1; main.setAttribute('aria-label', document.title.split(' · ')[0]); }
  const prerendered = !!document.querySelector('body > nav');
  const { navHTML, footerHTML } = navMarkup(getCurrentPage(), getRoot(), new Date().getFullYear());
  if (!prerendered) document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.addEventListener('keydown', event => {
    const menu = document.getElementById('mobileMenu');
    if (event.key === 'Escape' && menu && menu.classList.contains('open')) {
      toggleMobileMenu(); document.querySelector('.nav-mobile-toggle').focus();
    }
  });
  document.querySelectorAll('.content-marquee-viewport').forEach(el => {
    el.tabIndex = 0; el.setAttribute('role', 'region');
    el.setAttribute('aria-label', (el.parentElement.querySelector('.content-marquee-label')?.textContent || 'Social posts').trim());
  });
  document.querySelectorAll('[onclick]').forEach(el => {
    if (el.tagName === 'DIV' && el.getAttribute('onclick').includes('window.open')) {
      el.setAttribute('role', 'link'); el.tabIndex = 0;
      el.addEventListener('keydown', event => { if (event.key === 'Enter') el.click(); });
    }
  });
  if (!prerendered) document.body.insertAdjacentHTML('beforeend', footerHTML);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const open = menu.classList.toggle('open');
  document.querySelector('.nav-mobile-toggle').setAttribute('aria-expanded', String(open));
}

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', injectNav);
if (typeof module !== 'undefined') module.exports = { navMarkup };
