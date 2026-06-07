/**
 * Boxcar shared ribbon.
 *
 * Usage:
 *   <script src="../ribbon.js"></script>
 *   <script>
 *     initRibbon({
 *       title:   'HELLO-86 / 8086 SIMULACRUM',
 *       onFetch: () => { ... },
 *       onReset: () => { ... },
 *     });
 *   </script>
 *
 * The ribbon inserts itself as the first child of <body>.
 * CSS is injected automatically.
 */
function initRibbon({ title = '', onFetch = null, onReset = null, resetLabel = 'Ctrl-Alt-Del' } = {}) {
  // ── Styles ────────────────────────────────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    #boxcar-ribbon {
      width: 100%;
      background: #1e1c1a;
      border-bottom: 1px solid #333;
      display: flex;
      align-items: center;
      padding: 6px 16px;
      gap: 12px;
      box-sizing: border-box;
      flex-shrink: 0;
    }
    #boxcar-ribbon .ribbon-title {
      font-family: monospace;
      font-size: 11px;
      color: #555;
      letter-spacing: 0.15em;
      flex: 1;
    }
    #boxcar-ribbon .ribbon-btn {
      font-family: monospace;
      font-size: 11px;
      color: #ccc;
      background: #2e2a26;
      border: 1px solid #555;
      padding: 4px 12px;
      cursor: pointer;
      letter-spacing: 0.05em;
      text-decoration: none;
      transition: background 0.15s, color 0.15s, border-color 0.15s;
      display: inline-block;
    }
    #boxcar-ribbon .ribbon-btn:hover  { background: #3e3830; color: #ffb000; border-color: #ffb000; }
    #boxcar-ribbon .ribbon-btn:active { background: #1a1600; }
  `;
  document.head.appendChild(style);

  // ── DOM ───────────────────────────────────────────────────────────────────
  const ribbon = document.createElement('div');
  ribbon.id = 'boxcar-ribbon';

  // Derive home URL from this script's location so it works under any base path
  const scriptSrc = document.currentScript?.src || '';
  const homeHref  = scriptSrc ? new URL('../', scriptSrc).href : '/';

  const home = document.createElement('a');
  home.className = 'ribbon-btn';
  home.href = homeHref;
  home.textContent = '\u2962 Home';

  const titleEl = document.createElement('span');
  titleEl.className = 'ribbon-title';
  titleEl.textContent = title;

  ribbon.appendChild(home);
  ribbon.appendChild(titleEl);

  if (onFetch) {
    const btn = document.createElement('button');
    btn.className = 'ribbon-btn';
    btn.textContent = 'Device Info';
    btn.addEventListener('click', onFetch);
    ribbon.appendChild(btn);
  }

  if (onReset) {
    const btn = document.createElement('button');
    btn.className = 'ribbon-btn';
    btn.textContent = resetLabel;
    btn.addEventListener('click', onReset);
    ribbon.appendChild(btn);
  }

  document.body.insertBefore(ribbon, document.body.firstChild);
}
