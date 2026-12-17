(() => {
  const form = document.getElementById('factory-filters');
  const cards = [...document.querySelectorAll('#page-search [data-factory]')];
  const count = document.getElementById('factory-count');
  const filterCount = document.getElementById('factory-filter-count');
  const panel = form.querySelector('details');
  const empty = document.getElementById('factory-empty');
  const industryQuery = document.getElementById('factory-industry-query');
  const industrySelect = form.elements.industry;
  const industryToggle = document.getElementById('factory-industry-toggle');
  const industryMenu = document.getElementById('factory-industry-menu');
  const industryOptions = document.getElementById('factory-industry-options');
  const industryField = industryToggle.closest('.factory-industry');
  const industryGroups = [...industrySelect.querySelectorAll('optgroup')];

  function menuOption(option) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'industry-option';
    button.textContent = option.textContent;
    button.dataset.value = option.value;
    button.setAttribute('aria-pressed', String(option.value === industrySelect.value));
    button.addEventListener('click', () => {
      industrySelect.value = option.value;
      industryToggle.textContent = option.textContent;
      closeIndustryMenu(true);
      update();
    });
    return button;
  }

  function refreshIndustryOptions() {
    const words = industryQuery.value.normalize('NFKC').toLowerCase().trim().split(/\s+/u).filter(Boolean);
    const children = [];
    if (!words.length) children.push(menuOption(industrySelect.options[0]));
    for (const group of industryGroups) {
      const matches = [...group.children].filter(option => {
        const text = (option.textContent + ' ' + (option.dataset.terms || '')).normalize('NFKC').toLowerCase();
        return words.every(word => text.includes(word));
      });
      if (!matches.length) continue;
      const section = document.createElement('div');
      section.className = 'industry-option-group';
      const heading = document.createElement('div');
      heading.className = 'industry-group-label';
      heading.textContent = group.label;
      section.append(heading, ...matches.map(menuOption));
      children.push(section);
    }
    if (!children.length) {
      const empty = document.createElement('p');
      empty.className = 'industry-empty';
      empty.textContent = '没有匹配行业';
      children.push(empty);
    }
    industryOptions.replaceChildren(...children);
    industryOptions.scrollTop = 0;
  }

  function closeIndustryMenu(focus = false) {
    industryMenu.hidden = true;
    industryToggle.setAttribute('aria-expanded', 'false');
    if (focus) industryToggle.focus();
    if (current === 'search') fit();
  }

  function openIndustryMenu() {
    industryQuery.value = '';
    refreshIndustryOptions();
    industryMenu.hidden = false;
    industryToggle.setAttribute('aria-expanded', 'true');
    if (current === 'search') fit();
    industryQuery.focus({preventScroll: true});
  }

  industryToggle.addEventListener('click', () => {
    if (industryMenu.hidden) openIndustryMenu();
    else closeIndustryMenu();
  });
  industryQuery.addEventListener('input', refreshIndustryOptions);
  industryField.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !industryMenu.hidden) {
      event.preventDefault();
      closeIndustryMenu(true);
      return;
    }
    if (industryMenu.hidden) {
      if (event.key === 'ArrowDown') {event.preventDefault(); openIndustryMenu();}
      return;
    }
    const buttons = [...industryOptions.querySelectorAll('button')];
    const index = buttons.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
      if (next < 0) industryQuery.focus();
      else if (buttons.length) buttons[Math.min(next, buttons.length - 1)].focus();
    } else if (event.key === 'Enter' && document.activeElement === industryQuery) {
      event.preventDefault();
      if (buttons.length === 1) buttons[0].click();
    }
  });
  document.addEventListener('click', event => {
    if (!industryMenu.hidden && !industryField.contains(event.target)) closeIndustryMenu();
  });
  industryField.addEventListener('focusout', event => {
    if (!industryMenu.hidden && event.relatedTarget && !industryField.contains(event.relatedTarget)) closeIndustryMenu();
  });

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
    if (!panel.open && !industryMenu.hidden) closeIndustryMenu();
    if (current === 'search') fit();
  });
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => queueMicrotask(() => {
    industryQuery.value = '';
    industryToggle.textContent = industrySelect.options[industrySelect.selectedIndex].textContent;
    closeIndustryMenu();
    update();
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
  });
  function setIndustry(value) {
    const option = [...industrySelect.options].find(option => option.value === value);
    if (!option) return;
    industrySelect.value = option.value;
    industryToggle.textContent = option.textContent;
    if (value) panel.open = true;
    closeIndustryMenu();
    update();
  }
  window.factorySearch = { setQuery, setIndustry };
  update();
})();
