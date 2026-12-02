/* adwaita.js — tiny helpers for adwaita.css
 * MIT License — Copyright (c) 2026 Damir Sijakovic. See LICENSE. */
(() => {
  const root = document.documentElement;
  const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } },
                  set(k,v){ try { localStorage.setItem(k,v); } catch {} } };

  const Adw = {
    /** 'light' | 'dark' | 'system' */
    setTheme(t) {
      if (t === 'system') root.removeAttribute('data-theme'); else root.dataset.theme = t;
      store.set('adw-theme', t);
    },
    setAccent(a) { root.dataset.accent = a; store.set('adw-accent', a); },

    /** Adw.toast('Saved', {button:'Undo', onClick(){}, timeout:5000}) */
    toast(title, opts = {}) {
      let overlay = document.querySelector('.toast-overlay');
      if (!overlay) { overlay = document.createElement('div'); overlay.className = 'toast-overlay'; document.body.append(overlay); }
      overlay.querySelector('.toast')?.remove();
      const t = document.createElement('div');
      t.className = 'toast'; t.setAttribute('role', 'status');
      const label = document.createElement('span'); label.className = 'toast-title'; label.textContent = title;
      t.append(label);
      const close = () => { t.classList.add('leaving'); setTimeout(() => t.remove(), 200); };
      if (opts.button) {
        const b = document.createElement('button'); b.textContent = opts.button;
        b.onclick = () => { opts.onClick?.(); close(); }; t.append(b);
      }
      const x = document.createElement('button'); x.className = 'circular'; x.setAttribute('aria-label', 'Close');
      x.innerHTML = '<i class="adw-icon icon-window-close"></i>';
      x.onclick = close; t.append(x);
      overlay.append(t);
      setTimeout(close, opts.timeout ?? 5000);
      return t;
    },

  };

  // restore saved prefs
  const th = store.get('adw-theme'); if (th) Adw.setTheme(th);
  const ac = store.get('adw-accent'); if (ac) Adw.setAccent(ac);

  // range fill (WebKit/Blink has no ::range-progress)
  const fill = r => r.style.setProperty('--p', ((r.value - (r.min||0)) / ((r.max||100) - (r.min||0)) * 100) + '%');
  document.addEventListener('input', e => { if (e.target.matches?.('input[type=range]')) fill(e.target); });
  const init = () => {
    document.querySelectorAll('input[type=range]').forEach(fill);
    // toggle buttons: <button data-toggle> flips aria-pressed; inside .toggle-group acts as radio
    document.addEventListener('click', e => {
      const b = e.target.closest('button[aria-pressed]');
      if (!b) return;
      const g = b.closest('.toggle-group');
      if (g) { g.querySelectorAll('button[aria-pressed]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
      else if (b.hasAttribute('data-toggle')) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    });
    // anchor [popover] under the button that opened it
    document.addEventListener('click', e => {
      const b = e.target.closest('[popovertarget]'); if (!b) return;
      const p = document.getElementById(b.getAttribute('popovertarget')); if (!p) return;
      requestAnimationFrame(() => {
        const r = b.getBoundingClientRect(), w = p.offsetWidth;
        p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
        p.style.top = (r.bottom + 6) + 'px';
      });
    });
    // window backdrop look when page loses focus
    const win = document.querySelectorAll('.window[data-follow-focus]');
    addEventListener('blur',  () => win.forEach(w => w.classList.add('backdrop')));
    addEventListener('focus', () => win.forEach(w => w.classList.remove('backdrop')));
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();

  window.Adw = Adw;
})();
