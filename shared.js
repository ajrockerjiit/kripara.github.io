/* shared.js — inject nav and footer on every page */
const LOGO_SVG = `<svg class="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="40" height="40" rx="8" fill="#0A1628"/>
  <path d="M20 6L8 12V22C8 28.6 13.2 34.8 20 36C26.8 34.8 32 28.6 32 22V12L20 6Z" fill="none" stroke="#00D4FF" stroke-width="1.8"/>
  <path d="M20 10L11 15V22C11 26.8 15 31.2 20 32.4C25 31.2 29 26.8 29 22V15L20 10Z" fill="rgba(0,102,204,0.28)" stroke="#0066CC" stroke-width="1.2"/>
  <path d="M15 20L18.5 23.5L25 17" stroke="#00D4FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle class="pulse" cx="20" cy="20" r="2.5" fill="#00E5A0"/>
</svg>`;

const NAV_LINKS = [
  {href:'index.html',label:'Home'},
  {href:'services.html',label:'Services'},
  {href:'about.html',label:'About Us'},
  {href:'pricing.html',label:'Pricing'},
  {href:'casestudies.html',label:'Case Studies'},
  {href:'contact.html',label:'Contact'},
];

function injectNav(activePage){
  const links = NAV_LINKS.map(l=>`<li><a href="${l.href}" class="${l.label===activePage?'active':''}">${l.label}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin',`
    <nav>
      <a href="index.html" class="logo">
        ${LOGO_SVG}
        <div>
          <div class="logo-text">KriPaRa</div>
          <div class="logo-sub">Technology &amp; Consultant</div>
        </div>
      </a>
      <ul class="nav-links">${links}</ul>
      <a href="contact.html" class="nav-cta">Get Protected →</a>
    </nav>`);
}

function injectFooter(){
  document.body.insertAdjacentHTML('beforeend',`
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo" style="margin-bottom:12px;display:inline-flex">
            ${LOGO_SVG}
            <div style="margin-left:10px">
              <div class="logo-text">KriPaRa</div>
              <div class="logo-sub">Technology &amp; Consultant</div>
            </div>
          </a>
          <p>Security-first Managed IT and Cybersecurity Services — helping enterprises operate reliably, securely, and at scale.</p>
        </div>
        <div class="footer-col">
          <h5>Services</h5>
          <a href="services.html">IT Infrastructure</a>
          <a href="services.html">Managed Security</a>
          <a href="services.html">VAPT</a>
          <a href="services.html">Audit &amp; Compliance</a>
          <a href="services.html">GRC</a>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <a href="about.html">About Us</a>
          <a href="casestudies.html">Case Studies</a>
          <a href="pricing.html">Pricing</a>
          <a href="contact.html">Careers</a>
        </div>
        <div class="footer-col">
          <h5>Contact</h5>
          <a href="contact.html">Get in Touch</a>
          <a href="contact.html">Schedule a Review</a>
          <a href="mailto:info@kripara.com">info@kripara.com</a>
          <a href="tel:+911234567890">+91 123 456 7890</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 KriPaRa Technology &amp; Consultant Services. All rights reserved.</p>
        <div class="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>`);
}
