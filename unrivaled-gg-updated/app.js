/* ════════════════════════════════════════════════════════════════
   UNRIVALED GG — Main JavaScript
   SPA page router, animations, counters, charts, forms, data
   ════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── SAFE LUCIDE INITIALIZATION ───────────────────────────────── */

  const lucide = {
    createIcons: function () {
      if (
        window.lucide &&
        typeof window.lucide.createIcons === 'function'
      ) {
        window.lucide.createIcons();
      }
    }
  };

  /* ── DATA ─────────────────────────────────────────────────────── */

  const PROJECTS = {
    s1: {
      id: 's1',
      season: 'Season 1',
      title: 'Apex Mini Cup — Season 1',
      game: 'PUBG Mobile',
      category: 'Tournament',
      year: '2026',
      img: 'assets/img/s1.png',
      desc: 'The inaugural Apex Mini Cup season. A two-day PUBG Mobile tournament that established the Unrivaled GG competitive format — broadcast live across four platforms to a combined 1.35 million views.',
      totalViews: '1,350,000',
      prize: 'USD $220',
      platforms: [
        { name: 'Instagram', icon: 'instagram', value: '279K', label: 'Unique accounts reached' },
        { name: 'Facebook', icon: 'facebook', value: '178K', label: 'Viewers' },
        { name: 'TikTok', icon: 'music-2', value: '143K', label: 'Viewers' },
        { name: 'YouTube — Day 1', icon: 'youtube', value: '500K', label: 'Views' },
        { name: 'YouTube — Day 2', icon: 'youtube', value: '350–400K', label: 'Views' }
      ],
      podium: [
        ['1st', 'Alter Ego', 'Champions'],
        ['2nd', 'Team Flash', 'Runner-Up'],
        ['3rd', 'AK Gold', '2nd Runner-Up']
      ],
      highlights: [
        'Two-day live broadcast across 4 platforms',
        '1.35M combined tournament views',
        'Community-first format design',
        'Professional match operations & results'
      ]
    },

    s2: {
      id: 's2',
      season: 'Season 2',
      title: 'Apex Mini Cup — Season 2',
      game: 'PUBG Mobile',
      category: 'Tournament',
      year: '2026',
      img: 'assets/img/s2.png',
      desc: 'Season 2 scaled everything: a larger prize pool, a distributed watch-party broadcast model and a step-change in audience reach — Instagram reach tripled and Facebook viewers grew 209%.',
      totalViews: '851K IG Reach',
      prize: 'USD $500',
      platforms: [
        { name: 'Instagram', icon: 'instagram', value: '851K', label: 'Unique accounts reached', growth: '+205%' },
        { name: 'Facebook', icon: 'facebook', value: '550K', label: 'Viewers', growth: '+209%' },
        { name: 'TikTok', icon: 'music-2', value: '102K', label: 'Viewers' },
        { name: 'YouTube — Own Channel', icon: 'youtube', value: '138.9K', label: 'Views' },
        { name: 'YouTube — Watchparty', icon: 'youtube', value: '358K', label: 'Multiple streamers' }
      ],
      podium: [
        ['1st', 'Mystic Maverick', 'Champions'],
        ['2nd', 'OSJA Esports', 'Runner-Up'],
        ['3rd', 'LGD Gamin', '2nd Runner-Up']
      ],
      highlights: [
        'Prize pool grew 127% ($220 → $500)',
        'Watch-party model: 358K via multiple streamers',
        'Instagram reach 3.05× Season 1',
        'Facebook viewers +209% season over season'
      ]
    }
  };

  const BLOGS = [
    {
      id: 'b1',
      cat: 'Case Study',
      title: 'Apex Mini Cup Season 1: 1.35M Views and Counting',
      date: '2026',
      img: 'assets/img/ues1.png',
      excerpt: 'How our inaugural PUBG Mobile season reached 1.35 million combined views across four platforms — and what we learned building it.',
      body: 'Season 1 of the Apex Mini Cup was our proof of concept: a two-day PUBG Mobile tournament broadcast across Instagram, Facebook, TikTok and YouTube. The result — 1,350,000 total views, with YouTube Day 1 alone pulling 500K. Instagram reached 279K unique accounts, Facebook 178K viewers and TikTok 143K. This article breaks down the format decisions, broadcast structure and community approach behind those numbers — and the lessons that shaped Season 2.'
    },
    {
      id: 'b2',
      cat: 'Case Study',
      title: 'Season 2 Growth: Instagram Reach Tripled to 851K',
      date: '2026',
      img: 'assets/img/ues2.png',
      excerpt: 'A 205% Instagram growth story — how a watch-party model and bigger prize pool transformed Season 2.',
      body: 'Season 2 delivered the growth story every organiser hopes for: Instagram unique reach grew from 279K to 851K (+205%), Facebook viewers from 178K to 550K (+209%), and the prize pool from $220 to $500 (+127%). The biggest structural change was the watch-party model — 358K views via multiple streamers alongside 138.9K on our own YouTube channel. This case study unpacks what worked, what shifted, and how we measure growth honestly.'
    },
    {
      id: 'b3',
      cat: 'Community',
      title: 'Building a Competitive Ecosystem for Pros and Underdogs',
      date: '2026',
      img: 'assets/img/gaming-house.jpg',
      excerpt: 'Why we design events where established teams and rising underdogs share the same stage — and how scrims fit in.',
      body: 'Our mission is to grow the esports community with a progressive environment for pros and underdogs. That means formats where anyone can qualify, practice scrims that keep teams sharp between events, and broadcasts that give every competitor a professional stage. In this piece we explain the ecosystem thinking behind Unrivaled GG events — and how community feedback shapes every season.'
    }
  ];

  const JOBS = [
    {
      title: 'Broadcast Producer (Example Role)',
      type: 'Full-Time • Remote',
      desc: 'Own live show production across tournament broadcasts — rundown, observer coordination and on-air quality. Example listing until vacancies are confirmed.'
    },
    {
      title: 'Tournament Operations Manager (Example Role)',
      type: 'Full-Time • Remote',
      desc: 'Run match operations, registration and results for competitive events. Example listing until vacancies are confirmed.'
    },
    {
      title: 'Community Manager (Example Role)',
      type: 'Full-Time • Remote',
      desc: 'Grow and engage our player and fan community across social platforms. Example listing until vacancies are confirmed.'
    },
    {
      title: 'Graphic Designer — Esports (Example Role)',
      type: 'Part-Time • Remote',
      desc: 'Design broadcast graphics, social content and event branding. Example listing until vacancies are confirmed.'
    }
  ];

  /* ── ROUTER ───────────────────────────────────────────────────── */

  const PAGES = [
    'home',
    'about',
    'services',
    'projects',
    'career',
    'blog',
    'contact'
  ];

  const TITLES = {
    home: 'UNRIVALED GG — Built to Redefine Competitive Esports',
    about: 'About Us | UNRIVALED GG',
    services: 'Services | UNRIVALED GG',
    projects: 'Projects | UNRIVALED GG',
    career: 'Career | UNRIVALED GG',
    blog: 'Blog | UNRIVALED GG',
    contact: 'Contact Us | UNRIVALED GG'
  };

  /* ── MOBILE MENU ELEMENTS ─────────────────────────────────────── */

  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  let menuOpen = false;

  function closeMobile() {
    menuOpen = false;

    if (mobileMenu) {
      mobileMenu.classList.add('hidden');
    }

    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    const menuIcon = document.getElementById('menuIcon');

    if (menuIcon) {
      menuIcon.setAttribute('data-lucide', 'menu');
    }

    lucide.createIcons();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      menuOpen = !menuOpen;

      if (mobileMenu) {
        mobileMenu.classList.toggle('hidden', !menuOpen);
      }

      menuBtn.setAttribute('aria-expanded', String(menuOpen));

      const menuIcon = document.getElementById('menuIcon');

      if (menuIcon) {
        menuIcon.setAttribute(
          'data-lucide',
          menuOpen ? 'x' : 'menu'
        );
      }

      lucide.createIcons();
    });
  }

  /* ── PAGE ROUTER ──────────────────────────────────────────────── */

  function showPage(page) {
    if (!PAGES.includes(page)) {
      page = 'home';
    }

    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
    });

    const el = document.getElementById('page-' + page);

    if (el) {
      el.classList.add('active');
    }

    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === page);
    });

    document.title = TITLES[page] || TITLES.home;

    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });

    closeMobile();

    requestAnimationFrame(() => {
      initReveals();
      initBars();
      animateCounters();
      drawGrowthChart();
    });
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-nav]');

    if (link) {
      e.preventDefault();

      const page = link.dataset.nav;

      history.replaceState(null, '', '#' + page);

      showPage(page);
    }
  });

  window.addEventListener('hashchange', () => {
    showPage(location.hash.replace('#', '') || 'home');
  });

  /* ── TICKER ───────────────────────────────────────────────────── */

  const tickerItems = [
    'UNRIVALED GG',
    'Apex Mini Cup Season 1 — 1.35M Views',
    'Season 2 — 851K Instagram Reach',
    'PUBG Mobile',
    'Est. 2026',
    'Built to Redefine Competitive Esports'
  ];

  const tickerHTML = tickerItems.map(t => `
    <span class="flex items-center gap-8">
      <span>${t}</span>
      <span class="w-1.5 h-1.5 rounded-full bg-black inline-block"></span>
    </span>
  `).join('');

  const ticker1 = document.getElementById('ticker1');
  const ticker2 = document.getElementById('ticker2');

  if (ticker1) ticker1.innerHTML = tickerHTML;
  if (ticker2) ticker2.innerHTML = tickerHTML;

  /* ── SCROLL REVEAL ────────────────────────────────────────────── */

  let revealObserver;

  function initReveals() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.page.active .reveal').forEach(el => {
        el.classList.add('visible');
      });
      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          revealObserver.unobserve(en.target);
        }
      });
    }, {
      threshold: 0.12
    });

    document.querySelectorAll('.page.active .reveal:not(.visible)')
      .forEach(el => revealObserver.observe(el));
  }

  /* ── COUNTERS ─────────────────────────────────────────────────── */

  function animateCounters() {
    document.querySelectorAll('.page.active [data-count]').forEach(el => {
      if (el.dataset.done) return;

      el.dataset.done = '1';

      const target = parseFloat(el.dataset.count);

      if (Number.isNaN(target)) return;

      const suffix = el.dataset.suffix || '';
      const compact = el.dataset.format === 'compact';
      const dur = 1600;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);

        el.textContent = compact
          ? (
              val >= 1000000
                ? (val / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M'
                : val.toLocaleString()
            )
          : val.toLocaleString() + suffix;

        if (p < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    });
  }

  /* ── BARS ─────────────────────────────────────────────────────── */

  function initBars() {
    document.querySelectorAll('.page.active .bar-fill').forEach(bar => {
      bar.style.width = '0';

      setTimeout(() => {
        bar.style.width = (bar.dataset.w || 0) + '%';
      }, 150);
    });
  }

  /* ── GROWTH CHART ─────────────────────────────────────────────── */

  function drawGrowthChart() {
    const line = document.getElementById('growthLine');
    const fill = document.getElementById('growthPath');

    if (!line) return;

    line.style.strokeDashoffset = '400';

    if (fill) {
      fill.style.opacity = '0';
    }

    setTimeout(() => {
      line.style.transition = 'stroke-dashoffset 1.6s ease';
      line.style.strokeDashoffset = '0';

      if (fill) {
        fill.style.transition = 'opacity 1s ease .5s';
        fill.style.opacity = '1';
      }
    }, 200);
  }

  /* ── RENDER: PROJECTS ─────────────────────────────────────────── */

  function projectCard(p) {
    return `
      <article class="card reveal" data-cat="tournament pubg">

        <div class="relative h-64 overflow-hidden">

          <img
            src="${p.img}"
            alt="${p.title} — ${p.game} tournament thumbnail"
            class="card-img w-full h-full object-cover"
            loading="lazy"
          >

          <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"></div>

          <div class="absolute top-4 left-4 flex gap-2">
            <span class="badge badge-yellow">${p.season}</span>
            <span class="badge badge-outline">${p.game}</span>
            <span class="badge badge-outline">${p.category}</span>
          </div>

        </div>

        <div class="p-6 md:p-7">

          <p class="text-[11px] tracking-[.2em] uppercase text-accent font-extrabold">
            ${p.year} • ${p.game}
          </p>

          <h3 class="font-display font-black text-2xl uppercase mt-1">
            ${p.title}
          </h3>

          <p class="text-neutral-400 text-sm leading-relaxed mt-3">
            ${p.desc}
          </p>

          <div class="flex items-center justify-between mt-5 pt-5 border-t border-custom">

            <span class="text-sm text-neutral-400">
              Prize Pool <b class="text-white font-display">${p.prize}</b>
            </span>

            <button
              onclick="openProject('${p.id}')"
              class="inline-flex items-center gap-2 font-extrabold text-sm uppercase text-accent hover:gap-3 transition-all"
            >
              View Details
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </button>

          </div>
        </div>

      </article>
    `;
  }

  const projectGrid = document.getElementById('projectGrid');

  if (projectGrid) {
    projectGrid.innerHTML =
      Object.values(PROJECTS).map(projectCard).join('');
  }

  /* Project filter */

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {

      document.querySelectorAll('[data-filter]').forEach(b => {
        b.classList.remove('active');
      });

      btn.classList.add('active');

      const f = btn.dataset.filter;

      document.querySelectorAll('#projectGrid article').forEach(card => {
        card.style.display =
          (f === 'all' || card.dataset.cat.includes(f)) ? '' : 'none';
      });

    });
  });

  /* ── PROJECT MODAL ────────────────────────────────────────────── */

  window.openProject = function (id) {
    const p = PROJECTS[id];

    if (!p) return;

    const modal = document.getElementById('projectModal');
    const content = document.getElementById('projectModalContent');

    if (!modal || !content) return;

    content.innerHTML = `

      <button
        onclick="closeProject()"
        class="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-black/70 border border-custom flex items-center justify-center hover:bg-accent hover:text-black transition"
        aria-label="Close project details"
      >
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="relative h-64 md:h-80">

        <img
          src="${p.img}"
          alt="${p.title} banner"
          class="w-full h-full object-cover rounded-t-[24px]"
        >

        <div class="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent rounded-t-[24px]"></div>

        <div class="absolute bottom-5 left-6 right-6">

          <div class="flex flex-wrap gap-2 mb-3">
            <span class="badge badge-yellow">${p.season}</span>
            <span class="badge badge-outline">${p.game}</span>
            <span class="badge badge-outline">${p.category}</span>
            <span class="badge badge-outline">${p.year}</span>
          </div>

          <h2 class="font-display font-black text-3xl md:text-4xl uppercase">
            ${p.title}
          </h2>

        </div>
      </div>

      <div class="p-6 md:p-8">

        <p class="text-neutral-300 leading-relaxed text-lg">
          ${p.desc}
        </p>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">

          <div class="bg-[#0B0B0B] rounded-xl border border-custom p-4 text-center">
            <p class="font-display font-black text-xl text-accent">${p.totalViews}</p>
            <p class="text-[10px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Headline Metric</p>
          </div>

          <div class="bg-[#0B0B0B] rounded-xl border border-custom p-4 text-center">
            <p class="font-display font-black text-xl">${p.prize}</p>
            <p class="text-[10px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Prize Pool</p>
          </div>

          <div class="bg-[#0B0B0B] rounded-xl border border-custom p-4 text-center">
            <p class="font-display font-black text-xl">${p.game}</p>
            <p class="text-[10px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Game Title</p>
          </div>

          <div class="bg-[#0B0B0B] rounded-xl border border-custom p-4 text-center">
            <p class="font-display font-black text-xl">${p.category}</p>
            <p class="text-[10px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Category</p>
          </div>

        </div>

        <h3 class="font-display font-extrabold uppercase text-lg mt-8 mb-4 flex items-center gap-2">
          <i data-lucide="bar-chart-3" class="w-5 h-5 text-accent"></i>
          Viewership by Platform
        </h3>

        <div class="overflow-x-auto">

          <table class="data-table">

            <thead>
              <tr>
                <th>Platform</th>
                <th>Result</th>
                <th>Metric</th>
                ${p.platforms.some(x => x.growth) ? '<th>Growth</th>' : ''}
              </tr>
            </thead>

            <tbody>
              ${p.platforms.map(x => `
                <tr>

                  <td class="font-bold">
                    <span class="inline-flex items-center gap-2">
                      <i data-lucide="${x.icon}" class="w-4 h-4 text-accent"></i>
                      ${x.name}
                    </span>
                  </td>

                  <td class="font-display font-black text-lg">${x.value}</td>

                  <td class="text-neutral-400">${x.label}</td>

                  ${p.platforms.some(y => y.growth)
                    ? `<td class="text-accent font-bold">${x.growth || '—'}</td>`
                    : ''
                  }

                </tr>
              `).join('')}
            </tbody>

          </table>
        </div>

        <h3 class="font-display font-extrabold uppercase text-lg mt-8 mb-4 flex items-center gap-2">
          <i data-lucide="trophy" class="w-5 h-5 text-accent"></i>
          Tournament Podium
        </h3>

        <div class="grid sm:grid-cols-3 gap-3">

          ${p.podium.map((r, i) => `
            <div class="rounded-xl border ${
              i === 0
                ? 'border-[#F5E500] bg-[#F5E500]/10'
                : 'border-custom bg-[#0B0B0B]'
            } p-4 text-center">

              <p class="font-anton text-2xl ${i === 0 ? 'text-accent' : ''}">
                ${r[0]}
              </p>

              <p class="font-bold mt-1">${r[1]}</p>
              <p class="text-xs text-neutral-400">${r[2]}</p>

            </div>
          `).join('')}

        </div>

        <h3 class="font-display font-extrabold uppercase text-lg mt-8 mb-4 flex items-center gap-2">
          <i data-lucide="sparkles" class="w-5 h-5 text-accent"></i>
          Highlights
        </h3>

        <ul class="space-y-2 text-sm text-neutral-300">

          ${p.highlights.map(h => `
            <li class="flex gap-2">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-accent shrink-0 mt-0.5"></i>
              ${h}
            </li>
          `).join('')}

        </ul>

        <div class="flex flex-wrap gap-4 mt-8">

          <a href="#contact" data-nav="contact" onclick="closeProject()" class="btn-primary">
            Partner on the Next Season
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>

          <button onclick="closeProject()" class="btn-outline">
            Back to Projects
          </button>

        </div>

      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    document.body.style.overflow = 'hidden';

    lucide.createIcons();
  };

  window.closeProject = function () {
    const modal = document.getElementById('projectModal');

    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');

    document.body.style.overflow = '';
  };

  const projectModal = document.getElementById('projectModal');

  if (projectModal) {
    projectModal.addEventListener('click', e => {
      if (e.target === projectModal) {
        closeProject();
      }
    });
  }

  /* ── RENDER: BLOGS ───────────────────────────────────────────── */

  function blogCard(b) {
    return `
      <article class="card reveal" data-bcat="${b.cat}">

        <div class="relative h-48 overflow-hidden">

          <img
            src="${b.img}"
            alt="${b.title}"
            class="card-img w-full h-full object-cover"
            loading="lazy"
          >

          <div class="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent"></div>

          <span class="absolute top-4 left-4 badge badge-yellow">
            ${b.cat}
          </span>

        </div>

        <div class="p-6">

          <p class="text-xs text-neutral-500 font-bold uppercase tracking-wider flex items-center gap-2">
            <i data-lucide="calendar" class="w-3.5 h-3.5 text-accent"></i>
            ${b.date} • Unrivaled GG
          </p>

          <h3 class="font-display font-extrabold text-xl leading-snug mt-2">
            ${b.title}
          </h3>

          <p class="text-neutral-400 text-sm leading-relaxed mt-2">
            ${b.excerpt}
          </p>

          <button
            onclick="openBlog('${b.id}')"
            class="inline-flex items-center gap-2 mt-4 font-extrabold text-sm uppercase text-accent hover:gap-3 transition-all"
          >
            Read More
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>

        </div>
      </article>
    `;
  }

  const blogGrid = document.getElementById('blogGrid');
  const homeBlogs = document.getElementById('homeBlogs');
  const featuredBlog = document.getElementById('featuredBlog');

  if (blogGrid) {
    blogGrid.innerHTML =
      BLOGS.slice(1).map(blogCard).join('');
  }

  if (homeBlogs) {
    homeBlogs.innerHTML =
      BLOGS.slice(0, 3).map(blogCard).join('');
  }

  if (featuredBlog && BLOGS.length) {
    featuredBlog.innerHTML = (() => {
      const b = BLOGS[0];

      return `
        <article class="card grid lg:grid-cols-2 reveal">

          <div class="relative min-h-[260px]">

            <img
              src="${b.img}"
              alt="${b.title}"
              class="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            >

            <span class="absolute top-4 left-4 badge badge-yellow">
              Featured • ${b.cat}
            </span>

          </div>

          <div class="p-8 md:p-10 flex flex-col justify-center">

            <p class="text-xs text-neutral-500 font-bold uppercase tracking-wider flex items-center gap-2">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-accent"></i>
              ${b.date} • Unrivaled GG
            </p>

            <h2 class="font-display font-black text-3xl md:text-4xl leading-tight mt-3">
              ${b.title}
            </h2>

            <p class="text-neutral-400 leading-relaxed mt-3">
              ${b.excerpt}
            </p>

            <button
              onclick="openBlog('${b.id}')"
              class="btn-primary mt-6 self-start"
            >
              Read Featured Article
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>

          </div>
        </article>
      `;
    })();
  }

  /* Blog filter */

  document.querySelectorAll('[data-bfilter]').forEach(btn => {
    btn.addEventListener('click', () => {

      document.querySelectorAll('[data-bfilter]').forEach(b => {
        b.classList.remove('active');
      });

      btn.classList.add('active');

      const f = btn.dataset.bfilter;

      document.querySelectorAll('#blogGrid article').forEach(card => {
        card.style.display =
          (f === 'all' || card.dataset.bcat === f) ? '' : 'none';
      });

    });
  });

  /* ── BLOG MODAL ───────────────────────────────────────────────── */

  window.openBlog = function (id) {
    const b = BLOGS.find(x => x.id === id);

    if (!b) return;

    const modal = document.getElementById('blogModal');
    const content = document.getElementById('blogModalContent');

    if (!modal || !content) return;

    content.innerHTML = `

      <button
        onclick="closeBlog()"
        class="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-black/70 border border-custom flex items-center justify-center hover:bg-accent hover:text-black transition"
        aria-label="Close article"
      >
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="relative h-56 md:h-72">

        <img
          src="${b.img}"
          alt="${b.title}"
          class="w-full h-full object-cover rounded-t-[24px]"
        >

        <div class="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent rounded-t-[24px]"></div>

        <span class="absolute bottom-5 left-6 badge badge-yellow">
          ${b.cat}
        </span>

      </div>

      <div class="p-6 md:p-8">

        <p class="text-xs text-neutral-500 font-bold uppercase tracking-wider flex items-center gap-2">
          <i data-lucide="calendar" class="w-3.5 h-3.5 text-accent"></i>
          ${b.date} • By Unrivaled GG
        </p>

        <h2 class="font-display font-black text-3xl leading-tight mt-3">
          ${b.title}
        </h2>

        <p class="text-neutral-300 leading-relaxed mt-5 text-[17px]">
          ${b.body}
        </p>

        <div class="flex flex-wrap gap-4 mt-8 pt-6 border-t border-custom">

          <a href="#projects" data-nav="projects" onclick="closeBlog()" class="btn-primary">
            See Our Projects
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>

          <button onclick="closeBlog()" class="btn-outline">
            Back to Blog
          </button>

        </div>

      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    document.body.style.overflow = 'hidden';

    lucide.createIcons();
  };

  window.closeBlog = function () {
    const modal = document.getElementById('blogModal');

    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');

    document.body.style.overflow = '';
  };

  const blogModal = document.getElementById('blogModal');

  if (blogModal) {
    blogModal.addEventListener('click', e => {
      if (e.target === blogModal) {
        closeBlog();
      }
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeProject();
      closeBlog();
    }
  });

  /* ── RENDER: JOBS ─────────────────────────────────────────────── */

  const jobList = document.getElementById('jobList');

  if (jobList) {
    jobList.innerHTML = JOBS.map((j, i) => `

      <div class="card p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 reveal ${i > 0 ? 'reveal-d' + i : ''}">

        <div>

          <h3 class="font-display font-extrabold text-xl">
            ${j.title}
          </h3>

          <p class="text-sm text-accent font-bold mt-1 flex items-center gap-2">
            <i data-lucide="clock" class="w-4 h-4"></i>
            ${j.type}
          </p>

          <p class="text-neutral-400 text-sm leading-relaxed mt-2 max-w-2xl">
            ${j.desc}
          </p>

        </div>

        <a href="#contact" data-nav="contact" class="btn-outline shrink-0 !py-3">
          Apply
          <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
        </a>

      </div>

    `).join('');
  }

  /* ── FORM VALIDATION ──────────────────────────────────────────── */

  function showToast(msg) {
    const t = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');

    if (!t || !toastMsg) return;

    toastMsg.textContent = msg;

    t.classList.add('show');

    setTimeout(() => {
      t.classList.remove('show');
    }, 4200);
  }

  function validateField(input, errEl, test) {
    if (!input || !errEl) return false;

    const ok = test(input.value.trim());

    input.classList.toggle('error', !ok);
    errEl.classList.toggle('show', !ok);

    return ok;
  }

  const emailTest = v =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  function bindForm(formId, fields, successMsg) {
    const form = document.getElementById(formId);

    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();

      let allOk = true;

      fields.forEach(f => {
        const input = document.getElementById(f.id);
        const err = document.getElementById(f.id + '-err');

        if (!validateField(input, err, f.test)) {
          allOk = false;
        }
      });

      if (!allOk) {
        showToast('Please fix the highlighted fields and try again.');
        return;
      }

      showToast(successMsg);

      form.reset();

      form.querySelectorAll('.field').forEach(el => {
        el.classList.remove('error');
      });
    });

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const err = document.getElementById(f.id + '-err');

      if (!input) return;

      input.addEventListener('input', () => {
        input.classList.remove('error');

        if (err) {
          err.classList.remove('show');
        }
      });
    });
  }

  bindForm('contactForm', [
    { id: 'cf-name', test: v => v.length >= 2 },
    { id: 'cf-email', test: emailTest },
    { id: 'cf-subject', test: v => v.length >= 3 },
    { id: 'cf-message', test: v => v.length >= 20 }
  ], 'Message prepared! Connect a backend to start receiving submissions — or email hello@unrivaledgg.com.');

  /* ── HEADER / BACK TO TOP / TILT ───────────────────────────────── */

  const header = document.getElementById('siteHeader');
  const backTop = document.getElementById('backTop');

  window.addEventListener('scroll', () => {

    if (header) {
      header.style.boxShadow =
        window.scrollY > 10
          ? '0 10px 30px rgba(0,0,0,.5)'
          : 'none';
    }

    if (backTop) {
      backTop.classList.toggle('show', window.scrollY > 600);
    }

  }, { passive: true });

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  document.querySelectorAll('.tilt').forEach(card => {

    card.addEventListener('mousemove', e => {

      const r = card.getBoundingClientRect();

      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-6px)`;

    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });

  });

  /* ── INIT ─────────────────────────────────────────────────────── */

  function initializeApp() {
    const year = document.getElementById('year');

    if (year) {
      year.textContent = new Date().getFullYear();
    }

    lucide.createIcons();

    showPage(location.hash.replace('#', '') || 'home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
  } else {
    initializeApp();
  }

})();