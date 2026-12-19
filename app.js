(() => {
  'use strict';

  const copyTimers = new WeakMap();
  let lastAnnouncement = '';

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

    let message = ok ? 'Copied' : 'Copy failed';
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
    const text = target.matches('input, textarea')
      ? target.value
      : target.innerText.trim();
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

  function initShowcaseTabs() {
    const tablist = document.querySelector('.showcase-tabs');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('.ui-panel'));

    function activateTab(tab, opts) {
      const moveFocus = opts && opts.moveFocus;
      const key = tab.dataset.ui;

      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.toggleAttribute('focusgroupstart', selected);
        t.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel) => {
        const match = panel.dataset.panel === key;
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
        const matchingTab = tabs.find((t) => t.dataset.ui === panel.dataset.panel);
        if (matchingTab) activateTab(matchingTab);
      });
    });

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

  function initSectionRail() {
    const railItems = Array.from(document.querySelectorAll('.rail-item'));
    if (!railItems.length) return;

    const sections = railItems
      .map((item) => ({
        id: item.dataset.section,
        item,
        el: document.getElementById(item.dataset.section),
      }))
      .filter((entry) => entry.el);

    function setActive(id) {
      sections.forEach((entry) => {
        const active = entry.id === id;
        entry.item.classList.toggle('is-active', active);
        if (active) {
          entry.item.setAttribute('aria-current', 'location');
        } else {
          entry.item.removeAttribute('aria-current');
        }
      });
    }

    function updateFromScroll() {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 60) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      const pivot = window.innerHeight * 0.36;
      let current = sections[0].id;

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].el.getBoundingClientRect();
        if (rect.top <= pivot) {
          current = sections[i].id;
        }
      }

      setActive(current);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    sections.forEach((entry) => {
      entry.item.addEventListener('click', (event) => {
        if (entry.id === 'launch') {
          event.preventDefault();
          window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
          });
          if (history.replaceState) {
            history.replaceState(null, '', '#launch');
          }
        }
        setActive(entry.id);
      });
    });

    const brandLink = document.querySelector('.brand[href="#launch"]');
    if (brandLink) {
      brandLink.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: reducedMotion.matches ? 'auto' : 'smooth',
        });
        if (history.replaceState) {
          history.replaceState(null, '', '#launch');
        }
        setActive('launch');
      });
    }

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateFromScroll();
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateFromScroll();
  }

  initShowcaseTabs();
  initSectionRail();
})();
