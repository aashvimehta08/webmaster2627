// Connects the Settings form to the saved accessibility preferences (js/a11y-prefs.js).
(function () {
  var store = window.BrainGainzA11yPrefs;
  var form = document.getElementById('settingsForm');
  var msg = document.getElementById('settingsMessage');
  if (!store || !form) return;

  function fill(p) {
    form.querySelectorAll('input[name="textSize"]').forEach(function (r) { r.checked = r.value === p.textSize; });
    ['highContrast', 'readableFont', 'textSpacing', 'underlineLinks', 'reduceMotion'].forEach(function (name) {
      form.elements[name].checked = !!p[name];
    });
  }

  function read() {
    var size = form.querySelector('input[name="textSize"]:checked');
    return {
      textSize: size ? size.value : 'normal',
      highContrast: form.elements.highContrast.checked,
      readableFont: form.elements.readableFont.checked,
      textSpacing: form.elements.textSpacing.checked,
      underlineLinks: form.elements.underlineLinks.checked,
      reduceMotion: form.elements.reduceMotion.checked
    };
  }

  function say(text) {
    msg.textContent = text;
    msg.className = 'formMessage success';
  }

  fill(store.get());

  // Apply and save instantly whenever a setting changes.
  form.addEventListener('change', function () {
    store.save(read());
    say('Saved. Your settings now apply on every page.');
  });

  document.getElementById('resetSettings').addEventListener('click', function () {
    store.reset();
    fill(store.get());
    say('Settings reset to the defaults.');
  });
})();
