// Accessibility enhancements that don't change how the site looks.
// Loaded on every page with: <script src="js/a11y.js" defer></script>
(function () {
  // 1. "Skip to main content" link (visible only when focused with Tab).
  const main = document.querySelector('#mainWorkspace, #modulesContainer, .formContainer, #mainContent, .welcomeContainer');
  if (main) {
    if (!main.id) main.id = 'main-content';
    if (main.tagName !== 'MAIN') main.setAttribute('role', 'main');
    main.setAttribute('tabindex', '-1');
    const skip = document.createElement('a');
    skip.href = '#' + main.id;
    skip.className = 'skip-link';
    skip.textContent = 'Skip to main content';
    skip.addEventListener('click', (e) => {
      e.preventDefault();
      main.focus();
    });
    document.body.prepend(skip);
  }

  // 2. Keyboard access for clickable elements that aren't real buttons/links
  //    (lesson cards, module rows, the site title): Tab to reach, Enter/Space to activate.
  function makeKeyboardAccessible(el) {
    if (el.matches('a, button, input, select, textarea, summary') || el.dataset.a11y) return;
    el.dataset.a11y = '1';
    el.tabIndex = 0;
    if (!el.hasAttribute('role')) {
      const navigates = /location\.href/.test(el.getAttribute('onclick') || '');
      el.setAttribute('role', navigates ? 'link' : 'button');
    }
  }
  document.querySelectorAll('[onclick]').forEach(makeKeyboardAccessible);

  document.addEventListener('keydown', (e) => {
    const el = e.target;
    if (!el || !el.dataset || el.dataset.a11y !== '1') return;
    const role = el.getAttribute('role');
    if (e.key === 'Enter' || (e.key === ' ' && role !== 'link')) {
      e.preventDefault();
      el.click();
    }
  });

  // 3. Mark the lesson currently open in the sidebar for screen readers.
  const cards = document.querySelectorAll('.nav-card');
  if (cards.length) {
    const sync = () => cards.forEach((c) => {
      if (c.classList.contains('active')) c.setAttribute('aria-current', 'page');
      else c.removeAttribute('aria-current');
    });
    sync();
    new MutationObserver(sync).observe(document.getElementById('sidebar') || document.body,
      { subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  // 4. Text size setting (Settings page). The site sizes text relative to the window
  //    width, so browser zoom doesn't enlarge it. This enlarges reading text only: each
  //    element's original size is measured once (as a share of the window width, so it
  //    still resizes with the window) and multiplied by the chosen factor. The top bar,
  //    footer and big page titles are left alone so the layout keeps its shape.
  const root = document.documentElement;
  // Display graphics with fixed shapes (home welcome title, ribbons) and fixed-size buttons are skipped too.
  const SKIP = '#topSection, #topSection *, footer, footer *, h1, h1 *, .welcomeTextGroup, .welcomeTextGroup *, .ribbon-container, .ribbon-container *, button, button *, script, style, svg, svg *, img, .skip-link';
  function hasOwnText(el) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return true;
    for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) return true;
    return false;
  }
  function scaleText(scope) {
    const factor = parseFloat(root.dataset.a11yTextScale || '1');
    const els = [];
    const all = scope.querySelectorAll ? [scope, ...scope.querySelectorAll('*')] : [];
    for (const el of all) {
      if (el.nodeType !== 1 || el.matches(SKIP) || !(el.dataset.a11yFs || hasOwnText(el))) continue;
      if (!el.dataset.a11yFs) {
        if (factor === 1) continue; // nothing to do at normal size
        // Measure the original size and line height before any change (one pass), as vw.
        const cs = getComputedStyle(el);
        el.dataset.a11yFs = (parseFloat(cs.fontSize) / window.innerWidth * 100).toFixed(4);
        el.dataset.a11yLh = cs.lineHeight.endsWith('px')
          ? (parseFloat(cs.lineHeight) / window.innerWidth * 100).toFixed(4) : '';
      }
      els.push(el);
    }
    for (const el of els) {
      el.style.fontSize = factor === 1 ? '' : `calc(${el.dataset.a11yFs}vw * ${factor})`;
      // Grow fixed line heights by the same factor so lines don't overlap.
      el.style.lineHeight = factor === 1 || !el.dataset.a11yLh ? '' : `calc(${el.dataset.a11yLh}vw * ${factor})`;
    }
  }
  window.BrainGainzTextScale = () => scaleText(document.body);
  scaleText(document.body);
  // Lesson text and quiz answers are created later by lesson.js: scale those too.
  new MutationObserver((records) => {
    if (root.dataset.a11yTextScale === '1' || !root.dataset.a11yTextScale) return;
    for (const r of records) for (const n of r.addedNodes) if (n.nodeType === 1) scaleText(n);
    for (const r of records) if (r.type === 'childList' && r.target.nodeType === 1 && !r.target.dataset.a11yFs) scaleText(r.target);
  }).observe(document.body, { childList: true, subtree: true });

  // 5. Announce quiz progress and results to screen readers.
  ['questionHeader', 'questionProgress'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-live', 'polite');
  });
  const options = document.getElementById('optionsContainer');
  if (options) {
    options.setAttribute('role', 'radiogroup');
    if (document.getElementById('questionText')) options.setAttribute('aria-labelledby', 'questionText');
  }
})();
