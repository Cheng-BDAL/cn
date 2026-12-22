// Keep the full, chronologically sorted list available without JavaScript.
(() => {
  const topics = document.getElementById('publication-topics');
  if (!topics) return;

  const english = topics.closest('[lang]').lang === 'en';
  const groups = [];
  const button = (className, label) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'news-more-toggle ' + className;
    el.textContent = label;
    return el;
  };
  const all = button('toggle-all', '');

  function syncAll() {
    const expanded = groups.every(group => !group.extra.hidden);
    all.textContent = english
      ? (expanded ? 'Collapse all' : 'Expand all')
      : (expanded ? '全部收起' : '全部展开');
    all.setAttribute('aria-expanded', String(expanded));
  }

  // Both the nine topics and the ungrouped review section start with a heading.
  for (const heading of topics.querySelectorAll('.publication-topic, .publication-line')) {
    const first = heading.nextElementSibling;
    if (!first?.matches('.publication-card') || !first.nextElementSibling?.matches('.publication-card')) continue;

    const extra = document.createElement('div');
    extra.id = 'more-' + (heading.id || heading.parentElement.id);
    extra.className = 'extra-papers';
    while (first.nextElementSibling?.matches('.publication-card')) {
      extra.append(first.nextElementSibling);
    }

    const remaining = extra.childElementCount;
    const showMore = english
      ? `Show ${remaining} more ${remaining === 1 ? 'paper' : 'papers'}`
      : `展开更多论文（还有 ${remaining} 篇）`;
    const toggle = button('topic-toggle', '');
    toggle.setAttribute('aria-controls', extra.id);
    const title = heading.querySelector('span') || heading;
    first.after(toggle, extra);

    function setExpanded(expanded) {
      // Where supported, browser Find can reveal a matching paper.
      if (!expanded && 'onbeforematch' in extra) extra.setAttribute('hidden', 'until-found');
      else extra.hidden = !expanded;
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.textContent = expanded ? (english ? 'Show fewer papers' : '收起更多论文') : showMore;
      toggle.setAttribute('aria-label', toggle.textContent + ' · ' + title.textContent.trim());
    }

    toggle.addEventListener('click', () => {
      setExpanded(!!extra.hidden);
      syncAll();
    });
    extra.addEventListener('beforematch', () => {
      setExpanded(true);
      syncAll();
    });
    if (remaining > 1) {
      const end = button('end-collapse', english ? 'Collapse' : '收起');
      end.setAttribute('aria-controls', extra.id);
      end.addEventListener('click', () => {
        setExpanded(false);
        syncAll();
        toggle.focus({ preventScroll: true });
        toggle.scrollIntoView({ block: 'center' });
      });
      extra.append(end);
    }
    setExpanded(false);
    groups.push({ extra, setExpanded });
  }

  if (!groups.length) return;
  const line = topics.querySelector('.publication-line');
  const bar = document.createElement('div');
  bar.className = 'publication-toolbar-row';
  line.before(bar);
  bar.append(line, all);
  all.setAttribute('aria-controls', groups.map(group => group.extra.id).join(' '));
  all.addEventListener('click', () => {
    const expand = all.getAttribute('aria-expanded') !== 'true';
    groups.forEach(group => group.setExpanded(expand));
    syncAll();
  });
  syncAll();
})();
