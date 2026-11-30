/* Prototype-only helper: injects the shared sidebar + topbar so every page
   stays consistent. In production this is src/desktop/shell/AppShell.tsx. */
(function () {
  const page = document.body.dataset.page || '';
  const crumb = document.body.dataset.crumb || '';

  const NAV = [
    { group: 'Learn', items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', href: 'dashboard.html' },
      { id: 'syllabus', label: 'Syllabus & Subjects', icon: 'library-big', href: 'subjects.html' },
      { id: 'plan', label: "Today's Plan", icon: 'calendar-check-2', href: 'plan.html', count: '2/5' },
      { id: 'revision', label: 'Revision', icon: 'rotate-ccw', href: 'revision.html', count: '18', hot: true },
    ]},
    { group: 'Test', items: [
      { id: 'mock', label: 'Mock Tests', icon: 'timer', href: 'mock-hub.html' },
      { id: 'bookmarks', label: 'Bookmarks', icon: 'bookmark', href: 'bookmarks.html', count: '24' },
    ]},
    { group: 'Analyse', items: [
      { id: 'performance', label: 'Performance', icon: 'chart-no-axes-combined', href: 'performance.html' },
    ]},
  ];

  const side = document.getElementById('sidebar');
  if (side) {
    side.className = 'sidebar';
    side.innerHTML = `
      <a class="brand" href="index.html">
        <div class="brand-mark">🎯</div>
        <div><div class="brand-name">SSC CGL Practice</div><div class="brand-sub">Exam Preparation Suite</div></div>
      </a>
      <a class="exam-switch" href="exam-select.html" title="Switch exam">
        <div class="ico">🏆</div>
        <div class="grow"><div class="t">SSC CGL</div><div class="s">Tier I & II • 1,974 Qs</div></div>
        <i data-lucide="chevrons-up-down" class="i-16"></i>
      </a>
      ${NAV.map(g => `
        <nav class="nav-group">
          <div class="nav-label">${g.group}</div>
          ${g.items.map(it => `
            <a class="nav-item ${it.id === page ? 'active' : ''}" href="${it.href}">
              <i data-lucide="${it.icon}"></i>${it.label}
              ${it.count ? `<span class="count ${it.hot ? 'hot' : ''}">${it.count}</span>` : ''}
            </a>`).join('')}
        </nav>`).join('')}
      <div class="sidebar-foot">
        <div class="streak-mini">
          <div class="row between"><span style="font-size:12px;color:#fdba74;font-weight:700">STUDY STREAK</span><span>🔥</span></div>
          <div class="big">12 days</div>
          <div style="font-size:11.5px;color:#fed7aa">Best: 21 days • Today pending</div>
          <div class="week-dots"><span class="on"></span><span class="on"></span><span class="on"></span><span class="on"></span><span class="on"></span><span class="on"></span><span></span></div>
        </div>
        <a class="nav-item ${page === 'settings' ? 'active' : ''}" href="settings.html"><i data-lucide="settings"></i>Settings</a>
      </div>`;
  }

  const top = document.getElementById('topbar');
  if (top) {
    top.className = 'topbar';
    top.innerHTML = `
      <div class="crumbs">${crumb}</div>
      <div class="search"><i data-lucide="search" class="i-16"></i><span>Search subjects, topics, pages…</span><span class="kbd">Ctrl K</span></div>
      <div class="seg" title="Question language"><button class="on">Both</button><button>EN</button><button class="hi">हिं</button></div>
      <button class="icon-btn" id="themeBtn" title="Toggle theme"><i data-lucide="moon" class="i-16"></i></button>
      <button class="icon-btn" title="Keyboard shortcuts (?)"><i data-lucide="keyboard" class="i-16"></i></button>
      <div class="avatar" title="Local profile">AS</div>`;
  }

  document.body.insertAdjacentHTML('beforeend',
    '<div class="note-proto">Design prototype — static data. <a href="index.html">All screens</a></div>');

  function icons() { if (window.lucide) window.lucide.createIcons(); }
  icons();
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#themeBtn');
    if (!b) return;
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  });
})();
