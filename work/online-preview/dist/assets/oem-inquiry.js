(() => {
  const form = document.getElementById('oem-form');
  const industry = form.elements.namedItem('industry');
  const dynamicFields = document.getElementById('oem-specific-fields');
  const specific = document.getElementById('oem-specific');
  const files = document.getElementById('oem-files');
  const fileList = document.getElementById('oem-file-list');
  const fileClear = document.getElementById('oem-file-clear');
  const fileReminder = document.getElementById('oem-file-reminder');
  const status = document.getElementById('oem-status');
  const save = document.getElementById('oem-save');
  const clear = document.getElementById('oem-clear');
  const storageKey = 'yuanfactory:oem-inquiry:draft:v1';
  const fieldNames = [
    'product','industry','mode','requirements','quantity','futureQuantity','targetPrice',
    'currency','delivery','market','sampleNeeded','sampleQuantity','sampleDeadline',
    'brandLogo','brandLabels','brandPackaging','brandColor','brandDetails','certification',
    'contact','company','phone','email','consent','publicSummary'
  ];
  const industryTemplates = [
    { keys: ['toys'], fields: [
      ['material','面料或主体材质','例如水晶超柔、ABS'],
      ['filling','填充物','例如 PP 棉、泡棉、无填充'],
      ['dimension','产品尺寸','例如 25 cm'],
      ['features','是否带电或 AI 功能','例如可动、声音、互动功能']
    ]},
    { keys: ['electronics','components','appliances','lighting','electrical','telecom','energy'], fields: [
      ['voltage','电压及功率','例如 5 V / 3 W'],
      ['battery','电池类型及容量','如有电池，填写容量或希望达到的续航'],
      ['features','功能或性能参数','例如传感器、亮度、输出要求'],
      ['interface','通信或连接方式','例如 Bluetooth、Wi-Fi、USB']
    ]},
    { keys: ['clothing','textiles','footwear'], fields: [
      ['fabric','面料或主材质','例如棉、聚酯纤维'],
      ['weight','面料克重','例如 180 g/m²'],
      ['size','尺码或规格','例如 S–XL'],
      ['craft','印花、刺绣或加工工艺','例如丝网印刷']
    ]},
    { keys: ['metal','machinery','molds','auto','tools','industrial'], fields: [
      ['material','金属材质或牌号','例如 304 不锈钢、铝合金'],
      ['tolerance','尺寸与公差','例如关键尺寸 ±0.1 mm'],
      ['surface','表面处理','例如喷涂、电镀、抛光'],
      ['drawing','图纸或加工要求','例如 CNC、冲压、参考附件']
    ]},
    { keys: ['furniture','home'], fields: [
      ['material','主体材质','例如实木、板材、塑料'],
      ['structure','结构与尺寸','例如可折叠、需组装'],
      ['load','承重或使用条件','根据使用场景填写'],
      ['packing','包装及运输方式','例如平板包装、单件包装']
    ]},
    { keys: ['ceramics','glass'], fields: [
      ['size','尺寸及容量','例如口径 8 cm、300 ml'],
      ['color','釉色或外观效果','例如哑光白、透明'],
      ['process','烧制或成型工艺','例如中温烧制、吹制'],
      ['packing','防护及包装方式','例如单件防震包装']
    ]},
    { keys: ['packaging','paper'], fields: [
      ['material','包装或纸张材质','例如瓦楞纸、纸板'],
      ['dimensions','尺寸与结构','例如长 × 宽 × 高'],
      ['printing','印刷及表面处理','例如四色印刷、覆膜'],
      ['strength','承重或防护要求','例如运输及堆叠条件']
    ]},
    { keys: ['food','agriculture'], fields: [
      ['ingredients','原料及配方需求','例如主要成分、净含量'],
      ['process','加工或储存要求','例如冷链或常温'],
      ['shelf','目标保质期','例如 12 个月'],
      ['packing','规格及包装','例如 100 g / 袋']
    ]},
    { keys: ['plastics','chemicals'], fields: [
      ['material','原料及牌号','例如 PP、ABS 或配方要求'],
      ['process','成型或加工工艺','例如注塑、挤出'],
      ['dimensions','规格与性能','例如尺寸、耐温要求'],
      ['surface','颜色或外观','例如色号及光泽']
    ]},
    { keys: ['building','logistics'], fields: [
      ['material','主要材料','例如钢材、木材'],
      ['dimensions','尺寸、结构及安装条件','例如安装空间'],
      ['load','目标承重或性能','例如承重、耐候性'],
      ['packing','交付及包装','例如散件或组装']
    ]},
    { keys: ['beauty','medical','safety','baby'], fields: [
      ['material','材质、原料或产品组成','按实际产品填写'],
      ['size','规格及适用对象','例如尺寸、容量'],
      ['features','功能与使用条件','例如使用场景、性能需求'],
      ['quality','专项质量或测试要求','例如已有的检测文件']
    ]},
    { keys: ['sports','pets','stationery','jewelry','crafts','other'], fields: [
      ['material','材料或成分','例如主体材料'],
      ['size','尺寸与规格','例如长宽高、款式'],
      ['process','关键工艺或功能','例如加工方式'],
      ['appearance','外观或包装','例如颜色、表面效果']
    ]}
  ];

  let activeIndustry = '';
  const industryDrafts = {};
  let previousAttachments = [];

  function announce(message) {
    status.textContent = message;
    status.hidden = false;
  }

  function captureIndustry() {
    if (!activeIndustry) return;
    industryDrafts[activeIndustry] = Object.fromEntries(
      [...dynamicFields.querySelectorAll('[data-detail-key]')].map(input => [input.dataset.detailKey, input.value])
    );
  }

  function renderIndustry() {
    captureIndustry();
    activeIndustry = industry.value;
    const template = industryTemplates.find(item => item.keys.includes(activeIndustry));
    dynamicFields.replaceChildren();
    specific.hidden = !template;
    if (!template) return;
    const data = industryDrafts[activeIndustry] || {};
    for (const [key, title, placeholder] of template.fields) {
      const wrap = document.createElement('div');
      wrap.className = 'request-field';
      const label = document.createElement('label');
      label.htmlFor = 'oem-detail-' + key;
      label.textContent = title;
      const input = document.createElement('input');
      input.id = label.htmlFor;
      input.name = 'detail_' + key;
      input.type = 'text';
      input.maxLength = 300;
      input.placeholder = placeholder;
      input.dataset.detailKey = key;
      input.value = typeof data[key] === 'string' ? data[key] : '';
      wrap.append(label, input);
      dynamicFields.append(wrap);
    }
  }

  function renderSample() {
    const needed = form.elements.namedItem('sampleNeeded').value === 'yes';
    for (const wrap of form.querySelectorAll('.oem-sample-field')) {
      wrap.hidden = !needed;
      wrap.querySelector('input').disabled = !needed;
    }
  }

  function attachmentMetadata() {
    return [...files.files].map(file => ({name: file.name, size: file.size}));
  }

  function renderFiles() {
    const selected = attachmentMetadata();
    fileList.replaceChildren();
    for (const file of selected) {
      const row = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = file.name;
      const size = document.createElement('small');
      size.textContent = file.size >= 1048576
        ? (file.size / 1048576).toFixed(1) + ' MB'
        : Math.max(1, Math.round(file.size / 1024)) + ' KB';
      row.append(name, size);
      fileList.append(row);
    }
    fileList.hidden = selected.length === 0;
    fileClear.hidden = selected.length === 0 && previousAttachments.length === 0;
    fileReminder.hidden = selected.length > 0 || previousAttachments.length === 0;
    if (!fileReminder.hidden) {
      fileReminder.textContent = '草稿中记录了 ' + previousAttachments.length + ' 个附件，请重新选择文件。';
    }
  }

  function selectedLabel(name) {
    const select = form.elements.namedItem(name);
    return select.value ? select.options[select.selectedIndex].textContent : '待选择';
  }

  function updateSummary() {
    const summary = {
      product: form.elements.namedItem('product').value.trim() || '待填写',
      industry: selectedLabel('industry'),
      mode: selectedLabel('mode'),
      quantity: form.elements.namedItem('quantity').value.trim() || '待填写',
      files: files.files.length + ' 个'
    };
    for (const [key, value] of Object.entries(summary)) {
      document.getElementById('oem-summary-' + key).textContent = value;
    }
    const params = new URLSearchParams({find:'factories'});
    if (industry.value) params.set('industry',industry.value);
    document.getElementById('oem-find-factories').href = './?' + params.toString();
  }

  function restoreDraft() {
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== 'object' || !draft.fields) return;
      for (const name of fieldNames) {
        const field = form.elements.namedItem(name);
        if (field.type === 'checkbox') field.checked = draft.fields[name] === true;
        else if (typeof draft.fields[name] === 'string') field.value = draft.fields[name];
      }
      if (industry.value && draft.industryDetails && typeof draft.industryDetails === 'object') {
        industryDrafts[industry.value] = draft.industryDetails;
      }
      if (Array.isArray(draft.attachments)) {
        previousAttachments = draft.attachments.filter(file => file && typeof file.name === 'string' && Number.isFinite(file.size));
      }
      announce('已恢复本次浏览器会话中的询盘草稿。');
    } catch {
      announce('暂时无法恢复会话草稿，可以重新填写。');
    }
  }

  industry.addEventListener('change', renderIndustry);
  form.elements.namedItem('sampleNeeded').addEventListener('change', renderSample);
  files.addEventListener('change', () => {
    previousAttachments = [];
    renderFiles();
    updateSummary();
  });
  fileClear.addEventListener('click', () => {
    files.value = '';
    previousAttachments = [];
    renderFiles();
    updateSummary();
  });
  form.addEventListener('input', updateSummary);
  form.addEventListener('change', updateSummary);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    captureIndustry();
    const fields = Object.fromEntries(fieldNames.map(name => {
      const field = form.elements.namedItem(name);
      return [name, field.type === 'checkbox' ? field.checked : field.disabled ? '' : field.value.trim()];
    }));
    const draft = {
      fields,
      industryDetails: industryDrafts[industry.value] || {},
      attachments: files.files.length ? attachmentMetadata() : previousAttachments
    };
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(draft));
      announce('询盘草稿已保存到本次浏览器会话，附件内容未保存，尚未正式提交。');
    } catch {
      announce('浏览器未能保存草稿，请暂时保留当前页面中的资料。');
    }
  });

  clear.addEventListener('click', () => {
    if (!window.confirm('是否清除已填写的 OEM 询盘草稿？')) return;
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      announce('暂时无法清除会话中保存的草稿。');
      return;
    }
    form.reset();
    activeIndustry = '';
    for (const key of Object.keys(industryDrafts)) delete industryDrafts[key];
    previousAttachments = [];
    renderIndustry();
    renderSample();
    renderFiles();
    updateSummary();
    announce('询盘草稿已清除。');
  });

  restoreDraft();
  renderIndustry();
  renderSample();
  renderFiles();
  updateSummary();
  save.disabled = false;
  clear.disabled = false;
})();
