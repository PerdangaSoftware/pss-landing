(() => {
  'use strict';

  const enData = window.PSS_DOCS;
  if (!enData) return;

  const ruData = window.PSS_DOCS_RU || null;
  const LANG_STORAGE_KEY = 'pss-docs-lang';

  const EN_UI = {
    skipLink: 'Skip to content',
    navHome: 'Home',
    navDocs: 'Documentation',
    searchBtn: 'Search',
    searchBtnAria: 'Search documentation',
    searchTitle: 'Search PSS Documentation',
    searchPlaceholder: 'Search guides, tweaks, apps, CLI commands, functions...',
    searchEmpty: 'No matching documentation entries for',
    searchNavHint: 'navigate',
    searchOpenHint: 'open',
    searchCloseHint: 'close',
    tocHeading: 'On this page',
    tocOverview: 'Overview',
    tocDetails: 'Details & Walkthrough',
    tocPreview: 'Interface Preview',
    tocContacts: 'Contacts & Links',
    tocCatalog: 'Complete Catalog',
    tocCodeDefault: 'Code Examples',
    prev: 'Previous',
    next: 'Next',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    entriesOf: '{shown} of {total} entries',
    docTitleSuffix: 'PSS Docs',
    menuToggleAria: 'Toggle documentation menu',
    langToggleAria: 'Switch documentation language'
  };

  function loadInitialLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ru' && ruData) return 'ru';
    } catch {}
    return 'en';
  }

  let currentLang = loadInitialLang();
  let data = currentLang === 'ru' && ruData ? ruData : enData;
  let ui = currentLang === 'ru' && ruData && ruData.ui ? ruData.ui : EN_UI;

  const sidebarNav = document.getElementById('sidebar-nav');
  const articleEl = document.getElementById('docs-article');
  const tocEl = document.getElementById('docs-toc');
  const sidebarEl = document.getElementById('docs-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const searchDialog = document.getElementById('search-dialog');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const langToggle = document.getElementById('lang-toggle');

  let orderedPageIds = data.sections.flatMap((section) => section.pages);
  const headerEl = document.querySelector('.docs-header');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const copyTimers = new WeakMap();
  let lastAnnouncement = '';
  let codeCounter = 0;
  let activeSearchIndex = 0;
  let currentSearchMatches = [];
  let tocEntries = [];
  let tocScrollTicking = false;
  let currentPageId = 'overview';
  let currentTabId = null;

  function applyStaticUi() {
    document.documentElement.lang = currentLang;
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText('skip-link', ui.skipLink);
    setText('nav-home', ui.navHome);
    setText('nav-docs', ui.navDocs);
    setText('search-trigger-label', ui.searchBtn);
    setText('search-title', ui.searchTitle);
    setText('search-hint-nav', ui.searchNavHint);
    setText('search-hint-open', ui.searchOpenHint);
    setText('search-hint-close', ui.searchCloseHint);

    const searchBtnEl = document.getElementById('search-trigger');
    if (searchBtnEl) searchBtnEl.setAttribute('aria-label', ui.searchBtnAria);
    if (searchInput) searchInput.placeholder = ui.searchPlaceholder;
    if (sidebarToggle) sidebarToggle.setAttribute('aria-label', ui.menuToggleAria);
    if (langToggle) {
      langToggle.setAttribute('aria-label', ui.langToggleAria);
      langToggle.querySelectorAll('.lang-opt').forEach((opt) => {
        opt.classList.toggle('is-active', opt.dataset.lang === currentLang);
      });
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatInline(text) {
    const links = [];
    const withPlaceholders = String(text).replace(
      /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,
      (_, label, url) => {
        const idx = links.length;
        links.push(
          `<a class="docs-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
        );
        return `\u0000LINK${idx}\u0000`;
      }
    );

    const escaped = escapeHtml(withPlaceholders);
    const formatted = escaped.replace(
      /`([^`]+)`|(\b(?:irm|iex|winget|choco|sc\.exe|pnputil|dism|sfc|RunPSS\.bat|PSS\.ps1|autounattend\.xml)\b|\b(?:Invoke|Get|Set|Show|Create|Update|Scan|Compare|Find|Install|Uninstall|Import|Start|Stop|Format|Parse|Resolve|Register|Unregister)-[A-Za-z0-9]+\b|\bWPFT(?:weaks|oggle)[A-Za-z0-9]+\b)/g,
      (match, backticked, token) => `<code>${backticked || token}</code>`
    );

    return formatted.replace(/\u0000LINK(\d+)\u0000/g, (_, idx) => links[Number(idx)]);
  }

  function highlightPowerShell(code) {
    const pattern =
      /(#[^\n]*)|("(?:`[\s\S]|[^"\\]|\\.)*"|'(?:''|[^'])*')|(\$\{?[A-Za-z_][A-Za-z0-9_:]*\}?)|(\[[A-Za-z0-9_.\[\], ]+\])|\b(if|elseif|else|foreach|for|while|do|switch|function|param|return|try|catch|finally|continue|break|in)\b|\b([A-Z][a-z]+-[A-Za-z0-9]+|irm|iex|git|cd|sc\.exe|powershell(?:\.exe)?)\b|(-(?:eq|ne|gt|lt|ge|le|match|notmatch|like|notlike|contains|in|and|or|not|Path|Name|Value|Type|Uri|UseBasicParsing|ErrorAction|ArgumentList|Verb|File|NoProfile|ExecutionPolicy|FilePath|Append|Force|StrategyName|LiteralPath|ImagePath|PassThru|Recurse|First)\b)/g;

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(code)) !== null) {
      result += escapeHtml(code.slice(lastIndex, match.index));
      const [full, cmt, str, variable, typeName, keyword, cmdlet, op] = match;
      if (cmt) result += `<span class="tok-cmt">${escapeHtml(cmt)}</span>`;
      else if (str) result += `<span class="tok-str">${escapeHtml(str)}</span>`;
      else if (variable) result += `<span class="tok-var">${escapeHtml(variable)}</span>`;
      else if (typeName) result += `<span class="tok-type">${escapeHtml(typeName)}</span>`;
      else if (keyword) result += `<span class="tok-kw">${escapeHtml(keyword)}</span>`;
      else if (cmdlet) result += `<span class="tok-cmd">${escapeHtml(cmdlet)}</span>`;
      else if (op) result += `<span class="tok-op">${escapeHtml(op)}</span>`;
      else result += escapeHtml(full);
      lastIndex = pattern.lastIndex;
    }

    result += escapeHtml(code.slice(lastIndex));
    return result;
  }

  function renderCodeBlock(block) {
    codeCounter += 1;
    const codeId = `code-block-${codeCounter}`;
    const highlighted = highlightPowerShell(block.code);

    return `
      <div class="code-card">
        <div class="code-card-head">
          <div class="code-card-meta">
            <span class="code-card-title">${escapeHtml(block.title)}</span>
            ${block.source ? `<span class="code-card-src">${escapeHtml(block.source)}</span>` : ''}
          </div>
          <span class="copy">
            <button
              type="button"
              class="copy-button"
              command="--copy"
              commandfor="${codeId}"
              aria-label="Copy ${escapeHtml(block.title)}"
            >
              <svg class="icon-copy" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="1.6" />
                <path d="M10.75 5.25V3.6A1.35 1.35 0 0 0 9.4 2.25H3.6A1.35 1.35 0 0 0 2.25 3.6v5.8a1.35 1.35 0 0 0 1.35 1.35h1.65" />
              </svg>
              <svg class="icon-check" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M3.2 8.4 6.4 11.6 12.8 4.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>${escapeHtml(ui.copy)}</span>
            </button>
            <span class="tip" role="status"></span>
          </span>
        </div>
        <pre class="code-pre" tabindex="0"><code id="${codeId}">${highlighted}</code></pre>
      </div>
    `;
  }

  function renderCallout(callout) {
    const toneClass =
      callout.type === 'warning' ? 'is-warning' : callout.type === 'tip' ? 'is-tip' : '';
    return `
      <aside class="callout ${toneClass}">
        <p class="callout-title">${escapeHtml(callout.title)}</p>
        <p class="callout-text">${formatInline(callout.text)}</p>
      </aside>
    `;
  }

  function renderCellValue(value, colIndex, isCategoryCol) {
    if (isCategoryCol) {
      const lower = String(value).toLowerCase();
      const cls =
        lower === 'essential'
          ? 'is-essential'
          : lower === 'advanced'
            ? 'is-advanced'
            : lower === 'preferences'
              ? 'is-preferences'
              : '';
      return `<span class="badge ${cls}">${escapeHtml(value)}</span>`;
    }
    if (colIndex === 0 && (/^(?:WPFT|Invoke-|Get-|Set-|Show-|Create-|Update-|Scan-|Compare-|Find-|Install-|Uninstall-|Import-|Do-|Write-|Read-)/.test(value) || value.length <= 16)) {
      return `<code>${escapeHtml(value)}</code>`;
    }
    return formatInline(value);
  }

  function renderTable(table, tableId) {
    const captionId = `${tableId || 'tbl'}-cap-${++codeCounter}`;
    const hasCategoryCol = table.headers[1] === 'Category' || table.headers[1] === 'Категория';
    const headerHtml = table.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('');
    const rowsHtml = table.rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell, idx) => `<td>${renderCellValue(cell, idx, hasCategoryCol && idx === 1)}</td>`)
            .join('')}</tr>`
      )
      .join('');

    return `
      <div class="table-wrapper" tabindex="0" role="region" aria-labelledby="${captionId}">
        <table class="docs-table" ${tableId ? `id="${escapeHtml(tableId)}"` : ''}>
          <caption id="${captionId}">${escapeHtml(table.caption)}</caption>
          <thead><tr>${headerHtml}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function renderFaq(items) {
    return `
      <div class="faq-list">
        ${items
          .map(
            (item, idx) => `
          <details class="faq-item" ${idx === 0 ? 'open' : ''}>
            <summary>${escapeHtml(item.q)}</summary>
            <div class="faq-body">${formatInline(item.a)}</div>
          </details>
        `
          )
          .join('')}
      </div>
    `;
  }

  function renderFigure(shot) {
    return `
      <figure class="docs-figure">
        <div class="docs-figure-stage">
          <img src="${escapeHtml(shot.src)}" width="${shot.width}" height="${shot.height}" alt="${escapeHtml(shot.alt)}" loading="lazy" />
        </div>
        <figcaption>${escapeHtml(shot.caption)}</figcaption>
      </figure>
    `;
  }

  function renderTabContent(tab) {
    let html = '';
    if (tab.paragraphs) {
      html += tab.paragraphs.map((p) => `<p class="docs-p">${formatInline(p)}</p>`).join('');
    }
    if (tab.bullets) {
      html += `<ul class="docs-list">${tab.bullets.map((b) => `<li>${formatInline(b)}</li>`).join('')}</ul>`;
    }
    if (tab.screenshot) {
      html += renderFigure(tab.screenshot);
    }
    if (tab.table) {
      html += renderTable(tab.table);
    }
    if (tab.faq) {
      html += renderFaq(tab.faq);
    }
    if (tab.codeBlocks) {
      html += tab.codeBlocks.map(renderCodeBlock).join('');
    }
    if (tab.callout) {
      html += renderCallout(tab.callout);
    }
    return html;
  }

  function renderSidebar(activeId) {
    sidebarNav.innerHTML = data.sections
      .map((section) => {
        const items = section.pages
          .map((pageId) => {
            const page = data.pages[pageId];
            const isCurrent = pageId === activeId;
            return `
              <li>
                <a class="sidebar-link" href="#${pageId}" data-page="${pageId}" ${isCurrent ? 'aria-current="page"' : ''}>
                  ${escapeHtml(page.navLabel)}
                </a>
              </li>
            `;
          })
          .join('');

        return `
          <details class="sidebar-group" open>
            <summary>${escapeHtml(section.title)}</summary>
            <ul class="sidebar-list">${items}</ul>
          </details>
        `;
      })
      .join('');
  }

  function renderPager(pageId) {
    const idx = orderedPageIds.indexOf(pageId);
    const prevId = idx > 0 ? orderedPageIds[idx - 1] : null;
    const nextId = idx >= 0 && idx < orderedPageIds.length - 1 ? orderedPageIds[idx + 1] : null;
    if (!prevId && !nextId) return '';

    const prevHtml = prevId
      ? `
        <a class="pager-link" href="#${prevId}">
          <span class="pager-dir">${escapeHtml(ui.prev)}</span>
          <span class="pager-title">${escapeHtml(data.pages[prevId].navLabel)}</span>
        </a>
      `
      : '';

    const nextHtml = nextId
      ? `
        <a class="pager-link is-next" href="#${nextId}">
          <span class="pager-dir">${escapeHtml(ui.next)}</span>
          <span class="pager-title">${escapeHtml(data.pages[nextId].navLabel)}</span>
        </a>
      `
      : '';

    return `<nav class="docs-pager" aria-label="Pagination">${prevHtml}${nextHtml}</nav>`;
  }

  function renderContactCards(cards) {
    return `
      <div class="contact-grid">
        ${cards
          .map(
            (card) => `
          <a class="contact-card" href="${escapeHtml(card.url)}" target="_blank" rel="noopener noreferrer">
            <div class="contact-card-head">
              <span class="contact-card-label">${escapeHtml(card.label)}</span>
              <span class="contact-card-arrow" aria-hidden="true">↗</span>
            </div>
            <h3 class="contact-card-title">${escapeHtml(card.title)}</h3>
            <p class="contact-card-desc">${escapeHtml(card.description)}</p>
            <span class="contact-card-url">${escapeHtml(card.handle)}</span>
          </a>
        `
          )
          .join('')}
      </div>
    `;
  }

  function renderToc(page) {
    const entries = [{ id: 'section-top', label: ui.tocOverview }];
    if (page.tabs && page.tabs.length) {
      entries.push({ id: 'section-details', label: ui.tocDetails });
    }
    if (page.screenshot) {
      entries.push({ id: 'section-preview', label: ui.tocPreview });
    }
    if (page.contactCards && page.contactCards.length) {
      entries.push({ id: 'section-contacts', label: ui.tocContacts });
    }
    if (page.filterableTable) {
      entries.push({ id: 'section-catalog', label: ui.tocCatalog });
    }
    if (page.codeBlocks && page.codeBlocks.length) {
      entries.push({ id: 'section-code', label: page.codeHeading || ui.tocCodeDefault });
    }

    if (entries.length <= 1) {
      tocEl.innerHTML = '';
      tocEntries = [];
      return;
    }

    tocEl.innerHTML = `
      <p class="toc-heading">${escapeHtml(ui.tocHeading)}</p>
      <ul class="toc-list">
        ${entries
          .map(
            (e, idx) =>
              `<li><a class="toc-link ${idx === 0 ? 'is-active' : ''}" href="#${e.id}" data-scroll-target="${e.id}" ${idx === 0 ? 'aria-current="location"' : ''}>${escapeHtml(e.label)}</a></li>`
          )
          .join('')}
      </ul>
    `;

    tocEntries = entries
      .map((e) => ({
        id: e.id,
        el: document.getElementById(e.id),
        link: tocEl.querySelector(`.toc-link[data-scroll-target="${e.id}"]`)
      }))
      .filter((item) => item.el && item.link);
  }

  function setActiveToc(id) {
    tocEntries.forEach((entry) => {
      const active = entry.id === id;
      entry.link.classList.toggle('is-active', active);
      if (active) {
        entry.link.setAttribute('aria-current', 'location');
      } else {
        entry.link.removeAttribute('aria-current');
      }
    });
  }

  function updateTocFromScroll() {
    if (!tocEntries.length) return;
    const headerH = headerEl ? headerEl.offsetHeight : 60;
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (window.scrollY < 24) {
      setActiveToc(tocEntries[0].id);
      return;
    }

    if (docHeight - scrollBottom < 48) {
      setActiveToc(tocEntries[tocEntries.length - 1].id);
      return;
    }

    const pivot = headerH + 64;
    let current = tocEntries[0].id;

    for (let i = 0; i < tocEntries.length; i++) {
      const rect = tocEntries[i].el.getBoundingClientRect();
      if (rect.top <= pivot) {
        current = tocEntries[i].id;
      }
    }

    setActiveToc(current);
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const behavior = reducedMotionQuery.matches ? 'auto' : 'smooth';

    if (sectionId === 'section-top') {
      window.scrollTo({ top: 0, behavior });
      setActiveToc('section-top');
      return;
    }

    const headerH = headerEl ? headerEl.offsetHeight : 60;
    const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH - 24);
    window.scrollTo({ top: targetTop, behavior });
    setActiveToc(sectionId);
  }

  function initTabsInArticle(initialTabId) {
    const tablist = articleEl.querySelector('.docs-tablist');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = Array.from(articleEl.querySelectorAll('.docs-tabpanel'));

    function activateTab(tab, opts) {
      const moveFocus = opts && opts.moveFocus;
      const targetKey = tab.dataset.tab;
      currentTabId = targetKey;

      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.toggleAttribute('focusgroupstart', selected);
        t.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel) => {
        const match = panel.dataset.panel === targetKey;
        if (match) {
          panel.removeAttribute('hidden');
          panel.tabIndex = 0;
        } else {
          panel.setAttribute('hidden', 'until-found');
          panel.removeAttribute('tabindex');
        }
      });

      try {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
      } catch {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
      if (moveFocus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          activateTab(tabs[nextIdx], { moveFocus: true });
        }
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const matchTab = tabs.find((t) => t.dataset.tab === panel.dataset.panel);
        if (matchTab) activateTab(matchTab);
      });
    });

    if (initialTabId) {
      const requested = tabs.find((t) => t.dataset.tab === initialTabId);
      if (requested) activateTab(requested);
    }

    if (typeof CSS !== 'undefined' && !CSS.supports('animation-timeline', 'scroll()')) {
      const first = tablist.firstElementChild;
      const last = tablist.lastElementChild;
      if (first && last && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              tablist.classList.toggle(
                entry.target === first ? 'more-start' : 'more-end',
                entry.intersectionRatio < 1
              );
            });
          },
          { root: tablist, threshold: 1, rootMargin: '1px' }
        );
        obs.observe(first);
        obs.observe(last);
      }
    }
  }

  function initTableFilter(filterConfig) {
    if (!filterConfig) return;
    const input = document.getElementById('table-filter-input');
    const countEl = document.getElementById('table-filter-count');
    const table = document.getElementById(filterConfig.id);
    if (!input || !table) return;

    const rows = Array.from(table.querySelectorAll('tbody tr'));
    const total = rows.length;

    const update = () => {
      const query = input.value.trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        const match = !query || row.textContent.toLowerCase().includes(query);
        row.hidden = !match;
        if (match) shown += 1;
      });
      if (countEl) {
        countEl.textContent = ui.entriesOf
          .replace('{shown}', String(shown))
          .replace('{total}', String(total));
      }
    };

    input.addEventListener('input', update);
    update();
  }

  function renderPage(pageId, tabId, opts) {
    const resolvedId = data.pages[pageId] ? pageId : 'overview';
    const page = data.pages[resolvedId];
    currentPageId = resolvedId;
    currentTabId = tabId || (page.tabs && page.tabs.length ? page.tabs[0].id : null);

    document.title = `${page.title} — ${ui.docTitleSuffix}`;
    renderSidebar(resolvedId);

    let html = `
      <div id="section-top" class="docs-section">
        <p class="docs-eyebrow">${escapeHtml(page.group)}</p>
        <h1 class="docs-title">${escapeHtml(page.title)}</h1>
        <p class="docs-lead">${formatInline(page.lead)}</p>
        <hr class="docs-divider" />
      </div>
    `;

    if (page.intro) {
      html += page.intro.map((p) => `<p class="docs-p">${formatInline(p)}</p>`).join('');
    }

    if (page.tabs && page.tabs.length) {
      const buttons = page.tabs
        .map(
          (tab, idx) => `
          <button
            type="button"
            role="tab"
            id="tab-${tab.id}"
            class="docs-tab"
            data-tab="${tab.id}"
            aria-selected="${idx === 0 ? 'true' : 'false'}"
            ${idx === 0 ? 'focusgroupstart' : ''}
          >
            ${escapeHtml(tab.label)}
          </button>
        `
        )
        .join('');

      const panels = page.tabs
        .map(
          (tab, idx) => `
          <div
            class="docs-tabpanel"
            role="tabpanel"
            aria-labelledby="tab-${tab.id}"
            data-panel="${tab.id}"
            ${idx === 0 ? 'tabindex="0"' : 'hidden="until-found"'}
          >
            <div class="docs-tabpanel-inner">${renderTabContent(tab)}</div>
          </div>
        `
        )
        .join('');

      html += `
        <section id="section-details" class="docs-tabs-wrap docs-section">
          <h2 class="docs-h2">${escapeHtml(ui.tocDetails)}</h2>
          <div class="docs-tablist scroller" focusgroup="tablist nomemory" role="tablist" aria-label="${escapeHtml(page.title)} sections">
            ${buttons}
          </div>
          <div class="docs-tabpanels">${panels}</div>
        </section>
      `;
    }

    if (page.screenshot) {
      html += `
        <section id="section-preview" class="docs-section">
          <h2 class="docs-h2">${escapeHtml(ui.tocPreview)}</h2>
          ${renderFigure(page.screenshot)}
        </section>
      `;
    }

    if (page.contactCards && page.contactCards.length) {
      html += `
        <section id="section-contacts" class="docs-section">
          <h2 class="docs-h2">${escapeHtml(ui.tocContacts)}</h2>
          ${renderContactCards(page.contactCards)}
        </section>
      `;
    }

    if (page.filterableTable) {
      const ft = page.filterableTable;
      html += `
        <section id="section-catalog" class="docs-section">
          <h2 class="docs-h2">${escapeHtml(ui.tocCatalog)}</h2>
          <div class="table-tools">
            <input
              type="search"
              id="table-filter-input"
              class="table-filter-input"
              placeholder="${escapeHtml(ft.placeholder)}"
              aria-label="${escapeHtml(ft.placeholder)}"
            />
            <span class="table-count" id="table-filter-count"></span>
          </div>
          ${renderTable(ft, ft.id)}
        </section>
      `;
    }

    if (page.codeBlocks && page.codeBlocks.length) {
      html += `
        <section id="section-code" class="docs-section">
          <h2 class="docs-h2">${escapeHtml(page.codeHeading || ui.tocCodeDefault)}</h2>
          ${page.codeBlocks.map(renderCodeBlock).join('')}
        </section>
      `;
    }

    if (page.callout) {
      html += renderCallout(page.callout);
    }

    html += renderPager(resolvedId);
    articleEl.innerHTML = html;

    renderToc(page);
    initTabsInArticle(tabId);
    initTableFilter(page.filterableTable);
    if (!(opts && opts.preserveScroll)) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    updateTocFromScroll();
  }

  function buildSearchIndex() {
    const entries = [];
    orderedPageIds.forEach((pageId) => {
      const page = data.pages[pageId];
      entries.push({
        pageId,
        tabId: null,
        title: page.title,
        group: page.group,
        snippet: page.lead,
        haystack: [page.title, page.navLabel, page.lead, ...(page.intro || [])].join(' ').toLowerCase()
      });

      if (page.tabs) {
        page.tabs.forEach((tab) => {
          const tableText = tab.table
            ? tab.table.rows.map((r) => r.join(' ')).join(' ')
            : '';
          const faqText = tab.faq
            ? tab.faq.map((f) => `${f.q} ${f.a}`).join(' ')
            : '';
          const codeText = tab.codeBlocks
            ? tab.codeBlocks.map((c) => `${c.title} ${c.code}`).join(' ')
            : '';
          const snippet =
            (tab.paragraphs && tab.paragraphs[0]) ||
            (tab.bullets && tab.bullets[0]) ||
            (tab.faq && tab.faq[0].q) ||
            page.lead;

          entries.push({
            pageId,
            tabId: tab.id,
            title: `${page.navLabel} — ${tab.label}`,
            group: page.group,
            snippet,
            haystack: [
              page.title,
              tab.label,
              ...(tab.paragraphs || []),
              ...(tab.bullets || []),
              tableText,
              faqText,
              codeText
            ]
              .join(' ')
              .toLowerCase()
          });
        });
      }

      if (page.contactCards) {
        page.contactCards.forEach((card) => {
          entries.push({
            pageId,
            tabId: null,
            title: `${card.title} — ${card.label}`,
            group: page.navLabel,
            snippet: card.description,
            haystack: [card.title, card.label, card.description, card.url, card.handle].join(' ').toLowerCase()
          });
        });
      }

      if (page.filterableTable) {
        page.filterableTable.rows.forEach((row) => {
          entries.push({
            pageId,
            tabId: null,
            title: `${row[0]} — ${row[2] || row[1]}`,
            group: page.navLabel,
            snippet: row[row.length - 1],
            haystack: row.join(' ').toLowerCase()
          });
        });
      }
    });
    return entries;
  }

  let searchIndex = buildSearchIndex();

  function renderSearchMatches(query) {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const tableGroupNames = new Set(
      orderedPageIds
        .filter((id) => data.pages[id].filterableTable)
        .map((id) => data.pages[id].navLabel)
    );
    const matches = tokens.length
      ? searchIndex
          .filter((item) => tokens.every((tok) => item.haystack.includes(tok)))
          .slice(0, 24)
      : searchIndex.filter((item) => !item.tabId && !tableGroupNames.has(item.group)).slice(0, 12);

    currentSearchMatches = matches;
    activeSearchIndex = 0;

    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-empty">${escapeHtml(ui.searchEmpty)} "${escapeHtml(query)}".</div>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (item, idx) => `
        <button
          type="button"
          class="search-result-item"
          role="option"
          aria-selected="${idx === 0 ? 'true' : 'false'}"
          data-idx="${idx}"
        >
          <span class="search-result-top">
            <span class="search-result-title">${escapeHtml(item.title)}</span>
            <span class="search-result-group">${escapeHtml(item.group)}</span>
          </span>
          <span class="search-result-snippet">${escapeHtml(item.snippet)}</span>
        </button>
      `
      )
      .join('');
  }

  function updateSearchSelection(nextIdx) {
    if (!currentSearchMatches.length) return;
    activeSearchIndex = (nextIdx + currentSearchMatches.length) % currentSearchMatches.length;
    const buttons = searchResults.querySelectorAll('.search-result-item');
    buttons.forEach((btn, idx) => {
      const selected = idx === activeSearchIndex;
      btn.setAttribute('aria-selected', String(selected));
      if (selected) btn.scrollIntoView({ block: 'nearest' });
    });
  }

  function openSearchMatch(item) {
    if (!item) return;
    searchDialog.close();
    const targetHash = item.tabId ? `#${item.pageId}/${item.tabId}` : `#${item.pageId}`;
    if (window.location.hash === targetHash) {
      renderPage(item.pageId, item.tabId);
    } else {
      window.location.hash = targetHash;
    }
  }

  function openSearchModal() {
    if (!searchDialog.open) {
      searchDialog.showModal();
    }
    searchInput.value = '';
    renderSearchMatches('');
    searchInput.focus();
  }

  function parseRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return { pageId: 'overview', tabId: null };
    const [pagePart, tabPart] = raw.split('/');
    if (data.pages[pagePart]) {
      return { pageId: pagePart, tabId: tabPart || null };
    }
    return { pageId: 'overview', tabId: null };
  }

  function syncRoute() {
    const { pageId, tabId } = parseRouteFromHash();
    renderPage(pageId, tabId);
    closeSidebar();
  }

  function openSidebar() {
    sidebarEl.classList.add('is-open');
    sidebarBackdrop.hidden = false;
    sidebarToggle.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebarEl.classList.remove('is-open');
    sidebarBackdrop.hidden = true;
    sidebarToggle.setAttribute('aria-expanded', 'false');
  }

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      if (previousFocus && previousFocus.focus) {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? ui.copied : ui.copyFailed;
    if (message === lastAnnouncement) message += '\u00A0';
    lastAnnouncement = message;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (tip) requestAnimationFrame(() => (tip.textContent = message));

    copyTimers.set(
      button,
      setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) tip.textContent = '';
      }, 2000)
    );
  }

  async function performCopy(button, target) {
    const text = target.innerText.trim();
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        reportCopy(button, true);
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      reportCopy(button, legacyCopy(text));
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener(
      'command',
      (event) => {
        if (event.command === '--copy' && event.source && event.target) {
          performCopy(event.source, event.target);
        }
      },
      true
    );
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) performCopy(button, target);
    });
  }

  const searchBtn = document.getElementById('search-trigger');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      if (!('commandForElement' in HTMLButtonElement.prototype)) {
        openSearchModal();
      } else {
        searchInput.value = '';
        renderSearchMatches('');
        requestAnimationFrame(() => searchInput.focus());
      }
    });
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = searchDialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    searchDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    searchDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) searchDialog.close();
    });
  }

  searchInput.addEventListener('input', () => renderSearchMatches(searchInput.value));

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateSearchSelection(activeSearchIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateSearchSelection(activeSearchIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      openSearchMatch(currentSearchMatches[activeSearchIndex]);
    }
  });

  searchResults.addEventListener('click', (e) => {
    const btn = e.target.closest('.search-result-item');
    if (!btn) return;
    openSearchMatch(currentSearchMatches[Number(btn.dataset.idx)]);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchDialog.open) searchDialog.close();
      else openSearchModal();
    }
  });

  tocEl.addEventListener('click', (e) => {
    const link = e.target.closest('.toc-link');
    if (!link) return;
    e.preventDefault();
    scrollToSection(link.dataset.scrollTarget);
  });

  const onTocScroll = () => {
    if (!tocScrollTicking) {
      tocScrollTicking = true;
      requestAnimationFrame(() => {
        updateTocFromScroll();
        tocScrollTicking = false;
      });
    }
  };

  window.addEventListener('scroll', onTocScroll, { passive: true });
  window.addEventListener('resize', onTocScroll, { passive: true });

  sidebarToggle.addEventListener('click', () => {
    if (sidebarEl.classList.contains('is-open')) closeSidebar();
    else openSidebar();
  });

  sidebarBackdrop.addEventListener('click', closeSidebar);
  window.addEventListener('hashchange', syncRoute);

  function setLanguage(nextLang) {
    if (nextLang === 'ru' && !ruData) return;
    currentLang = nextLang === 'ru' ? 'ru' : 'en';
    data = currentLang === 'ru' ? ruData : enData;
    ui = currentLang === 'ru' && ruData.ui ? ruData.ui : EN_UI;
    orderedPageIds = data.sections.flatMap((section) => section.pages);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {}
    applyStaticUi();
    searchIndex = buildSearchIndex();
    renderSearchMatches(searchInput ? searchInput.value : '');
    renderPage(currentPageId, currentTabId, { preserveScroll: true });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      setLanguage(currentLang === 'en' ? 'ru' : 'en');
    });
  }

  if (window.location.protocol !== 'file:' && /\/index\.html$/.test(window.location.pathname) && history.replaceState) {
    history.replaceState(
      null,
      '',
      window.location.pathname.replace(/\/index\.html$/, '/') + window.location.search + window.location.hash
    );
  }

  applyStaticUi();
  renderSearchMatches('');
  syncRoute();
})();
