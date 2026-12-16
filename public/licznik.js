/* Licznik odwiedzin ZuForce – mały znaczek widoczny dla wszystkich.
   Użycie: <script src="/licznik.js" data-strona="nauka" defer></script>
   Bez ciasteczek i bez zapisu w przeglądarce; szczegóły w /polityka-prywatnosci/. */
(function () {
  var me = document.currentScript;
  var site = (me && me.getAttribute('data-strona')) || 'zuforce';
  if (document.getElementById('zf-licznik')) return;
  var box = document.createElement('div');
  box.id = 'zf-licznik';
  box.setAttribute('role', 'status');
  box.setAttribute('aria-live', 'polite');
  box.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:8px;' +
    'padding:8px 13px;border-radius:999px;background:rgba(7,20,38,.88);color:#eaf2fb;border:1px solid rgba(86,207,255,.45);' +
    'font:600 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);' +
    'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);pointer-events:none';
  box.innerHTML = '<span aria-hidden="true" style="width:8px;height:8px;border-radius:50%;background:#56cfff;box-shadow:0 0 10px #56cfff"></span><span>Odwiedzin: …</span>';
  function show(n) { box.lastChild.textContent = 'Odwiedzin: ' + new Intl.NumberFormat('pl-PL').format(n); }
  function mount() { document.body.appendChild(box); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  fetch('/api/licznik?strona=' + encodeURIComponent(site), { method: 'POST', credentials: 'omit' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && typeof d.visits === 'number') show(d.visits); else box.remove(); })
    .catch(function () { box.remove(); });
})();
