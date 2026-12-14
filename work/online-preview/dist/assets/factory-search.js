(() => {
  const form = document.getElementById('factory-filters');
  const cards = [...document.querySelectorAll('#page-search [data-factory]')];
  const count = document.getElementById('factory-count');
  const filterCount = document.getElementById('factory-filter-count');
  const panel = form.querySelector('details');
  const empty = document.getElementById('factory-empty');

  function matchesLimit(value, limit) {
    const supplied = Boolean(value?.trim());
    const known = supplied && Number.isFinite(Number(value)) && Number(value) >= 0;
    if (limit === 'unknown') return !known;
    return !limit || (known && Number(value) <= Number(limit));
  }

  function update() {
    const { q, region, industry, certification, delivery, moq } = Object.fromEntries(new FormData(form));
    const words = q.normalize('NFKC').toLowerCase().trim().split(/\s+/u).filter(Boolean);
    const selected = [region, industry, certification, delivery, moq].filter(Boolean).length;
    filterCount.textContent = '已选 ' + selected + ' 项';
    filterCount.hidden = selected === 0;
    let matches = 0;
    for (const card of cards) {
      const { factoryRegion, industry: sector, cert, delivery: days, moq: minimum, keywords } = card.dataset;
      const search = (card.textContent + ' ' + keywords).normalize('NFKC').toLowerCase();
      const visible = (!region || factoryRegion.split(/\s+/).includes(region))
        && (!industry || industry === sector)
        && (!certification || cert.split('|').includes(certification))
        && matchesLimit(days, delivery)
        && matchesLimit(minimum, moq)
        && words.every(word => search.includes(word));
      card.hidden = !visible;
      if (visible) matches += 1;
    }
    count.textContent = `找到 ${matches} 条工厂资料`;
    empty.hidden = matches !== 0;
    if (current === 'search') fit();
  }

  function setQuery(query) {
    form.elements.q.value = query;
    update();
  }

  panel.addEventListener('toggle', () => {
    if (current === 'search') fit();
  });
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => queueMicrotask(update));
  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
  });
  window.factorySearch = { setQuery };
  update();
})();
