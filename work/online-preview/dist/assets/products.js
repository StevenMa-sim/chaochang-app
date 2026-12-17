(() => {
  const form = document.querySelector('#product-search');
  const input = document.querySelector('#product-query');
  const status = document.querySelector('#product-status');
  const market = document.querySelector('.market');
  const panels = document.querySelector('#product-panels');
  const showcase = document.querySelector('#product-showcase');
  const recommendations = document.querySelector('#product-recommendations');
  const triggers = [...document.querySelectorAll('[data-category]')];
  const categories = [...panels.querySelectorAll('.category-view')];
  const detail = document.querySelector('#product-detail');
  const normalize = value => value.normalize('NFKC').trim().toLowerCase();
  let active = null;
  let pinned = false;

  function render() {
    const words = normalize(input.value).split(/\s+/u).filter(Boolean);
    const searching = words.length > 0;
    market.classList.toggle('is-searching', searching);
    showcase.hidden = searching;
    recommendations.hidden = searching;
    panels.hidden = !searching && !active;
    status.hidden = !searching;
    for (const button of triggers) {
      button.setAttribute('aria-expanded', String(!searching && active === button.dataset.category));
    }

    let matches = 0;
    for (const category of categories) {
      let categoryMatches = 0;
      for (const group of category.querySelectorAll('.product-group')) {
        const context = category.querySelector('h2').textContent + ' ' + group.querySelector('h3').textContent;
        let groupMatches = 0;
        for (const item of group.querySelectorAll('li')) {
          const text = normalize(context + ' ' + item.textContent);
          const visible = words.every(word => text.includes(word));
          item.hidden = !visible;
          if (visible) groupMatches++;
        }
        group.hidden = groupMatches === 0;
        categoryMatches += groupMatches;
      }
      category.hidden = searching ? categoryMatches === 0 : category.id !== active;
      matches += categoryMatches;
    }
    status.textContent = matches ? `找到 ${matches} 个品类关键词` : '没有匹配的品类，请换个关键词。';
  }

  function closePanel() {
    active = null;
    pinned = false;
    render();
  }

  for (const trigger of triggers) {
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || normalize(input.value)) return;
      active = trigger.dataset.category;
      pinned = false;
      render();
    });
    trigger.addEventListener('click', () => {
      const category = trigger.dataset.category;
      if (active === category && pinned) {
        closePanel();
        return;
      }
      input.value = '';
      active = category;
      pinned = true;
      render();
    });
  }
  market.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && active && !detail.open) closePanel();
  });
  document.addEventListener('click', event => {
    if (active && !market.contains(event.target) && !detail.contains(event.target)
      && !event.target.closest('[data-product]')) closePanel();
  });
  market.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !active) return;
    const trigger = triggers.find(button => button.dataset.category === active);
    closePanel();
    trigger.focus();
  });
  input.addEventListener('input', closePanel);
  form.addEventListener('submit', event => {
    event.preventDefault();
    closePanel();
  });
  document.querySelector('main').addEventListener('click', event => {
    const button = event.target.closest('.product-term, [data-product]');
    if (!button) return;
    const name = button.dataset.product ?? button.textContent;
    const category = button.dataset.catalog
      ? document.getElementById(button.dataset.catalog)
      : button.closest('.category-view');
    const group = button.dataset.group ?? button.closest('.product-group').querySelector('h3').textContent;
    detail.querySelector('#product-category').textContent = category.querySelector('h2').textContent + ' / ' + group;
    detail.querySelector('#product-title').textContent = name;
    detail.querySelector('#product-factories').href = '../?' + new URLSearchParams({ find: 'factories', q: name });
    detail.querySelector('#product-guide').hidden = name !== '毛绒公仔';
    detail.showModal();
  });
  render();
})();

