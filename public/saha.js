(() => {
  const $ = selector => document.querySelector(selector);
  const status = $('#sync-status');
  const customerForm = $('#customer-form');
  const orderForm = $('#order-form');
  const customers = new Map();
  const orders = new Map();
  const cloudRecords = new Map();
  const baseCoordinates = Object.fromEntries(Object.entries(coordinates).filter(([id]) => !id.startsWith('custom:')));
  let selectedKey = '';
  let connected = false;
  const uid = () => crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  const today = () => {
    const parts = new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const get = type => parts.find(part => part.type === type).value;
    return [get('year'),get('month'),get('day')].join('-');
  };
  const storeFor = storeKey => stores.find(item => key(item) === storeKey);
  const selectedStore = () => storeFor($('#customer-store').value);
  const productFor = id => window.endgidaProducts.all().find(item => item.id === id);
  function syncLabel(text, failed = false) { status.textContent = text; status.style.background = failed ? '#fff0e9' : '#edf5e9'; }
  async function rawRequest(method, body, suffix = '') {
    const response = await fetch('/api/records' + suffix,{method,headers:body ? {'content-type':'application/json'} : {},body:body ? JSON.stringify(body) : undefined,cache:'no-store'});
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw Error(data.error || 'Sunucuya ulaşılamadı. Bağlantıyı kontrol et.');
    return data;
  }
  async function rawBatch(items) {
    for (let i=0;i<items.length;i+=100) await rawRequest('POST',{records:items.slice(i,i+100)});
  }
  const api = {
    ready:null,
    async put(id,kind,data) {
      await api.ready;
      if (!connected) throw Error('Eşitleme kullanılamıyor. Tekrar bağlanıp dene.');
      const result = await rawRequest('PUT',{id,kind,data});
      cloudRecords.set(id,result.record); syncLabel('Eşitlendi'); return result.record;
    },
    async putMany(items) {
      await api.ready;
      if (!connected) throw Error('Eşitleme kullanılamıyor. Tekrar bağlanıp dene.');
      await rawBatch(items);
      for (const item of items) cloudRecords.set(item.id,item);
      syncLabel('Eşitlendi');
    },
    async remove(id) {
      await api.ready;
      if (!connected) throw Error('Eşitleme kullanılamıyor. Tekrar bağlanıp dene.');
      await rawRequest('DELETE',null,'?id=' + encodeURIComponent(id));
      cloudRecords.delete(id); syncLabel('Eşitlendi');
    },
    async refresh() {
      const response = await rawRequest('GET');
      cloudRecords.clear(); for (const record of response.records) cloudRecords.set(record.id,record);
      connected = true; applyCloud(); syncLabel('Hesapla eşitlendi');
    },
  };
  window.sahaData = api;

  function applyCloud() {
    const byKind = kind => [...cloudRecords.values()].filter(record => record.kind === kind).map(record => record.data);
    window.endgidaStores.replaceFromServer(byKind('store'));
    window.endgidaProducts.replaceFromServer(byKind('product'));
    for (const [storeKey,point] of Object.entries(baseCoordinates)) coordinates[storeKey] = point;
    for (const id of Object.keys(coordinates)) if (!baseCoordinates[id] && !id.startsWith('custom:')) delete coordinates[id];
    for (const record of byKind('coordinate')) if (record && typeof record.storeKey === 'string' && Array.isArray(record.point) && record.point.length === 2) coordinates[record.storeKey] = record.point;
    customers.clear(); for (const item of byKind('customer')) if (item && typeof item.storeKey === 'string') customers.set(item.storeKey,item);
    orders.clear(); for (const item of byKind('order')) if (item && item.id) orders.set(item.id,item);
    window.endgidaStores.refresh(); renderWork();
  }
  async function initialize() {
    try {
      const response = await rawRequest('GET');
      cloudRecords.clear(); for (const record of response.records) cloudRecords.set(record.id,record);
      let migrated=false;
      try { migrated=localStorage.getItem('endgidasaha-cloud-migrated-v1')==='1'; } catch (_) {}
      if (!migrated) {
        const signatures=new Set([...cloudRecords.values()].filter(item=>item.kind==='store'||item.kind==='product').map(item => item.kind==='store'
          ? ['store',item.data.brand,item.data.branch,item.data.address].join('|').toLocaleLowerCase('tr-TR')
          : ['product',item.data.category,item.data.subcategory,item.data.name,item.data.brand,item.data.package].join('|').toLocaleLowerCase('tr-TR')));
        const pending = [
          ...window.endgidaStores.local().map(item => ({id:'store:' + item.id,kind:'store',data:item})),
          ...window.endgidaProducts.all().map(item => ({id:'product:' + item.id,kind:'product',data:item})),
        ].filter(item => {
          const signature=item.kind==='store'
            ? ['store',item.data.brand,item.data.branch,item.data.address].join('|').toLocaleLowerCase('tr-TR')
            : ['product',item.data.category,item.data.subcategory,item.data.name,item.data.brand,item.data.package].join('|').toLocaleLowerCase('tr-TR');
          if(cloudRecords.has(item.id)||signatures.has(signature))return false;
          signatures.add(signature);return true;
        });
        if (pending.length) await rawBatch(pending);
        try { localStorage.setItem('endgidasaha-cloud-migrated-v1','1'); } catch (_) {}
        if (pending.length) {
          const migrated = await rawRequest('GET');
          cloudRecords.clear(); for (const record of migrated.records) cloudRecords.set(record.id,record);
        }
      }
      connected = true; applyCloud(); syncLabel('Hesapla eşitlendi');
    } catch (error) { connected = false; syncLabel(error.message || 'Eşitleme kullanılamıyor',true); }
  }
  window.endgidaWork = {
    open(store) {
      window.endgidaViews.showView('work');
      selectedKey = key(store); renderWork(); fillCustomer();
      customerForm.scrollIntoView({behavior:'smooth',block:'start'});
    },
    async capture(store) {
      if (!navigator.geolocation) { alert('Bu cihaz konum bilgisini desteklemiyor.'); return; }
      syncLabel('Konum alınıyor…');
      navigator.geolocation.getCurrentPosition(async position => {
        const point = [Number(position.coords.latitude.toFixed(6)),Number(position.coords.longitude.toFixed(6))];
        try {
          if (store.customStoreId) {
            const previous = window.endgidaStores.local().find(item => item.id === store.customStoreId);
            if (!previous) throw Error('Nokta bulunamadı.');
            await api.put('store:' + previous.id,'store',{...previous,point});
          } else await api.put('coordinate:' + encodeURIComponent(key(store)),'coordinate',{storeKey:key(store),point});
          await api.refresh();
          syncLabel('Konum kaydedildi · yaklaşık doğruluk ' + Math.round(position.coords.accuracy) + ' m');
        } catch(error) { syncLabel(error.message,true); }
      },() => syncLabel('Konum alınamadı. İzni kontrol et.',true),{enableHighAccuracy:true,timeout:15000,maximumAge:0});
    },
    summaryFor(storeKey) {
      const item = customers.get(storeKey);
      if (!item) return '';
      return [item.status,item.planDate === today() ? 'Bugün' : '',item.nextDate ? 'Takip: ' + item.nextDate : ''].filter(Boolean).join(' · ');
    },
    refresh:renderWork,
  };

  function fillCustomer() {
    const item = customers.get(selectedKey) || {};
    $('#customer-title').textContent = selectedStore() ? display(selectedStore()) + ' · Saha kaydı' : 'Mağaza kaydı';
    for (const field of ['status','contact','planDate','nextDate','notes']) customerForm.elements.namedItem(field).value = item[field] || (field === 'status' ? 'planlandı' : '');
    $('#customer-feedback').textContent = '';
    renderInterest(item.interestIds || []);
    const history=$('#visit-history'); history.replaceChildren();
    for(const visit of (item.visits||[]).slice(0,5)) textRow(history,visit.date,[visit.contact,visit.note].filter(Boolean).join(' · ') || 'Ziyaret edildi');
  }
  function renderInterest(selected = []) {
    const holder = $('#interest-list'); holder.replaceChildren();
    const catalog = window.endgidaProducts.all();
    if (!catalog.length) { const hint = document.createElement('p'); hint.textContent = 'Önce Ürünlerimiz bölümüne sattığınız ürünleri ekleyin.'; holder.append(hint); return; }
    for (const item of catalog) {
      const label = document.createElement('label'); const input = document.createElement('input');
      input.type = 'checkbox'; input.value = item.id; input.checked = selected.includes(item.id);
      label.append(input,document.createTextNode(item.name + (item.package ? ' · ' + item.package : ''))); holder.append(label);
    }
  }
  function textRow(container,label,detail,onClick,buttonLabel='Aç') {
    const row = document.createElement('div'); row.className = 'work-row';
    const text = document.createElement('div'); const strong = document.createElement('strong'); strong.textContent = label;
    const small = document.createElement('small'); small.textContent = detail;
    text.append(strong,small); row.append(text);
    if (onClick) { const button = document.createElement('button'); button.type='button'; button.textContent=buttonLabel; button.addEventListener('click',onClick); row.append(button); }
    container.append(row);
  }
  function renderWork() {
    const select = $('#customer-store');
    const previously = selectedKey || select.value;
    select.replaceChildren();
    const prompt = document.createElement('option'); prompt.value = ''; prompt.textContent = 'Mağaza seç'; select.append(prompt);
    for (const store of stores) { const option = document.createElement('option'); option.value = key(store); option.textContent = display(store); select.append(option); }
    selectedKey = stores.some(store => key(store) === previously) ? previously : '';
    select.value = selectedKey;
    const catalog = window.endgidaProducts.all();
    const orderSelect = $('#order-product'); const chosenProduct = orderSelect.value;
    orderSelect.replaceChildren();
    for (const item of catalog) { const option=document.createElement('option'); option.value=item.id; option.textContent=[item.name,item.brand,item.package].filter(Boolean).join(' · '); orderSelect.append(option); }
    if (catalog.some(item => item.id === chosenProduct)) orderSelect.value = chosenProduct;
    if (selectedKey) renderInterest(customers.get(selectedKey)?.interestIds || []);
    const day = today();
    const planned = [...customers.values()].filter(item => item.planDate === day && storeFor(item.storeKey));
    const done = [...customers.values()].filter(item => item.visits?.some(visit => visit.date === day));
    const weekEnd = new Date(day + 'T12:00:00Z'); weekEnd.setUTCDate(weekEnd.getUTCDate()+7);
    const follow = [...customers.values()].filter(item => item.nextDate && item.nextDate <= weekEnd.toISOString().slice(0,10) && storeFor(item.storeKey)).sort((a,b) => a.nextDate.localeCompare(b.nextDate));
    const openOrders = [...orders.values()].filter(item => item.state !== 'tamamlandı').sort((a,b) => (b.createdAt||'').localeCompare(a.createdAt||''));
    $('#stat-today').textContent = planned.length; $('#stat-done').textContent = done.length;
    $('#stat-followup').textContent = follow.length; $('#stat-orders').textContent = openOrders.length;
    const todayList=$('#today-list'),followList=$('#followup-list'),orderList=$('#order-list');
    todayList.replaceChildren(); followList.replaceChildren(); orderList.replaceChildren();
    if (!planned.length) textRow(todayList,'Bugün için nokta yok','Mağaza kartındaki “Günlük plan tarihi” alanından ekle.');
    for (const item of planned) textRow(todayList,display(storeFor(item.storeKey)),item.visits?.some(visit => visit.date === day) ? 'Bugün görüşüldü' : item.status || 'Planlandı',() => window.endgidaWork.open(storeFor(item.storeKey)));
    if (!follow.length) textRow(followList,'Takip kaydı yok','Sonraki görüşme tarihi verdiğinde burada görünür.');
    for (const item of follow) textRow(followList,display(storeFor(item.storeKey)),item.nextDate + ' · ' + (item.contact || item.status || ''),() => window.endgidaWork.open(storeFor(item.storeKey)));
    if (!openOrders.length) textRow(orderList,'Açık teklif veya sipariş yok','Seçilen mağazanın altındaki formdan ekle.');
    for (const item of openOrders.slice(0,30)) {
      const store = storeFor(item.storeKey);
      textRow(orderList,(store ? display(store) : 'Silinen nokta') + ' · ' + item.productName,item.type + ' · ' + item.quantity + ' ' + item.unit + (item.price ? ' · ' + item.price + ' ₺/birim' : '') + (item.dueDate ? ' · ' + item.dueDate : ''),async () => {
        try { const updated={...item,state:'tamamlandı'}; await api.put('order:' + item.id,'order',updated); orders.set(item.id,updated); renderWork(); }
        catch(error) { $('#order-feedback').textContent=error.message; }
      },'Tamamlandı');
    }
    $('#coordinate-coverage').textContent = Object.keys(coordinates).length + ' / ' + stores.length + ' noktanın koordinatı var. Koordinatı olmayanlar yakınlık sırasına giremez.';
    render();
  }
  $('#customer-store').addEventListener('change', event => { selectedKey = event.target.value; fillCustomer(); });
  function customerInput(includeVisit = false) {
    const existing = customers.get(selectedKey) || {};
    const field = name => customerForm.elements.namedItem(name).value.trim();
    const item = {storeKey:selectedKey,status:field('status'),contact:field('contact'),planDate:field('planDate'),nextDate:field('nextDate'),notes:field('notes'),interestIds:[...$('#interest-list').querySelectorAll('input:checked')].map(input => input.value),visits:existing.visits || []};
    if (includeVisit) { item.status='görüşüldü'; if (!item.planDate) item.planDate=today(); item.visits=[{date:today(),at:new Date().toISOString(),note:item.notes,contact:item.contact},...item.visits].slice(0,100); }
    return item;
  }
  async function saveCustomer(includeVisit = false) {
    if (!selectedStore()) { $('#customer-feedback').textContent='Önce mağaza seç.'; return; }
    const item=customerInput(includeVisit);
    try { await api.put('customer:' + encodeURIComponent(selectedKey),'customer',item); customers.set(selectedKey,item); if (includeVisit) fillCustomer(); renderWork(); $('#customer-feedback').textContent=includeVisit ? 'Ziyaret kaydedildi.' : 'Mağaza kaydı kaydedildi.'; }
    catch(error) { $('#customer-feedback').textContent=error.message; }
  }
  customerForm.addEventListener('submit',event => { event.preventDefault(); saveCustomer(); });
  $('#add-visit').addEventListener('click',() => saveCustomer(true));
  orderForm.addEventListener('submit',async event => {
    event.preventDefault();
    if (!selectedStore()) { $('#order-feedback').textContent='Önce mağaza seç.'; return; }
    const field=name => orderForm.elements.namedItem(name).value.trim();
    const product=productFor(field('productId'));
    if (!product) { $('#order-feedback').textContent='Önce ürün ekle veya seç.'; return; }
    const item={id:uid(),storeKey:selectedKey,productId:product.id,productName:product.name,quantity:Number(field('quantity')),unit:field('unit'),price:field('price') ? Number(field('price')) : null,type:field('type'),dueDate:field('dueDate'),state:'açık',createdAt:new Date().toISOString()};
    if (!(item.quantity>0)) { $('#order-feedback').textContent='Miktar sıfırdan büyük olmalı.'; return; }
    try { await api.put('order:' + item.id,'order',item); orders.set(item.id,item); orderForm.reset(); $('#order-feedback').textContent='Teklif / sipariş kaydedildi.'; renderWork(); }
    catch(error) { $('#order-feedback').textContent=error.message; }
  });
  $('#today-route').addEventListener('click',() => {
    const planned=[...customers.values()].filter(item => item.planDate===today() && !item.visits?.some(visit => visit.date===today())).map(item => storeFor(item.storeKey)).filter(Boolean);
    if (!planned.length) { syncLabel('Bugün rotaya eklenecek bekleyen nokta yok.'); return; }
    if (origin?.point) {
      const remaining=planned.slice(),ordered=[]; let position=origin.point;
      while(remaining.length) {
        remaining.sort((a,b) => (coordinates[key(a)] ? distance(position,coordinates[key(a)]) : Infinity) - (coordinates[key(b)] ? distance(position,coordinates[key(b)]) : Infinity));
        const next=remaining.shift(); ordered.push(next); position=coordinates[key(next)] || position;
      }
      planned.splice(0,planned.length,...ordered);
    }
    stops.splice(0,stops.length,...planned.filter(item => !origin?.store || key(item)!==key(origin.store)).slice(0,4));
    updateItinerary(); window.endgidaViews.showView('stores');
    syncLabel(stops.length + ' nokta eklendi. Sıra koordinat varsa kuş uçuşu yakınlığa göre; trafik süresi değildir.');
  });
  const templates = {
    stores:'magaza,sube,kategori,adres,telefon,enlem,boylam',
    products:'ana_kategori,alt_kategori,urun,marka,ambalaj',
    coordinates:'magaza,sube,enlem,boylam',
  };
  $('#download-template').addEventListener('click',() => {
    const type=$('#import-type').value;
    const blob=new Blob(['\ufeff' + templates[type] + '\r\n'],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob); const link=document.createElement('a');
    link.href=url; link.download='endgidasaha-' + type + '-sablon.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
  });
  function parseCsv(text) {
    const source=text.replace(/^\ufeff/,'');
    const first=source.split(/\r?\n/,1)[0];
    const delimiter=(first.match(/;/g)||[]).length > (first.match(/,/g)||[]).length ? ';' : ',';
    const rows=[]; let row=[],field='',quoted=false;
    for(let i=0;i<source.length;i++) {
      const char=source[i];
      if(char==='"') { if(quoted && source[i+1]==='"') { field+='"';i++; } else quoted=!quoted; }
      else if(char===delimiter && !quoted) { row.push(field);field=''; }
      else if((char==='\n'||char==='\r') && !quoted) { if(char==='\r'&&source[i+1]==='\n')i++; row.push(field); if(row.some(cell=>cell.trim()))rows.push(row); row=[];field=''; }
      else field+=char;
    }
    row.push(field); if(row.some(cell=>cell.trim()))rows.push(row);
    return rows;
  }
  async function readRows(file) {
    if(file.size>5_000_000) throw Error('Dosya 5 MB sınırını aşıyor.');
    if(file.name.toLowerCase().endsWith('.xlsx')) {
      if(!window.ExcelJS) await new Promise((resolve,reject) => {
        const script=document.createElement('script'); script.src='./exceljs.min.js'; script.onload=resolve; script.onerror=()=>reject(Error('Excel okuyucu yüklenemedi. CSV olarak dene.')); document.head.append(script);
      });
      const book=new ExcelJS.Workbook(); await book.xlsx.load(await file.arrayBuffer());
      const sheet=book.worksheets[0]; if(!sheet)throw Error('Excel sayfası boş.');
      const rows=[]; sheet.eachRow(row => { rows.push(Array.from({length:row.cellCount},(_,i) => row.getCell(i+1).text || '')); });
      return rows;
    }
    if(!file.name.toLowerCase().endsWith('.csv')) throw Error('CSV veya XLSX dosyası seç.');
    return parseCsv(await file.text());
  }
  function rowObjects(rows,expected) {
    if(!rows.length)throw Error('Dosyada satır bulunamadı.');
    const headers=rows[0].map(cell=>String(cell).trim().toLocaleLowerCase('tr-TR'));
    if(!expected.split(',').every(header=>headers.includes(header))) throw Error('Başlıklar şablonla eşleşmiyor. Önce örnek CSV indir.');
    return rows.slice(1).filter(row=>row.some(cell=>String(cell).trim())).map(row=>Object.fromEntries(headers.map((header,i)=>[header,String(row[i]??'').trim()])));
  }
  $('#bulk-file').addEventListener('change',async event => {
    const file=event.target.files[0]; if(!file)return;
    const feedback=$('#import-feedback'); feedback.textContent='Dosya okunuyor…';
    try {
      const type=$('#import-type').value;
      const rows=rowObjects(await readRows(file),templates[type]);
      if(rows.length>2000)throw Error('Bir seferde en fazla 2000 satır yükle.');
      const items=new Map(); let skipped=0;
      const parsePoint=row => {
        if(!row.enlem&&!row.boylam)return null;
        const point=[Number(row.enlem.replace(',','.')),Number(row.boylam.replace(',','.'))];
        return row.enlem&&row.boylam&&point.every(Number.isFinite)&&Math.abs(point[0])<=90&&Math.abs(point[1])<=180 ? point : false;
      };
      const signature=value=>String(value||'').trim().toLocaleLowerCase('tr-TR');
      if(type==='stores') {
        const existing=new Set(stores.map(store=>[store[0],store[1],store[2]].map(signature).join('|')));
        const allowed=new Set(['Yerel marketler','Zincir marketler','Kafeler','Pastane ve tatlı','HORECA · restoran','HORECA · otel','Fabrikalar','Toptan ve dağıtım']);
        for(const row of rows) {
          const point=parsePoint(row),brand=row.magaza,branch=row.sube,address=row.adres;
          const sig=[brand,branch,address].map(signature).join('|');
          if(!brand||brand.length>100||branch.length>80||address.length>240||row.telefon.length>30||(!address&&!point)||point===false||!allowed.has(row.kategori)||existing.has(sig)) {skipped++;continue;}
          const item={id:uid(),brand,branch,address,category:row.kategori,phone:row.telefon,point};
          items.set('store:'+item.id,{id:'store:'+item.id,kind:'store',data:item}); existing.add(sig);
        }
      } else if(type==='products') {
        const existing=new Set(window.endgidaProducts.all().map(item=>[item.category,item.subcategory,item.name,item.brand,item.package].map(signature).join('|')));
        for(const row of rows) {
          const sig=[row.ana_kategori,row.alt_kategori,row.urun,row.marka,row.ambalaj].map(signature).join('|');
          if(!row.ana_kategori||!row.alt_kategori||!row.urun||[row.ana_kategori,row.alt_kategori,row.urun,row.marka,row.ambalaj].some(value=>value.length>120)||existing.has(sig)) {skipped++;continue;}
          const item={id:uid(),category:row.ana_kategori,subcategory:row.alt_kategori,name:row.urun,brand:row.marka,package:row.ambalaj};
          items.set('product:'+item.id,{id:'product:'+item.id,kind:'product',data:item}); existing.add(sig);
        }
      } else {
        for(const row of rows) {
          const point=parsePoint(row);
          const matches=stores.filter(store=>signature(store[0])===signature(row.magaza)&&signature(store[1])===signature(row.sube));
          if(matches.length!==1||!point||point===false) {skipped++;continue;}
          const store=matches[0];
          if(store.customStoreId) {
            const current=window.endgidaStores.local().find(item=>item.id===store.customStoreId);
            if(!current) {skipped++;continue;}
            items.set('store:'+current.id,{id:'store:'+current.id,kind:'store',data:{...current,point}});
          } else items.set('coordinate:'+encodeURIComponent(key(store)),{id:'coordinate:'+encodeURIComponent(key(store)),kind:'coordinate',data:{storeKey:key(store),point}});
        }
      }
      if(items.size) { await api.putMany([...items.values()]); await api.refresh(); }
      feedback.textContent=items.size + ' kayıt eklendi veya güncellendi' + (skipped ? ', ' + skipped + ' satır atlandı.' : '.');
    } catch(error) { feedback.textContent=error.message || 'Dosya içe aktarılamadı.'; }
    finally { event.target.value=''; }
  });
  api.ready = initialize();
  setInterval(() => { if (document.visibilityState==='visible' && connected) api.refresh().catch(() => syncLabel('Eşitleme kesildi; yeniden deneniyor.',true)); },30000);
})();
