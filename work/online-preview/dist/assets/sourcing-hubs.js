(() => {
  const section = document.querySelector('.sourcing-explorer');
  const tabs = [...section.querySelectorAll('[data-sourcing-region]')];
  const hubs = document.getElementById('sourcing-hubs');
  const cards = [...hubs.children];
  const empty = document.getElementById('sourcing-empty');
  const count = document.getElementById('sourcing-count');
  const moreWrap = document.getElementById('sourcing-more-wrap');
  const more = document.getElementById('sourcing-more');
  const moreLabel = document.getElementById('sourcing-more-label');
  const lessLabel = document.getElementById('sourcing-less-label');
  let activeRegion = 'all';
  let expanded = false;
  let lastLimit = 0;

  function rowLimit() {
    const columns = Number(getComputedStyle(hubs).getPropertyValue('--sourcing-columns').trim());
    return 2 * (columns > 0 ? columns : 4);
  }

  function render() {
    const matching = cards.filter(card => activeRegion === 'all' || card.dataset.region === activeRegion);
    const limit = rowLimit();
    lastLimit = limit;
    if (matching.length <= limit) expanded = false;
    const visible = new Set(expanded ? matching : matching.slice(0, limit));
    cards.forEach(card => { card.hidden = !visible.has(card); });
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.sourcingRegion === activeRegion)));
    count.textContent = String(matching.length);
    hubs.hidden = matching.length === 0;
    empty.hidden = matching.length > 0;
    moreWrap.hidden = matching.length <= limit;
    more.setAttribute('aria-expanded', String(expanded));
    moreLabel.hidden = expanded;
    lessLabel.hidden = !expanded;
    if (typeof fit === 'function') fit();
  }

  function selectRegion(region) {
    activeRegion = region;
    expanded = false;
    render();
  }

  tabs.forEach(tab => tab.addEventListener('click', () => selectRegion(tab.dataset.sourcingRegion)));
  more.addEventListener('click', () => {
    expanded = !expanded;
    render();
    if (!expanded) {
      const bounds = more.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > window.innerHeight) more.scrollIntoView({block: 'nearest'});
    }
  });
  window.addEventListener('resize', () => {
    if (rowLimit() !== lastLimit) render();
  });
  hubs.addEventListener('click', event => {
    const link = event.target.closest('.hub-find');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !window.factorySearch || typeof show !== 'function') return;
    event.preventDefault();
    window.factorySearch.setQuery(new URL(link.href).searchParams.get('q') || '');
    show('search');
  });
  selectRegion('all');
})();
