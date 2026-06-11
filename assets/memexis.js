/* =============================================================================
   Memexis page interactions
   - Sortable tables (data-sort-dir on header, CSS handles indicator)
   - Tabbed code blocks
   - Link previews (Wikipedia-style hover cards on a[data-preview-title])
   No external dependencies.
   ============================================================================= */

(function () {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initSortableTables(document);
    initTabbedCode(document);
    initLinkPreviews(document);
    initHeadingAnchors(document);
  }

  /* ---- Sortable tables ----
   * CSS handles the visual ⇅/↑/↓ indicator via ::after.
   * JS just toggles data-sort-dir and reorders rows.
   */
  function initSortableTables(root) {
    root.querySelectorAll('table.sortable').forEach(setupSortableTable);
  }

  function setupSortableTable(table) {
    const headers = table.querySelectorAll('thead th');
    headers.forEach((th, idx) => {
      if (th.dataset.sortable === 'false') return;
      th.addEventListener('click', () => sortTable(table, idx, th));
    });
  }

  function sortTable(table, colIdx, header) {
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const dir = header.dataset.sortDir === 'asc' ? 'desc' : 'asc';

    table.querySelectorAll('thead th').forEach((th) => {
      if (th !== header) delete th.dataset.sortDir;
    });
    header.dataset.sortDir = dir;

    rows.sort((rowA, rowB) => {
      const aText = (rowA.children[colIdx]?.textContent || '').trim();
      const bText = (rowB.children[colIdx]?.textContent || '').trim();
      const aNum = numericValue(aText);
      const bNum = numericValue(bText);
      let cmp;
      if (aNum !== null && bNum !== null) {
        cmp = aNum - bNum;
      } else {
        cmp = aText.localeCompare(bText, undefined, { numeric: true, sensitivity: 'base' });
      }
      return dir === 'asc' ? cmp : -cmp;
    });

    rows.forEach((row) => tbody.appendChild(row));
  }

  function numericValue(s) {
    const cleaned = s.replace(/[$,%\s]/g, '');
    if (cleaned === '' || cleaned === '-') return null;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  }

  /* ---- Tabbed code blocks ---- */
  function initTabbedCode(root) {
    root.querySelectorAll('.code-tabs').forEach((container) => {
      const tabs = container.querySelectorAll('.code-tab');
      const panels = container.querySelectorAll('.code-panel');
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => {
          tabs.forEach((t) => t.classList.remove('active'));
          panels.forEach((p) => p.classList.remove('active'));
          tab.classList.add('active');
          if (panels[idx]) panels[idx].classList.add('active');
        });
      });
    });
  }

  /* ---- Link previews ----
   * Any <a data-preview-title="..." data-preview-desc="..." data-preview-type="...">
   * gets a Wikipedia-style hover card after a short delay.
   */
  function initLinkPreviews(root) {
    let activePreview = null;
    let hoverTimer = null;
    let hideTimer = null;

    function scheduleShow(link) {
      clearTimeout(hideTimer);
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => show(link), 400);
    }

    function scheduleHide() {
      clearTimeout(hoverTimer);
      hideTimer = setTimeout(hide, 180);
    }

    function show(link) {
      if (activePreview) hideNow();

      const card = createCard(link);
      document.body.appendChild(card);
      positionCard(card, link);

      requestAnimationFrame(() => card.classList.add('visible'));

      card.addEventListener('mouseenter', () => clearTimeout(hideTimer));
      card.addEventListener('mouseleave', scheduleHide);

      activePreview = card;
    }

    function hide() {
      if (!activePreview) return;
      const card = activePreview;
      activePreview = null;
      card.classList.remove('visible');
      setTimeout(() => card.remove(), 200);
    }

    function hideNow() {
      if (!activePreview) return;
      activePreview.remove();
      activePreview = null;
    }

    function createCard(link) {
      const card = document.createElement('div');
      card.className = 'link-preview-card';

      const title = link.dataset.previewTitle || '';
      const desc = link.dataset.previewDesc || '';
      const type = link.dataset.previewType || '';

      const parts = [];
      if (type) parts.push(`<div class="preview-type">${escapeHtml(type)}</div>`);
      parts.push(`<div class="preview-title">${escapeHtml(title)}</div>`);
      if (desc) parts.push(`<div class="preview-desc">${escapeHtml(desc)}</div>`);

      card.innerHTML = parts.join('');
      return card;
    }

    function positionCard(card, link) {
      const linkRect = link.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const offsetY = 10;
      const margin = 16;

      let top = linkRect.bottom + window.scrollY + offsetY;
      let left = linkRect.left + window.scrollX;

      const maxLeft = window.scrollX + window.innerWidth - cardRect.width - margin;
      if (left > maxLeft) left = maxLeft;
      if (left < window.scrollX + margin) left = window.scrollX + margin;

      const spaceBelow = window.innerHeight - linkRect.bottom;
      if (spaceBelow < cardRect.height + offsetY + margin) {
        top = linkRect.top + window.scrollY - cardRect.height - offsetY;
      }

      card.style.top = `${top}px`;
      card.style.left = `${left}px`;
    }

    function escapeHtml(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    root.querySelectorAll('a[data-preview-title]').forEach((link) => {
      link.addEventListener('mouseenter', () => scheduleShow(link));
      link.addEventListener('mouseleave', scheduleHide);
      link.addEventListener('focusin', () => scheduleShow(link));
      link.addEventListener('focusout', scheduleHide);
    });
  }

  /* ---- Heading anchors ----
   * For every <h2 id="..."> and <h3 id="..."> inside <article>, inject a
   * hover-revealed "#" link. Convention: agent writes the id; JS adds the affordance.
   */
  function initHeadingAnchors(root) {
    root.querySelectorAll('article h2[id], article h3[id]').forEach((h) => {
      if (h.querySelector('.heading-anchor')) return;
      const a = document.createElement('a');
      a.className = 'heading-anchor';
      a.href = `#${h.id}`;
      a.setAttribute('aria-label', `Link to section: ${h.textContent.trim()}`);
      a.textContent = '#';
      h.appendChild(a);
    });
  }
})();
