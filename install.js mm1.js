(() => {
  let ask;
  if (matchMedia('(display-mode: standalone)').matches) return;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.textContent = '📲 Download';
    b.style.cssText = 'margin-left:auto;background:#fff;color:#12365c;font-weight:700;padding:8px';
    b.onclick = async () => {
      if (ask) { ask.prompt(); await ask.userChoice; ask = null; return; }
      alert('Link ko Chrome mein kholein, phir ⋮ dabakar "Add to Home screen" ya "Install app" chunein.');
    };
    document.querySelector('header').append(b);
    if (/[?&]install=1/.test(location.search)) {
      b.textContent = '📲 App Download karein';
      b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;background:#12365c;color:#fff;font-weight:700;padding:16px;border:2px solid #fff';
      document.body.append(b);
    }
    addEventListener('appinstalled', () => b.remove());
  });
})();
