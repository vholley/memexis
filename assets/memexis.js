/* =============================================================================
   Memexis page interactions — SHRINE theme build
   Keeps every original behavior:
     - Sortable tables            - Tabbed code blocks
     - Link preview hover cards   - Heading anchors
   Adds (all opt-in via markup, all no-dependency):
     - Theme toggle (persisted, injected into .readout if present)
     - Readout strip clock ([data-clock] inside .readout)
     - Cipher answers (<span class="cipher">…</span> — hover to decrypt)
     - Header integrity decay ([data-integrity="0..100"] — headers only)
     - Typewriter intro ([data-typewriter] — index page only by convention)
     - Random page backdrop (<body data-backdrop> — texture drawn per page)
     - Node-map nav (nav.node-nav — mini node map inside the system panel)
     - System panel (readout + node map behind a corner ring-glyph, right side)
   ============================================================================= */

(function () {
  'use strict';

  var THEME_KEY = 'memexis-theme';
  var GLYPHS = '#%&@$?!<>^~/\\|=*+';

  /* Apply persisted theme ASAP (before DOMContentLoaded paints much). */
  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) { /* file:// storage may be unavailable; default theme stands */ }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initBackdrop();
    initHeaderBar(document);
    initSortableTables(document);
    initTabbedCode(document);
    initLinkPreviews(document);
    initHeadingAnchors(document);
    initThemeToggle(document);
    initReadoutClock(document);
    initNodeNav(document);
    initCiphers(document);
    initIntegrityDecay(document);
    initTypewriters(document);
  }

  /* ---- Random page backdrop ----
   * <body data-backdrop>                       → stable pick per page (path hash)
   * <body data-backdrop="random">              → new draw on every load
   * <body data-backdrop="shrine|void|marble">  → pinned texture
   * Injects a fixed layer behind the page: the texture under a theme-aware
   * legibility veil (re-painted when the theme toggles). No CSS changes needed.
   */
  function initBackdrop() {
    var body = document.body;
    if (!body || !body.hasAttribute('data-backdrop')) return;
    var mode = body.getAttribute('data-backdrop') || '';
    var names = ['stipple-shrine', 'fractal-void', 'marble-warp'];
    var alias = { shrine: 'stipple-shrine', 'void': 'fractal-void', marble: 'marble-warp' };
    var pick;
    if (alias[mode]) {
      pick = alias[mode];
    } else if (mode === 'random') {
      pick = names[Math.floor(Math.random() * names.length)];
    } else {
      /* stable per page: hash the pathname so each page keeps its backdrop */
      var h = 0, p = location.pathname;
      for (var i = 0; i < p.length; i++) h = (Math.imul(h, 31) + p.charCodeAt(i)) | 0;
      pick = names[Math.abs(h) % names.length];
    }
    /* resolve assets/ relative to this script so nested pages work */
    var script = document.querySelector('script[src*="memexis.js"]');
    var base = script ? script.getAttribute('src').replace(/memexis\.js.*$/, '') : 'assets/';
    var layer = document.createElement('div');
    layer.className = 'page-backdrop';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;background-position:center;background-size:cover;';
    function paint() {
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      var veil = light ? 'rgba(244,243,245,.82)' : 'rgba(5,5,5,.66)';
      layer.style.backgroundImage = 'linear-gradient(' + veil + ',' + veil + '), url("' + base + 'textures/' + pick + '.png")';
    }
    paint();
    if (window.MutationObserver) {
      new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    body.prepend(layer);
  }

  /* ---- System panel (right slide-over) ----
   * A ring-and-dot glyph fixed in the top-RIGHT corner opens a slide-over
   * panel on the right containing the readout info (signal, clock, rev,
   * theme toggle) and the linked-nodes map. Esc or ✕ closes.
   */
  /* barcode strip header (corru-sidebar style, drawn with CSS gradients) */
  function makeBarcode(caption, variant) {
    var wrap = document.createElement('div');
    wrap.className = 'sys-barcode' + (variant ? ' ' + variant : '');
    var bars = document.createElement('div');
    bars.className = 'sys-barcode-bars';
    var cap = document.createElement('div');
    cap.className = 'sys-barcode-cap';
    cap.textContent = caption;
    wrap.appendChild(bars);
    wrap.appendChild(cap);
    return wrap;
  }

  var sysPanel = null;
  function initHeaderBar(root) {
    var panel = document.createElement('aside');
    panel.className = 'sys-panel';
    panel.setAttribute('hidden', '');
    panel.setAttribute('aria-label', 'System panel');

    var head = document.createElement('div');
    head.className = 'sys-panel-head';
    head.appendChild(makeBarcode('!!__MEMEXIS::SYSTEM__!!'));
    var close = document.createElement('button');
    close.className = 'sys-panel-close';
    close.setAttribute('aria-label', 'Close system panel');
    close.textContent = '✕';
    head.appendChild(close);
    panel.appendChild(head);

    /* the readout strip moves into the panel; clock + theme toggle follow */
    var strip = root.querySelector('.readout');
    if (strip) panel.appendChild(strip);

    var foot = document.createElement('div');
    foot.className = 'sys-panel-foot';
    foot.textContent = 'VVV ESC TO CLOSE VVV';
    panel.appendChild(foot);

    var btn = document.createElement('button');
    btn.className = 'sys-glyph';
    btn.setAttribute('aria-label', 'Toggle system panel');
    btn.setAttribute('aria-expanded', 'false');

    function setOpen(open) {
      if (open) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function () { setOpen(panel.hasAttribute('hidden')); });
    close.addEventListener('click', function () { setOpen(false); btn.focus(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hasAttribute('hidden')) setOpen(false);
    });

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    sysPanel = panel;
  }

  /* ---- Node-map nav (inside the system panel) ----
   * <nav class="node-nav" data-backlinks="6" data-outlinks="4">
   *   <a href="godel.html">gödel</a>  …up to 6 links
   * </nav>
   * Rendered as a mini node map inside the right system panel: this entry
   * at the hub, the links as connected nodes (real anchors — clicking
   * navigates). data-hub overrides the hub label (default: "this entry").
   */
  function initNodeNav(root) {
    var src = root.querySelector('nav.node-nav');
    if (!src || !sysPanel) return;
    var links = Array.prototype.slice.call(src.querySelectorAll('a'), 0, 6);
    if (!links.length) return;

    var HUB = { x: 44, y: 8, cx: 100, cy: 22 };
    var SLOTS = [
      { x: 8, y: 92 }, { x: 120, y: 92 }, { x: 126, y: 146 },
      { x: 56, y: 178 }, { x: 150, y: 38 }, { x: 8, y: 146 }
    ];

    var sect = document.createElement('section');
    sect.className = 'node-nav-section';

    var head = document.createElement('div');
    head.className = 'node-nav-head';
    head.appendChild(makeBarcode('::__LINKED::NODES__::', 'magenta'));
    sect.appendChild(head);

    var map = document.createElement('div');
    map.className = 'node-nav-map';

    /* connector lines first (behind the nodes) */
    links.forEach(function (a, i) {
      var s = SLOTS[i % SLOTS.length];
      var dx = (s.x + 34) - HUB.cx, dy = (s.y + 12) - HUB.cy;
      var line = document.createElement('span');
      line.className = 'nn-line';
      line.style.left = HUB.cx + 'px';
      line.style.top = HUB.cy + 'px';
      line.style.width = Math.round(Math.sqrt(dx * dx + dy * dy)) + 'px';
      line.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad)';
      map.appendChild(line);
    });

    var hub = document.createElement('span');
    hub.className = 'nn-hub';
    hub.textContent = src.getAttribute('data-hub') || 'this entry';
    hub.style.left = HUB.x + 'px';
    hub.style.top = HUB.y + 'px';
    map.appendChild(hub);

    links.forEach(function (a, i) {
      var s = SLOTS[i % SLOTS.length];
      var node = a.cloneNode(true);
      node.style.left = s.x + 'px';
      node.style.top = s.y + 'px';
      map.appendChild(node);
    });
    sect.appendChild(map);

    var back = src.getAttribute('data-backlinks');
    var out = src.getAttribute('data-outlinks');
    var foot = document.createElement('div');
    foot.className = 'node-nav-foot';
    foot.textContent = (back !== null || out !== null)
      ? 'backlinks ' + (back || 0) + ' · outlinks ' + (out || 0)
      : links.length + ' linked node' + (links.length === 1 ? '' : 's');
    sect.appendChild(foot);

    sysPanel.appendChild(sect);
  }

  /* ---- Scramble core (shared by cipher + integrity) ---- */
  function scramble(text, p, seed) {
    var h = seed | 0;
    var out = '';
    for (var i = 0; i < text.length; i++) {
      h = (Math.imul(h, 1103515245) + 12345) & 0x7fffffff;
      var ch = text[i];
      out += (ch !== ' ' && (h % 1000) / 1000 < p) ? GLYPHS[h % GLYPHS.length] : ch;
    }
    return out;
  }

  /* ---- Theme toggle ----
   * Injected as a button into the first .readout strip if one exists,
   * otherwise floats bottom-right. Persists to localStorage.
   */
  function initThemeToggle(root) {
    var btn = document.createElement('button');
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-label', 'Toggle light/dark theme');
    renderLabel();

    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var next = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
      renderLabel();
    });

    function renderLabel() {
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      btn.textContent = light ? '◐ dark' : '◑ light';
    }

    var strip = root.querySelector('.readout');
    if (strip) {
      strip.appendChild(btn);
    } else {
      btn.style.position = 'fixed';
      btn.style.right = '14px';
      btn.style.bottom = '14px';
      btn.style.zIndex = '10000';
      btn.style.fontFamily = "'IBM Plex Mono', monospace";
      btn.style.fontSize = '11px';
      btn.style.letterSpacing = '.1em';
      btn.style.padding = '3px 10px';
      btn.style.cursor = 'pointer';
      btn.style.background = 'var(--surface)';
      btn.style.color = 'var(--text-muted)';
      btn.style.border = '1px solid var(--border-strong)';
      document.body.appendChild(btn);
    }
  }

  /* ---- Readout clock ----
   * <div class="readout"><span data-clock></span> …</div>
   * Fills [data-clock] with a ticking HH:MM:SS.
   */
  function initReadoutClock(root) {
    var slots = root.querySelectorAll('[data-clock]');
    if (!slots.length) return;
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
      var d = new Date();
      var t = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
      slots.forEach(function (el) { el.textContent = t; });
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---- Cipher answers ----
   * <span class="cipher">the answer</span>
   * Churns as glyph noise; hovering (or focusing) the text decrypts it
   * instantly; leaving reseals it. Original text kept in data-plain.
   * Screen readers get the real text via aria-label.
   */
  function initCiphers(root) {
    var els = root.querySelectorAll('.cipher');
    if (!els.length) return;
    var tick = 0;

    els.forEach(function (el, idx) {
      el.dataset.plain = el.dataset.plain || el.textContent;
      el.setAttribute('aria-label', el.dataset.plain);
      el.setAttribute('tabindex', '0');
      el.addEventListener('mouseenter', function () { setOpen(el, true); });
      el.addEventListener('mouseleave', function () { setOpen(el, false); });
      el.addEventListener('focus', function () { setOpen(el, true); });
      el.addEventListener('blur', function () { setOpen(el, false); });
      el.dataset.cipherIdx = String(idx);
    });

    function setOpen(el, open) {
      el.classList.toggle('decrypted', open);
      el.textContent = open
        ? el.dataset.plain
        : scramble(el.dataset.plain, 0.8, tick * 29 + Number(el.dataset.cipherIdx) * 7 + 1);
    }

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function churn() {
      tick++;
      els.forEach(function (el) {
        if (!el.classList.contains('decrypted')) {
          el.textContent = scramble(el.dataset.plain, 0.8, tick * 29 + Number(el.dataset.cipherIdx) * 7 + 1);
        }
      });
    }
    churn();
    if (!reduced) setInterval(churn, 140);
  }

  /* ---- Header integrity decay ----
   * <h2 data-integrity="41">Heading text</h2>   (headers only, use sparingly)
   * 100 (or missing) = intact. Lower = more glyphs corrupted, churning.
   * Hovering the header restores the true text while the pointer stays.
   */
  function initIntegrityDecay(root) {
    var els = root.querySelectorAll('[data-integrity]');
    if (!els.length) return;
    var tick = 0;

    els.forEach(function (el, idx) {
      /* Capture the title text WITHOUT nested UI (e.g. the injected
         .heading-anchor), then move it into a dedicated span so churn
         only ever rewrites that span and siblings survive. */
      if (!el.dataset.plain) {
        var probe = el.cloneNode(true);
        probe.querySelectorAll('.heading-anchor').forEach(function (a) { a.remove(); });
        el.dataset.plain = probe.textContent.trim();
      }
      var keep = [];
      Array.from(el.childNodes).forEach(function (node) {
        if (node.nodeType === 1 && node.classList.contains('heading-anchor')) keep.push(node);
        node.remove();
      });
      var span = document.createElement('span');
      span.className = 'mx-decay-text';
      span.textContent = el.dataset.plain;
      el.appendChild(span);
      keep.forEach(function (node) { el.appendChild(node); });
      el._decaySpan = span;

      el.setAttribute('aria-label', el.dataset.plain);
      el.dataset.decayIdx = String(idx);
      el.addEventListener('mouseenter', function () { el.dataset.hover = '1'; span.textContent = el.dataset.plain; });
      el.addEventListener('mouseleave', function () { delete el.dataset.hover; });
    });

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function churn() {
      tick++;
      els.forEach(function (el) {
        if (el.dataset.hover) return;
        var integ = Math.max(0, Math.min(100, Number(el.dataset.integrity)));
        if (isNaN(integ)) integ = 100;
        var p = (100 - integ) / 100 * 0.55; /* even 0% keeps ~half the chars */
        el._decaySpan.textContent = p <= 0 ? el.dataset.plain
          : scramble(el.dataset.plain, p, tick * 13 + Number(el.dataset.decayIdx) * 11 + 3);
      });
    }
    churn();
    if (!reduced) setInterval(churn, 160);
  }

  /* ---- Typewriter ----
   * <span data-typewriter>personal study archive online…</span>
   * Types the content on load, then leaves a blinking caret.
   * Convention: index page only.
   */
  function initTypewriters(root) {
    var els = root.querySelectorAll('[data-typewriter]');
    if (!els.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    els.forEach(function (el) {
      var text = el.textContent;
      var caret = document.createElement('span');
      caret.className = 'typewriter-caret';
      if (reduced) { el.textContent = text; el.appendChild(caret); return; }
      el.textContent = '';
      el.appendChild(caret);
      var i = 0;
      var timer = setInterval(function () {
        i++;
        el.textContent = text.slice(0, i);
        el.appendChild(caret);
        if (i >= text.length) clearInterval(timer);
      }, 40);
    });
  }

  /* ---- Sortable tables (original behavior) ---- */
  function initSortableTables(root) {
    root.querySelectorAll('table.sortable').forEach(setupSortableTable);
  }

  function setupSortableTable(table) {
    var headers = table.querySelectorAll('thead th');
    headers.forEach(function (th, idx) {
      if (th.dataset.sortable === 'false') return;
      th.addEventListener('click', function () { sortTable(table, idx, th); });
    });
  }

  function sortTable(table, colIdx, header) {
    var tbody = table.querySelector('tbody');
    if (!tbody) return;
    var rows = Array.from(tbody.querySelectorAll('tr'));
    var dir = header.dataset.sortDir === 'asc' ? 'desc' : 'asc';

    table.querySelectorAll('thead th').forEach(function (th) {
      if (th !== header) delete th.dataset.sortDir;
    });
    header.dataset.sortDir = dir;

    rows.sort(function (rowA, rowB) {
      var aText = ((rowA.children[colIdx] || {}).textContent || '').trim();
      var bText = ((rowB.children[colIdx] || {}).textContent || '').trim();
      var aNum = numericValue(aText);
      var bNum = numericValue(bText);
      var cmp;
      if (aNum !== null && bNum !== null) {
        cmp = aNum - bNum;
      } else {
        cmp = aText.localeCompare(bText, undefined, { numeric: true, sensitivity: 'base' });
      }
      return dir === 'asc' ? cmp : -cmp;
    });

    rows.forEach(function (row) { tbody.appendChild(row); });
  }

  function numericValue(s) {
    var cleaned = s.replace(/[$,%\s]/g, '');
    if (cleaned === '' || cleaned === '-') return null;
    var n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  }

  /* ---- Tabbed code blocks (original behavior) ---- */
  function initTabbedCode(root) {
    root.querySelectorAll('.code-tabs').forEach(function (container) {
      var tabs = container.querySelectorAll('.code-tab');
      var panels = container.querySelectorAll('.code-panel');
      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) { t.classList.remove('active'); });
          panels.forEach(function (p) { p.classList.remove('active'); });
          tab.classList.add('active');
          if (panels[idx]) panels[idx].classList.add('active');
        });
      });
    });
  }

  /* ---- Link previews (original behavior) ---- */
  function initLinkPreviews(root) {
    var activePreview = null;
    var hoverTimer = null;
    var hideTimer = null;

    function scheduleShow(link) {
      clearTimeout(hideTimer);
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () { show(link); }, 400);
    }

    function scheduleHide() {
      clearTimeout(hoverTimer);
      hideTimer = setTimeout(hide, 180);
    }

    function show(link) {
      if (activePreview) hideNow();

      var card = createCard(link);
      document.body.appendChild(card);
      positionCard(card, link);

      requestAnimationFrame(function () { card.classList.add('visible'); });

      card.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
      card.addEventListener('mouseleave', scheduleHide);

      activePreview = card;
    }

    function hide() {
      if (!activePreview) return;
      var card = activePreview;
      activePreview = null;
      card.classList.remove('visible');
      setTimeout(function () { card.remove(); }, 200);
    }

    function hideNow() {
      if (!activePreview) return;
      activePreview.remove();
      activePreview = null;
    }

    function createCard(link) {
      var card = document.createElement('div');
      card.className = 'link-preview-card';

      var title = link.dataset.previewTitle || '';
      var desc = link.dataset.previewDesc || '';
      var type = link.dataset.previewType || '';

      var parts = [];
      if (type) parts.push('<div class="preview-type">' + escapeHtml(type) + '</div>');
      parts.push('<div class="preview-title">' + escapeHtml(title) + '</div>');
      if (desc) parts.push('<div class="preview-desc">' + escapeHtml(desc) + '</div>');

      card.innerHTML = parts.join('');
      return card;
    }

    function positionCard(card, link) {
      var linkRect = link.getBoundingClientRect();
      var cardRect = card.getBoundingClientRect();
      var offsetY = 10;
      var margin = 16;

      var top = linkRect.bottom + window.scrollY + offsetY;
      var left = linkRect.left + window.scrollX;

      var maxLeft = window.scrollX + window.innerWidth - cardRect.width - margin;
      if (left > maxLeft) left = maxLeft;
      if (left < window.scrollX + margin) left = window.scrollX + margin;

      var spaceBelow = window.innerHeight - linkRect.bottom;
      if (spaceBelow < cardRect.height + offsetY + margin) {
        top = linkRect.top + window.scrollY - cardRect.height - offsetY;
      }

      card.style.top = top + 'px';
      card.style.left = left + 'px';
    }

    function escapeHtml(str) {
      var div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    root.querySelectorAll('a[data-preview-title]').forEach(function (link) {
      link.addEventListener('mouseenter', function () { scheduleShow(link); });
      link.addEventListener('mouseleave', scheduleHide);
      link.addEventListener('focusin', function () { scheduleShow(link); });
      link.addEventListener('focusout', scheduleHide);
    });
  }

  /* ---- Heading anchors (original behavior) ---- */
  function initHeadingAnchors(root) {
    root.querySelectorAll('article h2[id], article h3[id]').forEach(function (h) {
      if (h.querySelector('.heading-anchor')) return;
      var a = document.createElement('a');
      a.className = 'heading-anchor';
      a.href = '#' + h.id;
      a.setAttribute('aria-label', 'Link to section: ' + h.textContent.trim());
      a.textContent = '#';
      h.appendChild(a);
    });
  }
})();
