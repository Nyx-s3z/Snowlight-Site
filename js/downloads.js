// Turns the Download buttons on when the file exists, and highlights the visitor's system.
(() => {
  const cfg = window.SNOWLIGHT_DOWNLOADS || {};
  const hero = document.getElementById('hero-dmg');

  function enable(kind, d) {
    const btn = document.getElementById('btn-' + kind);
    const info = document.getElementById('info-' + kind);
    btn.href = d.url;
    btn.setAttribute('download', d.file);
    btn.removeAttribute('aria-disabled');
    btn.textContent = 'Download .' + kind;

    const bits = [d.version && 'Version ' + d.version, d.size].filter(Boolean).join(', ');
    if (bits) info.textContent = bits + '. ' + info.textContent;

    if (d.sha256) {
      const p = document.createElement('p');
      p.className = 'fine hash';
      p.textContent = 'SHA-256: ' + d.sha256;
      info.after(p);
    }
    if (kind === 'dmg' && hero) hero.href = d.url;
  }

  for (const kind in cfg) {
    const d = cfg[kind];
    if (!d.url) continue;
    // Only switch a button on if the file is really there. (Browsers block this
    // check when the page is opened straight from disk, so use a local server.)
    fetch(d.url, { method: 'HEAD' })
      .then((r) => { if (r.ok) enable(kind, d); })
      .catch(() => {});
  }

  const ua = navigator.userAgent;
  const mine = /Windows/.test(ua) ? 'Win' : /Mac/.test(ua) ? 'Mac' : '';
  document.querySelectorAll('.dl').forEach((card) => {
    if (card.dataset.os !== mine) return;
    card.classList.add('yours');
    const t = document.createElement('p');
    t.className = 'fine';
    t.textContent = 'This looks like your system.';
    card.querySelector('h3').after(t);
  });
})();
