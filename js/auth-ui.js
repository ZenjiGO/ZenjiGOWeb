/* ZenjiGO web: shared auth helpers (SMS / email one-time codes). */
(function () {
  'use strict';

  /** Six single-digit boxes with paste, backspace navigation and SMS auto-fill (WebOTP + one-time-code). */
  function OtpBoxes(root, opts) {
    opts = opts || {};
    var len = opts.length || 6;
    root.classList.add('otp-boxes');
    root.innerHTML = '';
    var inputs = [];
    for (var i = 0; i < len; i++) {
      var inp = document.createElement('input');
      inp.type = 'text'; inp.inputMode = 'numeric'; inp.maxLength = 1; inp.autocomplete = i === 0 ? 'one-time-code' : 'off';
      inp.setAttribute('aria-label', 'Digit ' + (i + 1));
      root.appendChild(inp); inputs.push(inp);
    }
    function value() { return inputs.map(function (x) { return x.value; }).join(''); }
    function fill(text) {
      var d = String(text || '').replace(/\D/g, '').slice(0, len);
      if (!d) return;
      inputs.forEach(function (x, k) { x.value = d[k] || ''; });
      inputs[Math.min(d.length, len - 1)].focus();
      if (d.length === len && opts.onComplete) opts.onComplete(d);
    }
    inputs.forEach(function (inp, idx) {
      inp.addEventListener('input', function () {
        var v = inp.value.replace(/\D/g, '');
        if (v.length > 1) { fill(v); return; }      // browser auto-fill dropped the whole code in one box
        inp.value = v;
        root.classList.remove('bad');
        if (v && idx < len - 1) inputs[idx + 1].focus();
        if (value().length === len && opts.onComplete) opts.onComplete(value());
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && idx > 0) inputs[idx - 1].focus();
        if (e.key === 'ArrowLeft' && idx > 0) inputs[idx - 1].focus();
        if (e.key === 'ArrowRight' && idx < len - 1) inputs[idx + 1].focus();
        if (e.key === 'Enter' && opts.onEnter) opts.onEnter();
      });
      inp.addEventListener('paste', function (e) { e.preventDefault(); fill((e.clipboardData || window.clipboardData).getData('text')); });
      inp.addEventListener('focus', function () { inp.select(); });
    });
    var ac = null;
    return {
      value: value,
      clear: function () { inputs.forEach(function (x) { x.value = ''; }); inputs[0].focus(); },
      focus: function () { inputs[0].focus(); },
      error: function () { root.classList.add('bad'); },
      /** Chrome/Android: read the code straight from the incoming SMS (needs "@domain #code" in the SMS). */
      listenSms: function () {
        if (!('OTPCredential' in window) || !navigator.credentials) return;
        try {
          if (ac) ac.abort();
          ac = new AbortController();
          navigator.credentials.get({ otp: { transport: ['sms'] }, signal: ac.signal })
            .then(function (c) { if (c && c.code) fill(c.code); }).catch(function () {});
        } catch (_) {}
      },
      stopListening: function () { if (ac) ac.abort(); }
    };
  }

  /** Resend countdown on a button. Returns a stop() function. */
  function Countdown(btn, label, seconds) {
    var left = seconds || 60; var t;
    function tick() {
      if (left <= 0) { clearInterval(t); btn.disabled = false; btn.textContent = label; return; }
      btn.disabled = true; btn.textContent = label + ' in ' + left + 's'; left--;
    }
    tick(); t = setInterval(tick, 1000);
    return function () { clearInterval(t); };
  }

  function maskPhone(p) {
    p = String(p || '');
    return p.length < 8 ? p : p.slice(0, 4) + ' ••• ••' + p.slice(-2) + ' ';
  }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim()); }

  window.AuthUI = { OtpBoxes: OtpBoxes, Countdown: Countdown, maskPhone: maskPhone, isEmail: isEmail };
})();
