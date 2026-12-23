(() => {
  const $ = s => document.querySelector(s);
  const sheetBox = document.createElement('div');
  sheetBox.innerHTML = '<label>Private Google Sheet URL<input type="url" placeholder="https://docs.google.com/spreadsheets/..."></label><a hidden target="_blank" rel="noopener noreferrer">Open private sheet</a> <button type="button">Save sheet link on this device</button><p role="status"></p>';
  $('#enquiries h2').after(sheetBox);
  const sheetInput=sheetBox.querySelector('input'), sheetLink=sheetBox.querySelector('a');
  function setSheet(value) {
    try { const u=new URL(value); if(u.origin !== 'https://docs.google.com' || !u.pathname.startsWith('/spreadsheets/')) throw Error(); sheetLink.href=u.href; sheetLink.hidden=false; return true; } catch { sheetLink.hidden=true; return false; }
  }
  try { sheetInput.value=localStorage.getItem('chandu-private-sheet-link') || ''; setSheet(sheetInput.value); } catch {}
  sheetBox.querySelector('button').onclick=()=>{
    if(!setSheet(sheetInput.value)) { sheetBox.querySelector('p').textContent='Enter a Google Sheets URL.'; return; }
    try { localStorage.setItem('chandu-private-sheet-link',sheetInput.value); sheetBox.querySelector('p').textContent='Link saved on this device.'; } catch { sheetBox.querySelector('p').textContent='Storage unavailable.'; }
  };
  const storage = 'chandu-inventory-draft-v1';
  let draft;
  try { draft = JSON.parse(localStorage.getItem(storage) || 'null') || structuredClone(window.CHANDU_INVENTORY || {}); }
  catch { draft = structuredClone(window.CHANDU_INVENTORY || {}); }
  const select = $('#inventory-product'), form = $('#inventory-form');
  for (const [category, set] of Object.entries(ChanduProducts.categories)) {
    const group = document.createElement('optgroup'); group.label = set.title;
    for (const [name] of set.items) {
      const option = new Option(name, category + '/' + ChanduProducts.slug(name));
      option.dataset.category = category; option.dataset.name = name; group.appendChild(option);
    }
    select.appendChild(group);
  }
  function load() {
    const opt = select.selectedOptions[0];
    const info = {...ChanduProducts.details(opt.dataset.category, opt.dataset.name), ...draft[opt.value]};
    for (const field of ['code','weight','purity','stock']) form.elements[field].value = info[field] || '';
  }
  select.onchange = load; load();
  function persist() { try { localStorage.setItem(storage, JSON.stringify(draft)); } catch { $('#inventory-message').textContent = 'Browser storage unavailable. Download before leaving.'; } }
  form.onsubmit = e => {
    e.preventDefault(); const fields = new FormData(form);
    draft[select.value] = {...draft[select.value], ...Object.fromEntries(fields)};
    persist(); $('#inventory-message').textContent = 'Draft saved on this browser.';
  };
  function download(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const a = document.createElement('a'); a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  $('#export-inventory').onclick = () => download('inventory.js', 'window.CHANDU_INVENTORY = ' + JSON.stringify(draft, null, 2).replace(/</g, '\\u003c') + ';\n', 'text/javascript');
  $('#reset-inventory').onclick = () => {
    if (!confirm('Reset your local inventory draft to the published version?')) return;
    draft = structuredClone(window.CHANDU_INVENTORY || {}); persist(); load(); $('#inventory-message').textContent = 'Local draft reset.';
  };
  function parseCSV(text) {
    text = text.replace(/^\uFEFF/, ''); const rows = []; let row = [], cell = '', quoted = false;
    for (let i=0; i<text.length; i++) {
      const c = text[i];
      if (quoted) { if (c === '"' && text[i+1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
      else if (c === '"' && !cell) quoted = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i+1] === '\n') i++; row.push(cell); rows.push(row); row=[]; cell=''; }
      else cell += c;
    }
    if (quoted) throw Error('Invalid CSV quotes');
    if (cell || row.length) { row.push(cell); rows.push(row); } return rows;
  }
  let headers = [], records = [], columns = {};
  const normalize = s => s.toLowerCase().replace(/[^a-z]/g,'');
  function render() {
    const body = $('#enquiry-rows'); body.replaceChildren(); const filter = $('#status-filter').value;
    records.forEach(record => {
      if (filter && record[columns.follow] !== filter) return;
      const tr = document.createElement('tr');
      for (const key of ['date','name','phone','product','source']) { const td=document.createElement('td'); td.textContent=record[columns[key]] || ''; tr.appendChild(td); }
      for (const [key, options] of [['follow',['New','Follow-up','Closed']],['order',['Not ordered','Pending','Confirmed','Sold','Cancelled']]]) {
        const td=document.createElement('td'), control=document.createElement('select');
        const current = record[columns[key]] || options[0];
        for (const value of new Set([...options,current])) control.add(new Option(value,value));
        control.value=current; record[columns[key]]=current;
        control.setAttribute('aria-label', key + ' status'); control.onchange=()=>{record[columns[key]]=control.value;render();};
        td.appendChild(control); tr.appendChild(td);
      }
      body.appendChild(tr);
    });
  }
  $('#csv-file').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const rows=parseCSV(await file.text()); if (!rows.length) throw Error('Empty file');
      headers=rows.shift(); const find=(...names)=>headers.findIndex(h=>names.includes(normalize(h)));
      columns={date:find('received','timestamp','date'),name:find('name','customername'),phone:find('phone','phonenumber'),product:find('product'),source:find('source'),follow:find('followupstatus','followup'),order:find('orderstatus')};
      if (columns.name < 0 || columns.product < 0) throw Error('CSV needs Name and Product columns');
      for (const [key,label] of [['source','Source'],['follow','Follow-up status'],['order','Order status']]) if(columns[key]<0){columns[key]=headers.length;headers.push(label);}
      records=rows.filter(row=>row.some(Boolean));
      const requirement=find('requirement','message');
      if(requirement>=0) records.forEach(row=>{
        const value=row[requirement] || '';
        for(const [key,tag] of [['source','Source'],['follow','Follow-up'],['order','Order status']]) {
          const match=value.match(new RegExp('(?:^|\\n)'+tag+':\\s*([^\\n]+)','i'));
          if(!row[columns[key]] && match) row[columns[key]]=match[1].trim();
        }
      });
      render(); $('#export-csv').disabled=false;
      $('#csv-message').textContent=records.length+' enquiries imported. Changes stay in this session until downloaded.';
    } catch(error) { $('#csv-message').textContent=error.message; }
  };
  $('#status-filter').onchange=render;
  $('#export-csv').onclick=()=>{
    const escape = value => { let s=String(value ?? ''); if (/^[=+\-@\t\r]/.test(s)) s="'"+s; return '"'+s.replace(/"/g,'""')+'"'; };
    download('chandu-enquiries-updated.csv', [headers,...records].map(row=>row.map(escape).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  };
})();
