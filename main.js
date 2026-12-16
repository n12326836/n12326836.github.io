/* Joy Sun portfolio: small, progressive enhancements only.
   The page is complete without this file. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Role-specific versions. Send a different link with each application:
       ?for=ai       AI Applications & Product
       ?for=dev      Software & Frontend Development
       ?for=support  IT & Application Support
     No parameter shows the general version written in index.html. */
  var VERSIONS = {
    ai: {
      role: 'AI Applications & Product',
      title: 'IT graduate building <em>AI applications</em> around real users.',
      lead: 'I built an LLM-connected research assistant tested with 7 researchers and a voice AI assistant on LLM APIs, and co-authored 4 IEEE papers in machine learning.',
      order: ['metallum', 'aimmi', 'drbot', 'spdms', 'travelly']
    },
    dev: {
      role: 'Software & Frontend Development',
      title: 'Front-end and full-stack developer with <em>production</em> experience.',
      lead: 'I launched a Laravel and Stripe payment flow on a live platform, and led the front end of a government client system to sign-off.',
      order: ['aimmi', 'spdms', 'metallum', 'drbot', 'travelly']
    },
    support: {
      role: 'IT & Application Support',
      title: 'IT graduate who keeps systems <em>working for people</em>.',
      lead: 'I give desk-side IT support at UQ, fixed production bugs at AImmi, and wrote the user guide for a government client system.',
      order: ['aimmi', 'spdms', 'drbot', 'metallum', 'travelly']
    }
  };
  var ALIASES = { frontend: 'dev', software: 'dev', developer: 'dev', it: 'support', helpdesk: 'support', implementation: 'support' };

  var key = '';
  try { key = (new URLSearchParams(location.search).get('for') || '').toLowerCase(); } catch (e) {}
  var version = VERSIONS[ALIASES[key] || key];
  if (version) {
    document.querySelectorAll('[data-v]').forEach(function (el) {
      var text = version[el.getAttribute('data-v')];
      if (text) el.innerHTML = text;
    });
    var list = document.querySelector('.projects');
    version.order.forEach(function (id) {
      var el = document.getElementById(id);
      if (list && el) list.appendChild(el);
    });
    document.title = 'Yue (Joy) Sun | ' + version.role;
  }

  // Nav hairline once the page scrolls
  var nav = document.querySelector('.site-nav');
  function onScrollNav() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  // Reveal sections as they enter the viewport
  var revealed = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    revealed.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    revealed.forEach(function (el) { io.observe(el); });
  }
})();
