(() => {
  const taxonomy = [
    ['Kahve ve sıcak içecekler', ['Türk kahvesi','Filtre kahve','Espresso ve çekirdek kahve','Hazır kahve','Kapsül kahve','Kakao ve sıcak çikolata','Salep','Bitki çayları','Şurup ve aromalar']],
    ['Çay', ['Siyah çay','Poşet çay','Yeşil çay','Beyaz çay','Meyve çayı','Soğuk çay','Dökme çay']],
    ['Soğuk içecekler', ['Su','Maden suyu ve soda','Gazlı içecekler','Meyve suyu','Ayran ve kefir','Enerji içecekleri','Limonata ve hazır içecekler']],
    ['Süt ve kahvaltılık', ['Süt','Peynir','Yoğurt','Tereyağı ve margarin','Yumurta','Zeytin','Bal ve pekmez','Reçel ve marmelat','Kahvaltılık gevrek','Sürülebilir ürünler']],
    ['Atıştırmalık ve şekerleme', ['Bisküvi ve gofret','Çikolata','Şekerleme','Cips ve kraker','Kuruyemiş','Kuru meyve','Protein ve tahıl barı','Sakız']],
    ['Temel gıda', ['Un','Şeker','Tuz','Pirinç ve bulgur','Bakliyat','Makarna','Sıvı yağ','Salça ve konserve','Baharat','Sos ve çeşni','Turşu','Hazır çorba']],
    ['Fırın ve unlu mamuller', ['Ekmek','Lavaş ve tortilla','Simit ve poğaça','Kruvasan','Kek ve pasta','Kurabiye','Dondurulmuş hamur','Galeta ve grissini']],
    ['Tatlı ve dondurma', ['Baklava ve şerbetli tatlı','Katmer','Künefe','Sütlü tatlı','Dondurma','Donuk tatlı','Tatlı malzemeleri']],
    ['Et, tavuk ve şarküteri', ['Kırmızı et','Tavuk ve hindi','Balık ve deniz ürünleri','Sucuk ve salam','Pastırma','Köfte ve işlenmiş et','Donuk et ürünleri']],
    ['Meyve ve sebze', ['Taze sebze','Taze meyve','Yeşillik','Donuk sebze ve meyve','Kurutulmuş sebze','Paketli salata']],
    ['Dondurulmuş ve hazır gıda', ['Dondurulmuş patates','Pizza ve hamur işi','Hazır yemek','Konserve yemek','Donuk aperatif','Mikrodalga ürünleri']],
    ['HORECA ve profesyonel mutfak', ['Toplu tüketim kahve ve çay','Kahve şurupları','Endüstriyel süt ve krema','Büyük boy soslar','Kızartmalık yağ','Toplu tüketim bakliyat','Tek kullanımlık bardak','Paket servis kapları','Peçete ve pipet','Streç ve folyo']],
    ['Temizlik ve hijyen', ['Bulaşık deterjanı','Çamaşır deterjanı','Yüzey temizleyici','Dezenfektan','Sıvı sabun','Kağıt havlu','Tuvalet kağıdı','Çöp poşeti','Mutfak temizlik ürünleri']],
    ['Kişisel bakım', ['Şampuan','Duş jeli','Diş bakım','Deodorant','Islak mendil','Bebek bakım','Kadın bakım']],
    ['Ambalaj ve sarf malzemeleri', ['Karton bardak','Kapak ve pipet','Paket servis kutusu','Kağıt ve plastik poşet','Gıda saklama kabı','Etiket','Eldiven','Servis peçetesi']],
    ['Diğer', ['Sezonluk ürünler','Promosyon ürünleri','Diğer ürünler']]
  ];
  const storageKey = 'endgidasaha-products-v1';
  const $ = selector => document.querySelector(selector);
  const form = $('#product-form');
  const category = $('#product-category');
  const subcategory = $('#product-subcategory');
  const message = $('#product-message');
  const groups = $('#product-groups');
  let products = [];
  let editingId = null;
  let storageAvailable = true;

  const clean = value => String(value || '').trim().replace(/\s+/g, ' ');
  const searchText = value => clean(value).toLocaleLowerCase('tr-TR');
  const makeId = () => (globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(36).slice(2));
  const validProduct = item => item && typeof item === 'object' && ['category','subcategory','name','brand','package'].every(key => typeof item[key] === 'string' && item[key].length <= 120) && !!clean(item.category) && !!clean(item.subcategory) && !!clean(item.name);
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(stored)) products = stored.filter(validProduct).slice(0, 5000).map(item => ({...item, id:String(item.id || makeId())}));
  } catch (_) {
    storageAvailable = false;
    message.textContent = 'Tarayıcı depolamasına erişilemiyor. Eklenen ürünler sayfa kapatılınca kaybolabilir.';
  }
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(products)); storageAvailable = true; return true; }
    catch (_) { storageAvailable = false; message.textContent = 'Kaydedilemedi. Yedeği indirerek ürün listesini koruyabilirsin.'; return false; }
  }
  function options() {
    const allCategories = [...new Set([...taxonomy.map(row => row[0]),...products.map(item => item.category)])];
    $('#product-category-options').replaceChildren(...allCategories.map(value => { const option = document.createElement('option'); option.value = value; return option; }));
    const chosen = searchText(category.value);
    const row = taxonomy.find(entry => searchText(entry[0]) === chosen);
    const subs = [...new Set([...(row ? row[1] : []),...products.filter(item => searchText(item.category) === chosen).map(item => item.subcategory)])];
    $('#product-subcategory-options').replaceChildren(...subs.map(value => { const option = document.createElement('option'); option.value = value; return option; }));
  }
  function displayGroup(label, subs, matches, term) {
    const count = matches.filter(item => item.category === label).length;
    const container = document.createElement('details'); container.className = 'product-group';
    container.open = Boolean(term) || count > 0;
    const summary = document.createElement('summary');
    const title = document.createElement('span'); title.textContent = label;
    const quantity = document.createElement('small'); quantity.textContent = count + ' ürün';
    summary.append(title, quantity); container.append(summary);
    for (const sub of subs) {
      const entries = matches.filter(item => item.category === label && item.subcategory === sub);
      if (term && !entries.length && !searchText(label).includes(term) && !searchText(sub).includes(term)) continue;
      const section = document.createElement('div'); section.className = 'product-subgroup';
      const heading = document.createElement('h4'); heading.textContent = sub;
      section.append(heading);
      if (!entries.length && !term) { const hint = document.createElement('p'); hint.textContent = 'Ürün eklenmedi'; section.append(hint); }
      for (const item of entries) {
        const row = document.createElement('div'); row.className = 'product-item';
        const details = document.createElement('div');
        const name = document.createElement('strong'); name.textContent = item.name;
        const extras = document.createElement('span'); extras.textContent = [item.brand,item.package].filter(Boolean).join(' · ');
        details.append(name); if (extras.textContent) details.append(extras);
        const actions = document.createElement('div'); actions.className = 'product-item-actions';
        const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'Düzenle'; edit.setAttribute('aria-label',item.name + ' düzenle');
        edit.addEventListener('click', () => {
          editingId = item.id;
          for (const key of ['category','subcategory','name','brand','package']) form.elements[key].value = item[key];
          options(); $('#product-form-title').textContent = 'Ürünü düzenle'; $('#product-submit').textContent = 'Değişiklikleri kaydet'; $('#product-cancel').hidden = false;
          message.textContent = ''; form.scrollIntoView({behavior:'smooth',block:'start'}); $('#product-name').focus();
        });
        const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Sil'; remove.setAttribute('aria-label',item.name + ' sil');
        remove.addEventListener('click', async () => {
          if (!confirm('“' + item.name + '” ürününü silmek istiyor musun?')) return;
          try { await window.sahaData.remove('product:' + item.id); }
          catch (error) { message.textContent = error.message; return; }
          products = products.filter(row => row.id !== item.id); save();
          if (editingId === item.id) resetEditor(); message.textContent = 'Ürün silindi.'; render(); window.endgidaWork?.refresh();
        });
        actions.append(edit,remove); row.append(details,actions); section.append(row);
      }
      container.append(section);
    }
    return container;
  }
  function render() {
    options();
    const term = searchText($('#product-search').value);
    const matches = products.filter(item => searchText([item.category,item.subcategory,item.name,item.brand,item.package].join(' ')).includes(term));
    $('#product-count').textContent = products.length + ' kayıtlı ürün';
    $('#product-empty').hidden = products.length > 0;
    const allCategories = [...new Set([...taxonomy.map(row => row[0]),...products.map(item => item.category)])];
    const nodes = [];
    for (const label of allCategories) {
      const defaults = taxonomy.find(row => row[0] === label)?.[1] || [];
      const subs = [...new Set([...defaults,...products.filter(item => item.category === label).map(item => item.subcategory)])];
      if (term && !searchText(label).includes(term) && !subs.some(sub => searchText(sub).includes(term)) && !matches.some(item => item.category === label)) continue;
      nodes.push(displayGroup(label,subs,matches,term));
    }
    groups.replaceChildren(...nodes);
    if (term && !nodes.length) { const empty = document.createElement('p'); empty.className = 'catalog-empty'; empty.textContent = 'Aramaya uygun kategori veya ürün bulunamadı.'; groups.append(empty); }
  }
  function resetEditor() {
    editingId = null; form.reset(); $('#product-form-title').textContent = 'Ürün ekle'; $('#product-submit').textContent = 'Ürünü kaydet'; $('#product-cancel').hidden = true; options();
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const item = Object.fromEntries(['category','subcategory','name','brand','package'].map(key => [key,clean(form.elements[key].value)]));
    if (!validProduct(item)) { message.textContent = 'Ana kategori, alt kategori ve ürün adı gerekli.'; return; }
    const updated = {...item,id:editingId || makeId()};
    try { await window.sahaData.put('product:' + updated.id,'product',updated); }
    catch (error) { message.textContent = error.message; return; }
    products = editingId ? products.map(row => row.id === editingId ? updated : row) : [...products,updated];
    save();
    message.textContent = editingId ? 'Ürün güncellendi.' : 'Ürün listeye eklendi.';
    resetEditor(); render(); window.endgidaWork?.refresh();
  });
  $('#product-cancel').addEventListener('click', () => { resetEditor(); message.textContent = ''; });
  category.addEventListener('input', options);
  $('#product-search').addEventListener('input', render);
  $('#product-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({version:1,products},null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob); const link = document.createElement('a');
    link.href = url; link.download = 'endgidasaha-urunler.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
    message.textContent = 'Ürün yedeği indirildi.';
  });
  $('#product-import-button').addEventListener('click', () => $('#product-import').click());
  $('#product-import').addEventListener('change', async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 2_000_000) throw Error('Dosya çok büyük.');
      const parsed = JSON.parse(await file.text());
      if (parsed.version !== 1 || !Array.isArray(parsed.products) || parsed.products.length > 5000 || !parsed.products.every(validProduct)) throw Error('Bu dosya geçerli bir ürün yedeği değil.');
      const signatures = new Set(products.map(item => [item.category,item.subcategory,item.name,item.brand,item.package].map(searchText).join('|')));
      const addedRows = [];
      for (const item of parsed.products) {
        const signature = [item.category,item.subcategory,item.name,item.brand,item.package].map(searchText).join('|');
        if (!signatures.has(signature)) { addedRows.push({category:clean(item.category),subcategory:clean(item.subcategory),name:clean(item.name),brand:clean(item.brand),package:clean(item.package),id:makeId()}); signatures.add(signature); }
      }
      await window.sahaData.putMany(addedRows.map(item => ({id:'product:' + item.id,kind:'product',data:item})));
      products.push(...addedRows); save();
      message.textContent = addedRows.length + ' ürün yedekten eklendi.'; render(); window.endgidaWork?.refresh();
    } catch (error) { message.textContent = error.message || 'Yedek okunamadı.'; }
    finally { event.target.value = ''; }
  });
  function showView(view) {
    const productView = view === 'products';
    const workView = view === 'work';
    $('#stores-view').hidden = productView || workView; $('#products-view').hidden = !productView; $('#work-view').hidden = !workView;
    $('#stores-tab').setAttribute('aria-pressed',String(!productView && !workView));
    $('#products-tab').setAttribute('aria-pressed',String(productView));
    $('#work-tab').setAttribute('aria-pressed',String(workView));
    $('#itinerary').hidden = productView || workView;
    const hash = workView ? '#saha' : productView ? '#urunler' : '#noktalar';
    if (location.hash !== hash) history.replaceState(null,'',hash);
  }
  $('#stores-tab').addEventListener('click', () => showView('stores'));
  $('#products-tab').addEventListener('click', () => showView('products'));
  $('#work-tab').addEventListener('click', () => showView('work'));
  window.addEventListener('hashchange', () => showView(location.hash === '#saha' ? 'work' : location.hash === '#urunler' ? 'products' : 'stores'));
  window.endgidaViews = {showView};
  window.endgidaProducts = {
    all: () => products.slice(),
    replaceFromServer: rows => { products = rows.filter(validProduct); save(); render(); },
    addFromImport: rows => { products.push(...rows); save(); render(); },
  };
  render();
  if (!storageAvailable) message.textContent = 'Tarayıcı depolamasına erişilemiyor. Eklenen ürünler kaybolabilir.';
  if (location.hash === '#urunler') showView('products');
  if (location.hash === '#saha') showView('work');
})();
