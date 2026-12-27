/* Shared Executive Navigation (with Hover Industries Mega-Dropdown) + Footer for Hudson Software Studio */
(function () {
  const path = location.pathname.replace(/\/+$/, '') || '/';

  const INDUSTRIES = [
    {
      slug: 'real-estate',
      href: '/industries/real-estate',
      name: 'Real Estate & Brokerages',
      desc: 'Listings, open houses, board packets & leases',
      badge: '5 Tools • 20% Off',
      img: '/images/suite-realestate.jpg'
    },
    {
      slug: 'contractors',
      href: '/industries/contractors',
      name: 'Contractors & Trades',
      desc: 'Truck invoices, change orders, bids & COIs',
      badge: '5 Tools • 20% Off',
      img: '/images/suite-contractors.jpg'
    },
    {
      slug: 'agencies',
      href: '/industries/agencies',
      name: 'Agencies & Design Studios',
      desc: 'Brand voice, client kickoffs & case studies',
      badge: '5 Tools • 20% Off',
      img: '/images/suite-agencies.jpg'
    },
    {
      slug: 'hospitality',
      href: '/industries/hospitality',
      name: 'Hospitality & Med-Spas',
      desc: 'Review replies, waitlist auto-fill & SOPs',
      badge: '4 Tools • 15% Off',
      img: '/images/suite-hospitality.jpg'
    }
  ];

  const isIndustry = path.startsWith('/industries/');
  const isPricing = path === '/pricing' || path === '/custom-bundle';
  const isSample = path === '/sample';
  const isHome = path === '/';

  const navHost = document.getElementById('siteNav');
  if (navHost) {
    navHost.innerHTML = `
      <header class="nav">
        <div class="container nav-inner">
          <a href="/" class="brand">
            <span class="brand-mark">
              <svg class="ico" viewBox="0 0 24 24" style="color:#fff;"><path d="M12 3L3 8l9 5 9-5-9-5z"/><path d="M3 16l9 5 9-5"/><path d="M3 12l9 5 9-5"/></svg>
            </span>
            <span>Hudson Software Studio</span>
          </a>

          <nav class="nav-links" aria-label="Main Navigation">
            <a href="/" class="${isHome ? 'nav-active' : ''}">Home</a>

            <div class="nav-dropdown" id="industriesDropdown">
              <button type="button" class="nav-drop-trigger ${isIndustry ? 'nav-active' : ''}" aria-haspopup="true" aria-expanded="false" id="industriesTrigger">
                <span>Industries</span>
                <svg class="ico chev" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="mega-menu" role="menu">
                <div class="mega-head">
                  <span>Choose Your Profession</span>
                  <span class="pill pill-emerald" style="font-size:11px;padding:3px 9px;">Dedicated Suites • Up to 20% Off</span>
                </div>
                <div class="mega-grid">
                  ${INDUSTRIES.map((ind) => `
                    <a href="${ind.href}" class="mega-item ${path === ind.href ? 'mega-active' : ''}" role="menuitem">
                      <img src="${ind.img}" alt="${ind.name}" class="mega-thumb" />
                      <div class="mega-meta">
                        <div class="mega-title">${ind.name}</div>
                        <div class="mega-desc">${ind.desc}</div>
                        <span class="mega-badge">${ind.badge}</span>
                      </div>
                    </a>
                  `).join('')}
                </div>
                <div class="mega-foot">
                  <span>Need tools across different teams?</span>
                  <a href="/pricing">Build a Custom Bundle →</a>
                </div>
              </div>
            </div>

            <a href="/pricing" class="${isPricing ? 'nav-active' : ''}">Build a Bundle</a>
            <a href="/sample" class="${isSample ? 'nav-active' : ''}">Free Sample</a>
          </nav>

          <div class="nav-actions">
            <a href="/portal" class="btn btn-secondary btn-sm">Sign In</a>
            <a href="/sample" class="btn btn-primary btn-sm">Get Free Sample</a>
            <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle Menu">
              <svg class="ico" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobileDrawer">
          <div class="container mobile-drawer-inner">
            <div class="mobile-label">Industries</div>
            ${INDUSTRIES.map((ind) => `<a href="${ind.href}" class="mobile-link">${ind.name} <span>→</span></a>`).join('')}
            <div class="mobile-label" style="margin-top:14px;">Explore</div>
            <a href="/" class="mobile-link">Home <span>→</span></a>
            <a href="/pricing" class="mobile-link">Build a Custom Bundle <span>→</span></a>
            <a href="/sample" class="mobile-link">Request Free Custom Sample <span>→</span></a>
            <a href="/portal" class="mobile-link">Subscriber Sign In <span>→</span></a>
          </div>
        </div>
      </header>
    `;

    // Support both hover (desktop via CSS) and click/touch toggle
    const dd = document.getElementById('industriesDropdown');
    const trig = document.getElementById('industriesTrigger');
    if (dd && trig) {
      trig.addEventListener('click', (e) => {
        e.preventDefault();
        const open = dd.classList.toggle('open');
        trig.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('open');
          trig.setAttribute('aria-expanded', 'false');
        }
      });
    }
    const mobBtn = document.getElementById('mobileMenuBtn');
    const mobDrawer = document.getElementById('mobileDrawer');
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener('click', () => mobDrawer.classList.toggle('open'));
    }
  }

  const footHost = document.getElementById('siteFooter');
  if (footHost) {
    footHost.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="/" class="brand" style="margin-bottom:10px;">
                <span class="brand-mark">
                  <svg class="ico" viewBox="0 0 24 24" style="color:#fff;"><path d="M12 3L3 8l9 5 9-5-9-5z"/><path d="M3 16l9 5 9-5"/><path d="M3 12l9 5 9-5"/></svg>
                </span>
                <span>Hudson Software Studio</span>
              </a>
              <p style="margin:0;max-width:290px;">Purpose-built workflow suites designed by operators who lived the paperwork—for modern real estate, contracting, agency, and hospitality teams.</p>
            </div>
            <div>
              <h4>Industries</h4>
              <a href="/industries/real-estate">Real Estate &amp; Brokerages</a>
              <a href="/industries/contractors">Contractors &amp; Trades</a>
              <a href="/industries/agencies">Agencies &amp; Design Studios</a>
              <a href="/industries/hospitality">Hospitality &amp; Med-Spas</a>
            </div>
            <div>
              <h4>Platform</h4>
              <a href="/pricing">Build a Custom Bundle</a>
              <a href="/sample">Request Free Custom Sample</a>
              <a href="/portal">Subscriber Sign In</a>
            </div>
            <div>
              <h4>Company</h4>
              <p style="margin:0;font-size:12px;line-height:1.6;">Administrative productivity software. Subscribers review and approve every deliverable prior to client use.</p>
            </div>
          </div>
          <div class="between" style="padding-top:22px;font-size:12px;color:var(--subtle);">
            <span>© 2026 Hudson Software Studio LLC. All rights reserved.</span>
            <a href="/admin" style="color:var(--subtle);">Studio Admin</a>
          </div>
        </div>
      </footer>
    `;
  }
})();
