// Applies the student's accessibility settings (saved on this device) before the
// page is drawn, so there's no flicker. Loaded in <head> on every page, NOT deferred.
// The Settings page (settings.html) changes these through window.BrainGainzA11yPrefs.
(function () {
  var KEY = 'brainGainzA11y';
  var DEFAULTS = {
    textSize: 'normal',     // 'normal' | 'large' | 'xlarge'
    highContrast: false,
    readableFont: false,
    textSpacing: false,
    underlineLinks: false,
    reduceMotion: false
  };
  var root = document.documentElement;
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { prefs = {}; }

  function merged(p) {
    var out = {};
    for (var k in DEFAULTS) out[k] = (p && k in p) ? p[k] : DEFAULTS[k];
    return out;
  }

  function apply(p) {
    p = merged(p);
    root.classList.toggle('a11y-text-large', p.textSize === 'large');
    root.classList.toggle('a11y-text-xlarge', p.textSize === 'xlarge');
    // Read by js/a11y.js, which enlarges reading text by this factor.
    root.dataset.a11yTextScale = p.textSize === 'xlarge' ? '1.4' : p.textSize === 'large' ? '1.2' : '1';
    if (window.BrainGainzTextScale) window.BrainGainzTextScale();
    root.classList.toggle('a11y-contrast', !!p.highContrast);
    root.classList.toggle('a11y-font', !!p.readableFont);
    root.classList.toggle('a11y-spacing', !!p.textSpacing);
    root.classList.toggle('a11y-links', !!p.underlineLinks);
    root.classList.toggle('a11y-motion', !!p.reduceMotion);
  }

  window.BrainGainzA11yPrefs = {
    defaults: function () { return merged({}); },
    get: function () { return merged(prefs); },
    save: function (next) {
      prefs = merged(next);
      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* storage blocked: applies to this page only */ }
      apply(prefs);
    },
    reset: function () {
      prefs = merged({});
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      apply(prefs);
    }
  };

  apply(prefs);
})();
