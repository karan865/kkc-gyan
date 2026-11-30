/* Prototype-only helper: injects the shared website header + footer.
   In production these are src/site/layout/SiteHeader.tsx and SiteFooter.astro. */
(function () {
  const page = document.body.dataset.page || '';
  const on = (id) => (id === page ? 'on' : '');

  const header = document.getElementById('siteHeader');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = `
    <div class="container">
      <a class="logo" href="home.html"><span class="logo-mark">🎯</span><span>SSC CGL <b>Practice</b></span></a>
      <nav class="nav">
        <div class="dd">
          <a href="exam.html" class="${on('exam')}">Exams <i data-lucide="chevron-down" class="i-14"></i></a>
          <div class="dd-menu mega">
            <div class="mega-side">
              <a class="on" href="exam.html"><span class="exam-logo" style="width:30px;height:30px;font-size:15px;background:#eff6ff">🏆</span>SSC CGL</a>
              <a href="exam.html"><span class="exam-logo" style="width:30px;height:30px;font-size:15px;background:#ecfdf5">🏛️</span>JPSC CCE</a>
              <a href="home.html#exams" style="color:var(--text-3);font-weight:500"><i data-lucide="clock" class="i-16"></i>More coming soon</a>
            </div>
            <div class="mega-col">
              <h4>Practice by subject</h4>
              <a href="subject.html">Quantitative Aptitude</a><a href="subject.html">General Intelligence &amp; Reasoning</a>
              <a href="subject.html">English Comprehension</a><a href="subject.html">General Awareness</a><a href="subject.html">Mathematical Abilities (Tier 2)</a>
            </div>
            <div class="mega-col">
              <h4>SSC CGL</h4>
              <a href="exam.html">Exam overview</a><a href="exam.html#syllabus">Syllabus &amp; modules</a><a href="mock-tests.html">Full mock tests</a>
              <a href="performance.html">My analytics</a><a href="plan.html">Today's study plan</a>
            </div>
          </div>
        </div>
        <a href="exam.html#syllabus" class="${on('practice')}">Practice</a>
        <a href="mock-tests.html" class="${on('mock')}">Mock Tests</a>
        <a href="plan.html" class="${on('plan')}">Study Plan</a>
        <a href="revision.html" class="${on('revision')}">Revision</a>
        <a href="performance.html" class="${on('performance')}">Analytics</a>
        <div class="dd">
          <a href="#" class="${on('more')}">More <i data-lucide="chevron-down" class="i-14"></i></a>
          <div class="dd-menu menu-list">
            <a href="bookmarks.html"><i data-lucide="bookmark" class="i-16"></i>Bookmarks</a>
            <a href="settings.html"><i data-lucide="settings" class="i-16"></i>Settings</a>
            <a href="settings.html#data"><i data-lucide="download" class="i-16"></i>Backup progress</a>
            <a href="home.html#how"><i data-lucide="circle-help" class="i-16"></i>How it works</a>
            <a href="#" id="themeBtn"><i data-lucide="moon" class="i-16"></i>Dark mode</a>
          </div>
        </div>
      </nav>
      <div class="header-search"><i data-lucide="search" class="i-16"></i><span>Search…</span><span class="kbd">Ctrl K</span></div>
      <button class="lang-btn" title="Question language"><i data-lucide="languages" class="i-16"></i>EN+हिं</button>
      <a class="btn btn-primary" href="dashboard.html">My Dashboard</a>
    </div>`;
  }

  const footer = document.getElementById('siteFooter');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = `
    <div class="container">
      <div class="cols">
        <div>
          <a class="logo" href="home.html" style="color:#fff"><span class="logo-mark">🎯</span><span>SSC CGL <b style="color:#60a5fa">Practice</b></span></a>
          <p style="margin-top:14px;font-size:13.5px;line-height:1.7;max-width:280px">Free bilingual practice, real-exam mock tests and smart revision for SSC CGL and JPSC. Works offline, no sign-up.</p>
        </div>
        <div><h4>Exams</h4><a href="exam.html">SSC CGL</a><a href="exam.html">JPSC Combined Civil Services</a><a href="home.html#exams">All exams</a></div>
        <div><h4>Prepare</h4><a href="exam.html#syllabus">Topic practice</a><a href="mock-tests.html">Mock tests</a><a href="plan.html">Daily study plan</a><a href="revision.html">Revision</a></div>
        <div><h4>Your data</h4><a href="dashboard.html">My dashboard</a><a href="performance.html">Analytics</a><a href="bookmarks.html">Bookmarks</a><a href="settings.html#data">Backup &amp; restore</a></div>
        <div><h4>About</h4><a href="home.html#why">Why us</a><a href="home.html#how">How it works</a><a href="settings.html#about">About this app</a></div>
      </div>
      <div class="bottom"><span>© 2026 SSC CGL Practice · Independent practice platform, not affiliated with SSC or JPSC.</span><span>📦 4,568 questions · Progress saved on this device</span></div>
    </div>`;
  }

  document.body.insertAdjacentHTML('beforeend', '<div class="note-proto">Design prototype — static data. <a href="index.html">All pages</a></div>');
  if (window.lucide) window.lucide.createIcons();
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#themeBtn')) return;
    const r = document.documentElement;
    r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark';
  });
})();
