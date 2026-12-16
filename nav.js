// nav.js — shared navigation and footer.
// One menu on every page (Dec 2026 simplification): Work, Speaking, About and
// Book a call. No hamburger: the four fit on one row down to phones.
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
  const links = [
    { href: `${root}work`, label: 'Work', key: 'work' },
    { href: `${root}speaking`, label: 'Speaking', key: 'speaking' },
    { href: `${root}about`, label: 'About', key: 'about' },
  ];
  const linkHTML = l => `<a href="${l.href}"${current === l.key ? ' aria-current="page"' : ''}>${l.label}</a>`;
  // Book a call goes to the contact band at the bottom of the homepage.
  const track = section => `onclick="if(typeof va==='function'){va('event',{name:'cta_click',data:{cta:'primary',section:'${section}'}})}"`;

  const navHTML = `
      <a class="skip" href="#main-content">Skip to content</a>
      <header class="nav">
        <div class="container nav-in">
          <a class="wordmark" href="${root}">Akshat Kharbanda <span>The Business Backpacker</span></a>
          <nav class="nav-links" aria-label="Main navigation">
            ${links.map(linkHTML).join('\n            ')}
            <a class="btn btn-sm nav-talk" href="${root}#contact" ${track('nav')}>Book a call</a>
          </nav>
        </div>
      </header>
    `;

  const footerHTML = `
      <footer class="footer">
        <div class="container footer-in">
          <p class="footer-name">Akshat Kharbanda, ${year}</p>
          <a class="footer-book" href="${root}#contact" ${track('footer')}>Book a call</a>
          <nav class="footer-links" aria-label="Elsewhere">
            <a href="https://linkedin.com/in/akshat-kharbanda" target="_blank" rel="noopener">LinkedIn</a>
            <a href="https://www.instagram.com/thebusinessbackpacker/" target="_blank" rel="noopener">Instagram</a>
            <a href="https://thebusinessbackpacker.substack.com" target="_blank" rel="noopener">Substack</a>
            <a href="mailto:workwithakshatkharbanda@gmail.com" onclick="if(typeof va==='function'){va('event',{name:'mailto_click',data:{location:'footer'}})}">Email</a>
          </nav>
        </div>
      </footer>
    `;

  return { navHTML, footerHTML };
}

function injectNav() {
  const main = document.querySelector('main');
  if (main) { main.id = 'main-content'; main.tabIndex = -1; main.setAttribute('aria-label', document.title.split(' · ')[0]); }
  const prerendered = !!document.querySelector('body > .nav');
  const { navHTML, footerHTML } = navMarkup(getCurrentPage(), getRoot(), new Date().getFullYear());
  if (!prerendered) document.body.insertAdjacentHTML('afterbegin', navHTML);
  if (!prerendered) document.body.insertAdjacentHTML('beforeend', footerHTML);
}

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', injectNav);
if (typeof module !== 'undefined') module.exports = { navMarkup };
