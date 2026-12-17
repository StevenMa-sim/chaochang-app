(() => {
  const form = document.getElementById('rfq-form');
  const save = document.getElementById('rfq-save');
  const clear = document.getElementById('rfq-clear');
  const status = document.getElementById('rfq-status');
  const storageKey = 'yuanfactory:procurement-request:draft:v1';
  const fields = ['product', 'requirements', 'quantity', 'delivery', 'budget', 'currency', 'country', 'company', 'contact', 'email', 'consent', 'publicSummary'];

  function announce(message) {
    status.textContent = message;
    status.hidden = false;
  }

  function restoreDraft() {
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== 'object') return;
      for (const name of fields) {
        const field = form.elements.namedItem(name);
        if (field.type === 'checkbox') {
          field.checked = draft[name] === true;
        } else if (typeof draft[name] === 'string') {
          field.value = draft[name];
        }
      }
      announce('已恢复本次浏览器会话中的采购草稿。');
    } catch {
      announce('暂时无法恢复会话草稿，可以重新填写。');
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const draft = Object.fromEntries(fields.map(name => {
      const field = form.elements.namedItem(name);
      return [name, field.type === 'checkbox' ? field.checked : field.value.trim()];
    }));
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(draft));
      announce('采购草稿已保存到本次浏览器会话，尚未提交平台。');
    } catch {
      announce('浏览器未能保存草稿，请暂时保留当前页面中的资料。');
    }
  });

  clear.addEventListener('click', () => {
    if (!window.confirm('是否清除已填写的采购草稿？')) return;
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      announce('暂时无法清除会话中保存的草稿。');
      return;
    }
    form.reset();
    announce('采购草稿已清除。');
  });

  restoreDraft();
  save.disabled = false;
  clear.disabled = false;
})();
