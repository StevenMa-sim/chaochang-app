(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('quality-form'), industry = form.elements.namedItem('industry');
  const storageKey = 'yuanfactory:quality-records:v1';
  const fields = ['product','industry','supplier','quantity','cost','sampleDate','market','spec','version','sampleState','sampleFeedback','productionStage','progress','order','productionDate','productionNote','lot','method','inspectionSource','inspector','cert','issue','correction','inspectionResult','shipment','shipmentDate','shippingNote'];
  const fileInputs = {sample:'q-sample-files',confirmation:'q-confirm-files',production:'q-production-files',report:'q-report-files',shipment:'q-shipping-files'};
  const resultOptions = ['待检查','合格','不合格','需复验','不适用'];
  const groups = [
    {keys:['toys'],checks:['材质、填充及外观','成品尺寸与重量','缝线、连接件及小部件牢固性','功能与耐用性','目标市场安全检测报告','标签及包装数量']},
    {keys:['electronics','components','appliances','lighting','electrical','telecom','energy'],checks:['外观及结构尺寸','电气与功能参数','电池或供电性能（如适用）','接口与连接功能','温升、老化或可靠性记录','适用检测认证与标签']},
    {keys:['clothing','textiles','footwear'],checks:['面料成分与克重','尺寸、尺码与版型','色差与色牢度','缝制、印花及辅料','缩水率与洗涤性能','标签及包装']},
    {keys:['metal','machinery','molds','auto','tools','industrial'],checks:['材质牌号与证明','图纸尺寸及公差','表面处理及外观','结构、装配及功能','关键性能或耐久试验','包装防护与批次追溯']},
    {keys:['furniture','home'],checks:['主要材料与结构','成品尺寸及外观','承重与稳定性','装配、开合及使用功能','表面工艺与色差','包装配件与安装说明']},
    {keys:['ceramics','glass'],checks:['尺寸、容量及重量','釉面、气泡及外观缺陷','结构完整性','防漏及使用功能（如适用）','适用材料检测报告','包装防震与数量']},
    {keys:['packaging','paper'],checks:['材质及厚度','箱规与结构尺寸','印刷、色差及表面质量','承重与保护性能','标签、条码及数量','运输防护']},
    {keys:['food','agriculture'],checks:['配方及原料信息','净含量、外观及规格','批次与保质期','适用食品或农产品检测证明','储存与运输条件','包装密封及标签']},
    {keys:['plastics','chemicals'],checks:['原料及批次资料','成型外观及尺寸','材料性能与适用检测','颜色及表面质量','包装防护与标识','必要的安全文件']},
    {keys:['building','logistics'],checks:['材质与型号','结构及安装尺寸','负载与功能性能','防护及表面质量','适用工程或安全文件','包装及交付数量']},
    {keys:['beauty','medical','safety','baby'],checks:['材质或成分与规格','外观、尺寸及完整性','产品功能与适用条件','适用质量和安全检测文件','批次与可追溯标识','包装及使用说明']},
    {keys:['sports','pets','stationery','jewelry','crafts','other'],checks:['材料与产品规格','尺寸、重量及外观','关键工艺及使用功能','连接与耐用性能','适用检测文件','包装、标签及数量']}
  ];
  let records = [], activeId = null, activeIndustry = '', currentRows = [], checkDrafts = new Map(), attachmentNames = {}, dirty = false;
  let storageAvailable = true;
  const text = (v,n=3000) => typeof v === 'string' ? v.slice(0,n) : '';
  const uniqueId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  function node(tag, cls, content) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (content != null) e.textContent = content;
    return e;
  }
  function setStatus(message) {for(const id of ['q-status','q-quick-status']){$(id).textContent=message;$(id).hidden=false;}}
  function normalizeRows(rows) {
    return Array.isArray(rows)?rows.slice(0,40).filter(r=>r&&typeof r==='object').map(r=>({name:text(r.name,150),result:resultOptions.includes(r.result)?r.result:'待检查',note:text(r.note,500),custom:r.custom===true})):[];
  }
  function normalizeAttachments(value) {
    return Object.fromEntries(Object.keys(fileInputs).map(key=>[key,Array.isArray(value?.[key])?value[key].filter(n=>typeof n==='string').slice(0,50).map(n=>n.slice(0,250)):[]]));
  }
  function readRecords(){
    try{
      const raw=JSON.parse(localStorage.getItem(storageKey)||'[]');
      if(!Array.isArray(raw))throw new Error('Invalid records');
      records=raw.filter(r=>r&&typeof r.id==='string'&&r.fields&&typeof r.fields.product==='string').slice(0,100);
    }catch{storageAvailable=false;setStatus('当前浏览器无法读取本机记录；仍可填写，暂不可保存。');}
  }
  function persist(next){
    try{localStorage.setItem(storageKey,JSON.stringify(next));records=next;return true;}
    catch{setStatus('本机保存失败，可能是浏览器存储空间或权限受限。请保留当前页面资料。');return false;}
  }
  function labelForIndustry(){return industry.value?industry.options[industry.selectedIndex].textContent:'待选择';}
  function get(name){return form.elements.namedItem(name).value;}
  function set(name,value){const el=form.elements.namedItem(name);el.value=text(value,3000);}
  function updateSummary(){
    $('q-summary-product').textContent=get('product').trim()||'待填写';
    $('q-summary-industry').textContent=labelForIndustry();
    $('q-summary-sample').textContent=get('sampleState')||'未确认';
    $('q-summary-production').textContent=(get('productionStage')||'待开始')+(get('progress')!==''?' · '+get('progress')+'%':'');
    $('q-summary-result').textContent=get('inspectionResult')||'未确认';
    $('q-summary-shipment').textContent=get('shipment')||'未确认';
    const params = new URLSearchParams({find:'factories'});
    if(industry.value)params.set('industry',industry.value);
    $('q-factories').href='./?'+params.toString();
    $('q-count').textContent=currentRows.filter(r=>r.result!=='待检查').length+' / '+currentRows.length+' 项已记录';
  }
  function renderChecks(){
    const list=$('q-checklist');list.replaceChildren();
    $('q-check-title').textContent=industry.value?labelForIndustry()+' · 建议检查项目':'请先选择所属行业';
    $('q-add-check').disabled=currentRows.length>=40||!industry.value;
    if(!currentRows.length){list.append(node('p','quality-empty','选择所属行业后，系统将生成相应的验收项目。'));updateSummary();return;}
    currentRows.forEach((row,index)=>{
      const block=node('div','quality-check-row'),nameBox=node('div','check-name');
      if(row.custom){
        const l=node('label',null,'自定义项目');const input=node('input');input.value=row.name;input.maxLength=150;input.placeholder='输入检查项目';input.addEventListener('input',()=>{row.name=input.value;dirty=true;});l.append(input);nameBox.append(l);
        const remove=node('button','quality-remove','移除本项');remove.type='button';remove.addEventListener('click',()=>{currentRows.splice(index,1);dirty=true;renderChecks();});nameBox.append(remove);
      }else nameBox.append(node('strong',null,row.name));
      const resultLabel=node('label',null,'检查结果'),select=node('select');
      select.setAttribute('aria-label',row.name+' 检查结果');
      for(const result of resultOptions){const option=node('option',null,result);option.value=result;select.append(option);}
      select.value=row.result;
      select.addEventListener('change',()=>{row.result=select.value;dirty=true;updateSummary();});
      resultLabel.append(select);
      const noteLabel=node('label',null,'实测 / 备注'),note=node('input');note.placeholder='填写实测值、偏差或依据';note.maxLength=500;note.value=row.note;note.addEventListener('input',()=>{row.note=note.value;dirty=true;});noteLabel.append(note);
      block.append(nameBox,resultLabel,noteLabel);list.append(block);
    });
    updateSummary();
  }
  function changeIndustry(){
    if(activeIndustry)checkDrafts.set(activeIndustry,currentRows);
    activeIndustry=industry.value;
    const found=groups.find(g=>g.keys.includes(activeIndustry));
    currentRows=checkDrafts.get(activeIndustry)||((found?.checks||[]).map(name=>({name,result:'待检查',note:'',custom:false})));
    renderChecks();
  }
  function renderAttachments(){
    for(const [key,id] of Object.entries(fileInputs)){
      const input=$(id),note=document.querySelector('[data-file-note="'+key+'"]'),names=attachmentNames[key]||[];
      note.replaceChildren(document.createTextNode(names.length?'已记录 '+names.join('、')+(input.files.length?'（文件未上传）':'（原文件需重新选择）'):'仅记录所选文件名称，文件内容不会上传或存储。'));
      if(names.length){
        const clear=node('button','quality-remove','清除文件记录');clear.type='button';clear.addEventListener('click',()=>{input.value='';attachmentNames[key]=[];dirty=true;renderAttachments();});note.append(document.createTextNode(' '),clear);
      }
    }
  }
  function exportRecord(record){
    const data={...record,disclaimer:'本机自行填写记录，不构成平台验厂认证、第三方报告或出货授权。附件仅有文件名。'};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'});
    const url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='quality-record-'+record.id.replace(/[^a-zA-Z0-9-]/g,'')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function renderRecords(){
    const list=$('q-record-list');list.replaceChildren();$('q-record-count').textContent=String(records.length);
    if(!records.length){list.append(node('p','quality-empty','暂无已保存记录。'));return;}
    for(const r of records){
      const card=node('div','quality-record');card.append(node('strong',null,r.fields.product||'未命名项目'));
      const when=new Date(r.updatedAt),date=Number.isNaN(when.getTime())?'日期未知':when.toLocaleString('zh-CN',{dateStyle:'short',timeStyle:'short'});
      card.append(node('small',null,(r.fields.inspectionResult||'未确认')+' · '+date));
      const controls=node('div','quality-record-actions'),edit=node('button','quality-btn','继续编辑'),download=node('button','quality-btn','导出'),del=node('button','quality-btn delete','删除');
      for(const b of [edit,download,del])b.type='button';
      edit.addEventListener('click',()=>{if(dirty&&!window.confirm('当前修改尚未保存，切换项目会丢失这些修改。继续吗？'))return;loadRecord(r);});
      download.addEventListener('click',()=>exportRecord(r));
      del.addEventListener('click',()=>{if(!window.confirm('确定删除该本机验收记录？'))return;if(persist(records.filter(x=>x.id!==r.id))){if(activeId===r.id)activeId=null;renderRecords();setStatus('已删除所选本机记录。');}});
      controls.append(edit,download,del);card.append(controls);list.append(card);
    }
  }
  function resetRecord(){
    form.reset();activeId=null;activeIndustry='';currentRows=[];checkDrafts=new Map();attachmentNames=normalizeAttachments({});dirty=false;renderChecks();renderAttachments();updateSummary();
  }
  function loadRecord(record){
    resetRecord();
    activeId=record.id;
    for(const name of fields)set(name,record.fields[name]);
    activeIndustry=industry.value;
    const saved=normalizeRows(record.checks);
    if(saved.length||!activeIndustry){currentRows=saved;renderChecks();}else changeIndustry();
    attachmentNames=normalizeAttachments(record.attachments);
    renderAttachments();updateSummary();dirty=false;setStatus('已打开本机记录，可继续编辑。');$('sample-application').scrollIntoView({behavior:'smooth',block:'start'});
  }
  industry.addEventListener('change',changeIndustry);
  form.addEventListener('input',()=>{dirty=true;updateSummary();});
  form.addEventListener('change',()=>{dirty=true;updateSummary();});
  $('q-add-check').addEventListener('click',()=>{
    if(!industry.value||currentRows.length>=40)return;
    currentRows.push({name:'',result:'待检查',note:'',custom:true});dirty=true;renderChecks();$('q-checklist').lastElementChild.querySelector('input').focus();
  });
  for(const [key,id] of Object.entries(fileInputs))$(id).addEventListener('change',()=>{
    attachmentNames[key]=[...$(id).files].slice(0,50).map(file=>file.name.slice(0,250));dirty=true;renderAttachments();
  });
  $('q-new').addEventListener('click',()=>{if(dirty&&!window.confirm('尚未保存的修改将丢失，是否新建项目？'))return;resetRecord();setStatus('已创建空白项目。');$('sample-application').scrollIntoView({behavior:'smooth',block:'start'});});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity()||!storageAvailable)return;
    if(!get('product').trim()){setStatus('请填写产品名称。');$('q-product').focus();return;}
    if(currentRows.some(row=>row.custom&&!row.name.trim())){setStatus('请填写自定义检查项目名称，或移除空白项目。');$('quality-checklist').scrollIntoView({behavior:'smooth'});return;}
    if(!activeId&&records.length>=100){setStatus('本机记录已达 100 个，请先导出并删除不再需要的记录。');return;}
    const id=activeId||uniqueId(),record={
      id,updatedAt:new Date().toISOString(),
      fields:Object.fromEntries(fields.map(name=>[name,get(name).trim()])),
      checks:currentRows.map(r=>({...r,name:r.name.trim()})),
      attachments:normalizeAttachments(attachmentNames)
    };
    if(persist([record,...records.filter(r=>r.id!==id)])){activeId=id;dirty=false;renderRecords();setStatus('已保存到本机验收记录。资料没有发送给工厂或第三方。');}
  });
  readRecords();
  resetRecord();renderRecords();
  $('q-save').disabled=!storageAvailable;$('q-quick-save').disabled=!storageAvailable;$('q-new').disabled=false;
})();
