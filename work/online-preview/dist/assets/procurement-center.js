(() => {
  'use strict';

  const form = document.getElementById('notice-filters');
  const query = document.getElementById('notice-query');
  const category = document.getElementById('notice-category');
  const kind = document.getElementById('notice-kind');
  const source = document.getElementById('notice-source');
  const status = document.getElementById('status');
  const count = document.getElementById('result-count');
  const list = document.getElementById('notices');
  const empty = document.getElementById('empty-state');
  const emptyTitle = document.getElementById('empty-title');
  const emptyDescription = document.getElementById('empty-description');
  const emptyAction = document.getElementById('empty-action');

  let notices = [];
  let phase = 'loading';
  let checkedAt = null;
  let requestNumber = 0;

  function create(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function normalizeNotice(notice) {
    if (!notice || typeof notice.title !== 'string' || !notice.title.trim()) return null;
    let url;
    try {
      url = new URL(notice.url);
    } catch {
      return null;
    }
    if (url.protocol !== 'https:' || url.hostname !== 'www.shantou.gov.cn' ||
        url.username || url.password || url.port) return null;
    return {
      title: notice.title.trim(),
      source: typeof notice.source === 'string' ? notice.source : '',
      category: typeof notice.category === 'string' ? notice.category : '',
      kind: typeof notice.kind === 'string' ? notice.kind : '',
      url: url.href
    };
  }

  function extendOptions(select, values) {
    const current = new Set(Array.from(select.options, option => option.value));
    for (const value of values) {
      if (!value || current.has(value)) continue;
      select.append(create('option', '', value));
      current.add(value);
    }
  }

  function buildNotice(notice) {
    const card = create('article', 'notice-card');
    const meta = create('div', 'notice-meta');
    meta.append(
      create('span', 'notice-tag' + (notice.kind === '状态更新' ? ' update' : ''), notice.kind || '公告'),
      create('span', 'notice-category', notice.category || '未分类')
    );
    const title = create('a', 'notice-title', notice.title);
    title.href = notice.url;
    title.target = '_blank';
    title.rel = 'noopener noreferrer';

    const bottom = create('div', 'notice-bottom');
    const original = create('a', 'notice-original', '查看官方原文 ↗');
    original.href = notice.url;
    original.target = '_blank';
    original.rel = 'noopener noreferrer';
    bottom.append(create('span', '', notice.source || '官方公告'), original);
    card.append(meta, title, bottom);
    return card;
  }

  function filteredNotices() {
    const words = query.value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
    return notices.filter(notice => {
      const searchable = [notice.title, notice.source, notice.category, notice.kind].join(' ').normalize('NFKC').toLowerCase();
      return words.every(word => searchable.includes(word)) &&
        (!category.value || notice.category === category.value) &&
        (!kind.value || notice.kind === kind.value) &&
        (!source.value || notice.source === source.value);
    });
  }

  function showEmpty(title, description, actionText) {
    empty.hidden = false;
    emptyTitle.textContent = title;
    emptyDescription.textContent = description;
    emptyAction.textContent = actionText;
  }

  function render() {
    empty.hidden = true;
    list.replaceChildren();
    if (phase === 'loading') {
      count.textContent = '正在读取公告';
      status.textContent = '正在连接公告数据…';
      return;
    }
    if (phase === 'error') {
      count.textContent = '公告暂不可用';
      status.textContent = '读取失败';
      showEmpty('暂时无法读取公告', '请重新读取数据，或直接访问右侧官方公告来源查询最新信息。', '重新读取');
      return;
    }
    const matches = filteredNotices();
    count.textContent = '共 ' + matches.length + ' 条公告';
    status.textContent = checkedAt ? '最近成功检查：' + new Intl.DateTimeFormat('zh-CN', {
      dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Shanghai'
    }).format(checkedAt) : '尚未完成首次采集';
    if (!matches.length) {
      if (!checkedAt && !notices.length) {
        showEmpty('公告数据正在筹备', '尚未完成首次采集。你可以先访问官方公告来源，或者填写自己的采购需求。', '重新读取');
      } else if (!notices.length) {
        showEmpty('本次未发现符合范围的公告', '官方来源上可能仍有其他行业或地区的公告，可通过右侧来源查询。', '重新读取');
      } else {
        showEmpty('没有匹配的公告', '试试其他关键词、行业或公告类型，或者清除当前筛选条件。', '清除筛选');
      }
      return;
    }
    list.append(...matches.map(buildNotice));
  }

  async function loadNotices() {
    const request = ++requestNumber;
    phase = 'loading';
    render();
    try {
      const response = await fetch('./data/procurement.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('公告数据不可用');
      const payload = await response.json();
      if (!payload || !Array.isArray(payload.notices)) throw new Error('公告数据格式异常');
      if (request !== requestNumber) return;
      const date = payload.checkedAt ? new Date(payload.checkedAt) : null;
      checkedAt = date && Number.isFinite(date.getTime()) ? date : null;
      notices = payload.notices.map(normalizeNotice).filter(Boolean);
      extendOptions(category, notices.map(notice => notice.category));
      extendOptions(kind, notices.map(notice => notice.kind));
      extendOptions(source, notices.map(notice => notice.source));
      phase = 'ready';
    } catch {
      if (request !== requestNumber) return;
      phase = 'error';
    }
    render();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('reset', () => queueMicrotask(render));
  emptyAction.addEventListener('click', () => {
    if (phase === 'ready' && notices.length) form.reset();
    else loadNotices();
  });

  loadNotices();
})();
