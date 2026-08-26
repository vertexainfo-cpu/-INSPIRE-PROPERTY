const listings = [
  {
    id:'INS-101', title:'Başakşehir’de zarif 3+1 aile dairesi', price:8940000, formattedPrice:'8.940.000 TL', type:'satilik', typeLabel:'Satılık', category:'daire', categoryLabel:'Daire', region:'basaksehir', regionLabel:'Başakşehir', tag:'Aile Yaşamı', rooms:'3+1', sqm:'165 m²', floor:'7. Kat', location:'Başakşehir / İstanbul', stage:'Şehir İçi Portföy',
    description:'Aile yaşamını destekleyen planı, ferah iç hacmi ve dengeli konumu ile modern şehir yaşamına uyum sağlayan seçili portföy.',
    images:[
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Kapalı otopark','Site düzeni','Geniş salon','Aile kullanım planı']
  },
  {
    id:'INS-102', title:'Çekmeköy’de doğa içinde villa', price:21800000, formattedPrice:'21.800.000 TL', type:'satilik', typeLabel:'Satılık', category:'villa', categoryLabel:'Villa', region:'cekmekoy', regionLabel:'Çekmeköy', tag:'Premium Yaşam', rooms:'5+1', sqm:'320 m²', floor:'Müstakil', location:'Çekmeköy / İstanbul', stage:'Üst Segment Portföy',
    description:'Mahremiyet, peyzaj ve geniş yaşam alanını aynı çizgide buluşturan premium villa seçeneği.',
    images:[
      'https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/6585758/pexels-photo-6585758.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/8134828/pexels-photo-8134828.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Bahçe','Açık otopark','Şömineli yaşam alanı','Sessiz konum']
  },
  {
    id:'INS-103', title:'Esenyurt’ta yatırım odaklı 2+1', price:4680000, formattedPrice:'4.680.000 TL', type:'satilik', typeLabel:'Satılık', category:'daire', categoryLabel:'Daire', region:'esenyurt', regionLabel:'Esenyurt', tag:'Yatırım', rooms:'2+1', sqm:'102 m²', floor:'4. Kat', location:'Esenyurt / İstanbul', stage:'Yatırım Portföyü',
    description:'Kira potansiyeli ve ulaşılabilir fiyat dengesi ile dikkat çeken, yüksek talep gören yatırım dairesi.',
    images:[
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Hızlı kiralama potansiyeli','Kompakt plan','Yeni yaşam alanı','Merkezi erişim']
  },
  {
    id:'INS-104', title:'Alanya’da denize yakın yazlık daire', price:7240000, formattedPrice:'7.240.000 TL', type:'satilik', typeLabel:'Satılık', category:'daire', categoryLabel:'Daire', region:'alanya', regionLabel:'Alanya', tag:'Yazlık', rooms:'2+1', sqm:'118 m²', floor:'3. Kat', location:'Alanya / Antalya', stage:'Kıyı Portföyü',
    description:'Yazlık kullanım ve mevsimlik yatırım için uygun, aydınlık ve ferah yaşam alanı.',
    images:[
      'https://images.pexels.com/photos/7578918/pexels-photo-7578918.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7533764/pexels-photo-7533764.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7031590/pexels-photo-7031590.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Denize yakın','Site havuzu','Balkonlu','Gün ışığı alan plan']
  },
  {
    id:'INS-105', title:'Sapanca’da kiralık butik villa', price:68000, formattedPrice:'68.000 TL', type:'kiralik', typeLabel:'Kiralık', category:'villa', categoryLabel:'Villa', region:'sapanca', regionLabel:'Sapanca', tag:'Hafta Sonu Yaşamı', rooms:'4+1', sqm:'240 m²', floor:'Müstakil', location:'Sapanca / Sakarya', stage:'Doğa Portföyü',
    description:'Doğayla temas eden sakin yaşam beklentisi için, kısa ve orta dönem kullanıma da uygun seçkin villa.',
    images:[
      'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Doğa görünümü','Bahçe','Sessiz çevre','Hafta sonu kullanımı']
  },
  {
    id:'INS-106', title:'Başiskele’de ticari mağaza', price:12950000, formattedPrice:'12.950.000 TL', type:'satilik', typeLabel:'Satılık', category:'ticari', categoryLabel:'Ticari', region:'basiskele', regionLabel:'Başiskele', tag:'Ticari', rooms:'Açık Plan', sqm:'190 m²', floor:'Cadde Katı', location:'Başiskele / Kocaeli', stage:'Ticari Portföy',
    description:'Görünürlüğü yüksek cadde lokasyonunda, mağaza veya ofis kullanımına uygun güçlü ticari birim.',
    images:[
      'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/260931/pexels-photo-260931.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    highlights:['Cadde cephesi','Yüksek görünürlük','Kurumsal kullanım','Ticari yoğunluk']
  }
];

const teamMembers = [
  {
    name:'Eda Akgün', role:'Ofis Sahibi (Broker)', phone:'0 (534) 605 88 70', portfolio:'12 ilan', focus:'Konut Satış Yönetimi', image:'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Kurumsal sunum, seçici portföy yönetimi ve ilk temas süreçlerinde yönlendirici rol üstlenir.'
  },
  {
    name:'Özge Ceylan', role:'Gayrimenkul Danışmanı', phone:'0 (553) 517 68 88', portfolio:'4 ilan', focus:'Yatırım Danışmanlığı', image:'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Yatırım odaklı müşteriler için bölgesel fırsatları sade ve net bir sunumla aktarır.'
  },
  {
    name:'Behzad Hafezi', role:'Gayrimenkul Danışmanı', phone:'0 (534) 706 39 84', portfolio:'3 ilan', focus:'Premium Konut', image:'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Güven veren iletişim yaklaşımı ve üst segment portföy deneyimiyle öne çıkar.'
  },
  {
    name:'Ümit Göktaş', role:'Gayrimenkul Danışmanı', phone:'0 (532) 207 90 55', portfolio:'2 ilan', focus:'Kiralama Çözümleri', image:'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Kiralama süreçlerinde hız, düzen ve doğru müşteri eşleşmesi üzerinde çalışır.'
  },
  {
    name:'Tufan Turan', role:'Gayrimenkul Danışmanı', phone:'0 (539) 261 33 31', portfolio:'-', focus:'Saha Portföy Yönetimi', image:'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1200', note:'Saha ilişkileri ve portföy takibini destekleyen dinamik danışman profili.'
  }
];

const regions = {
  istanbul: {
    label:'İSTANBUL',
    title:'Başakşehir, Çekmeköy, Esenyurt, Bağcılar ve Küçükçekmece’de dengeli portföy akışı.',
    text:'Şehir içi yaşam, yatırım ve hızlı satış ihtiyacını aynı potada buluşturan çok segmentli pazar yapısı.',
    image:'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags:['Başakşehir','Çekmeköy','Esenyurt','Bağcılar','Küçükçekmece']
  },
  sapanca: {
    label:'SAPANCA',
    title:'Doğa odaklı ikinci yaşam ve hafta sonu kullanımına uygun portföyler.',
    text:'Huzur, mahremiyet ve kısa/orta dönem yaşam beklentisini birleştiren premium villa ve yaşam alanları.',
    image:'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags:['Sapanca']
  },
  alanya: {
    label:'ALANYA',
    title:'Kıyı yaşamı ve yazlık yatırım için seçici bir sahil portföyü.',
    text:'Denize yakın yaşam, sezonluk hareket ve tatil odaklı satın alma davranışına cevap veren yapı.',
    image:'https://images.pexels.com/photos/7578918/pexels-photo-7578918.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags:['Alanya']
  },
  kocaeli: {
    label:'KOCAELİ',
    title:'Başiskele’de yaşam ve ticari kullanımın birlikte aktığı modern hat.',
    text:'Aile yaşamı, yatırım ve cadde üzeri ticari talepler için dengeli bir bölgesel çeşitlilik sunar.',
    image:'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags:['Başiskele']
  },
  susurluk: {
    label:'BALIKESİR',
    title:'Susurluk’ta sakin yaşam ve uzun vadeli değerlendirme fırsatları.',
    text:'Daha sakin bölgelerde arsa ve konut odaklı değerlendirme yapmak isteyen müşterilere hitap eder.',
    image:'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags:['Susurluk']
  }
};

const state = {
  favorites: new Set(JSON.parse(localStorage.getItem('inspire-favorites') || '[]')),
  detailId: null,
  detailImageIndex: 0,
  step: 1,
};

const listingGrid = document.getElementById('listingGrid');
const modalListingGrid = document.getElementById('modalListingGrid');
const resultCount = document.getElementById('resultCount');
const listingDetail = document.getElementById('listingDetail');
const teamGrid = document.getElementById('teamGrid');

function saveFavorites(){localStorage.setItem('inspire-favorites', JSON.stringify([...state.favorites]));}

function listingCard(item){
  const active = state.favorites.has(item.id) ? 'active' : '';
  return `
  <article class="listing-card reveal visible">
    <div class="card-gallery">
      <img class="main-image" src="${item.images[0]}" alt="${item.title}" />
      <div class="card-badges">
        <span class="badge">${item.typeLabel}</span>
        <button type="button" class="fav-btn ${active}" data-favorite="${item.id}" aria-label="Favori">♥</button>
      </div>
      <div class="thumb-row">${item.images.slice(0,3).map(img => `<img src="${img}" alt="${item.title}" />`).join('')}</div>
    </div>
    <div class="card-body">
      <div class="card-head">
        <div>
          <h3>${item.title}</h3>
          <div class="card-sub">${item.location} · ${item.stage}</div>
        </div>
        <div class="card-price">${item.formattedPrice}</div>
      </div>
      <div class="card-meta">
        <article><small>Kategori</small><strong>${item.categoryLabel}</strong></article>
        <article><small>Alan</small><strong>${item.sqm}</strong></article>
        <article><small>Plan</small><strong>${item.rooms}</strong></article>
      </div>
      <div class="card-tags"><span>${item.tag}</span><span>${item.regionLabel}</span></div>
      <div class="card-actions">
        <button type="button" class="soft-btn" data-detail="${item.id}">Detay</button>
        <button type="button" class="solid-btn" data-open="valuation">Talep Bırak</button>
      </div>
    </div>
  </article>`;
}

function renderListings(data){listingGrid.innerHTML = data.map(listingCard).join('');}
function renderModalListings(data){
  resultCount.textContent = `${data.length} sonuç`;
  modalListingGrid.innerHTML = data.length ? data.map(listingCard).join('') : `<div class="listing-card" style="grid-column:1/-1;padding:24px"><h3>Sonuç bulunamadı</h3><p class="detail-description">Filtreleri değiştirerek yeniden deneyebilirsiniz.</p></div>`;
}

function applyFilters(filters={}){
  return listings.filter(item => {
    if(filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
    if(filters.category && filters.category !== 'all' && item.category !== filters.category) return false;
    if(filters.region && filters.region !== 'all' && item.region !== filters.region) return false;
    if(filters.price && Number(filters.price) < item.price) return false;
    return true;
  });
}

function renderTeam(){
  teamGrid.innerHTML = teamMembers.map(item => `
    <article class="team-card reveal visible">
      <div class="team-photo"><img src="${item.image}" alt="${item.name}" /></div>
      <div class="team-body">
        <small>${item.role}</small>
        <h3>${item.name}</h3>
        <p>${item.note}</p>
        <div class="team-meta">
          <article><span>Telefon</span><strong>${item.phone}</strong></article>
          <article><span>Portföy</span><strong>${item.portfolio}</strong></article>
          <article><span>Uzmanlık</span><strong>${item.focus}</strong></article>
          <article><span>Merkez</span><strong>Inspire Property</strong></article>
        </div>
        <div class="team-actions">
          <a class="soft-btn" href="#iletisim">Mesaj Gönder</a>
          <button type="button" class="solid-btn" data-open="valuation">Talep Al</button>
        </div>
      </div>
    </article>
  `).join('');
}

function showDetail(id, imageIndex = 0){
  const item = listings.find(x => x.id === id);
  if(!item) return;
  state.detailId = id; state.detailImageIndex = imageIndex;
  const current = item.images[imageIndex] || item.images[0];
  const active = state.favorites.has(item.id) ? 'active' : '';
  listingDetail.innerHTML = `
    <article class="detail-layout">
      <div class="detail-gallery">
        <img class="detail-main-image" src="${current}" alt="${item.title}" />
        <div class="detail-thumbs">
          ${item.images.map((img, index) => `<button type="button" class="${index === imageIndex ? 'active':''}" data-detail-thumb="${id}" data-image-index="${index}"><img src="${img}" alt="${item.title} ${index+1}" /></button>`).join('')}
        </div>
      </div>
      <div class="detail-side">
        <div>
          <span class="badge">${item.typeLabel}</span>
          <h2>${item.title}</h2>
          <div class="detail-price">${item.formattedPrice}</div>
          <div class="detail-sub">${item.location} · ${item.stage}</div>
        </div>
        <div class="detail-meta">
          <article><span>İlan No</span><strong>${item.id}</strong></article>
          <article><span>Kategori</span><strong>${item.categoryLabel}</strong></article>
          <article><span>Brüt Alan</span><strong>${item.sqm}</strong></article>
          <article><span>Plan / Kat</span><strong>${item.rooms} · ${item.floor}</strong></article>
        </div>
        <p class="detail-description">${item.description}</p>
        <div class="detail-highlights">
          ${item.highlights.map(text => `<article><span>Öne Çıkan</span><strong>${text}</strong></article>`).join('')}
          <article><span>Bölge</span><strong>${item.regionLabel}</strong></article>
          <article><span>Portföy Tipi</span><strong>${item.tag}</strong></article>
        </div>
        <div class="detail-actions">
          <button type="button" class="soft-btn ${active}" data-favorite="${item.id}">Favoriye Ekle</button>
          <button type="button" class="solid-btn" data-open="valuation">Talep Oluştur</button>
        </div>
      </div>
    </article>
  `;
  openModal('listingModal');
}

function openModal(id){
  const modal = document.getElementById(id);
  if(!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModals(){
  document.querySelectorAll('.modal.open').forEach(m => {m.classList.remove('open'); m.setAttribute('aria-hidden','true');});
  document.body.style.overflow = '';
}

const heroSlides = [...document.querySelectorAll('.hero-slide')];
const heroDots = document.getElementById('heroDots');
let activeHero = 0;
let heroTimer;

function goHero(index, manual=false){
  activeHero = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle('active', i === activeHero));
  [...heroDots.children].forEach((dot, i) => dot.classList.toggle('active', i === activeHero));
  if(manual){clearInterval(heroTimer); heroTimer = setInterval(()=>goHero(activeHero+1), 5200);}
}

function setupHero(){
  heroSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    if(i===0) dot.classList.add('active');
    dot.addEventListener('click', ()=>goHero(i, true));
    heroDots.appendChild(dot);
  });
  document.getElementById('heroPrev').addEventListener('click', ()=>goHero(activeHero-1, true));
  document.getElementById('heroNext').addEventListener('click', ()=>goHero(activeHero+1, true));
  heroTimer = setInterval(()=>goHero(activeHero+1), 5200);
}

function setupRegionTabs(){
  function renderRegion(key){
    const region = regions[key];
    if(!region) return;
    document.getElementById('regionImage').src = region.image;
    document.getElementById('regionLabel').textContent = region.label;
    document.getElementById('regionTitle').textContent = region.title;
    document.getElementById('regionText').textContent = region.text;
    document.getElementById('regionTags').innerHTML = region.tags.map(t=>`<span>${t}</span>`).join('');
    document.querySelectorAll('.region-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.region === key));
  }
  document.querySelectorAll('.region-tab').forEach(btn => btn.addEventListener('click', ()=>renderRegion(btn.dataset.region)));
  renderRegion('istanbul');
}

function setupFilters(){
  const getFilters = () => ({
    type: document.getElementById('filterType').value,
    category: document.getElementById('filterCategory').value,
    region: document.getElementById('filterRegion').value,
    price: document.getElementById('filterPrice').value,
  });
  ['filterType','filterCategory','filterRegion','filterPrice'].forEach(id => document.getElementById(id).addEventListener('change', ()=>renderModalListings(applyFilters(getFilters()))));
  document.getElementById('clearFilters').addEventListener('click', ()=>{
    document.getElementById('filterType').value='all';
    document.getElementById('filterCategory').value='all';
    document.getElementById('filterRegion').value='all';
    document.getElementById('filterPrice').value='999999999';
    renderModalListings(listings);
  });
  document.getElementById('quickSearchBtn').addEventListener('click', ()=>{
    const filters = {
      type: document.getElementById('quickType').value,
      category: document.getElementById('quickCategory').value,
      region: document.getElementById('quickRegion').value,
      price: '999999999',
    };
    document.getElementById('filterType').value = filters.type;
    document.getElementById('filterCategory').value = filters.category;
    document.getElementById('filterRegion').value = filters.region;
    document.getElementById('filterPrice').value = filters.price;
    renderModalListings(applyFilters(filters));
    openModal('searchModal');
  });
}

function setupForms(){
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const message = `Merhaba Inspire Property,%0A%0AAd Soyad: ${data.name}%0ATelefon: ${data.phone}%0AKonu: ${data.topic}%0A%0ABenimle iletişime geçebilir misiniz?`;
    window.open(`https://wa.me/?text=${message}`,'_blank');
  });

  const form = document.getElementById('valuationForm');
  const steps = [...form.querySelectorAll('.form-step')];
  const dots = [...document.querySelectorAll('.step-dots span')];
  const setStep = (num) => {
    state.step = num;
    steps.forEach((el,i)=>el.classList.toggle('active', i===num-1));
    dots.forEach((dot,i)=>dot.classList.toggle('active', i<=num-1));
  };
  form.querySelectorAll('.next-step').forEach(btn => btn.addEventListener('click', ()=>{
    const current = steps[state.step-1];
    const required = [...current.querySelectorAll('[required]')];
    if(!required.every(field => field.reportValidity())) return;
    setStep(Math.min(3, state.step+1));
  }));
  form.querySelectorAll('.prev-step').forEach(btn => btn.addEventListener('click', ()=>setStep(Math.max(1, state.step-1))));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const message = [
      'Merhaba Inspire Property,',
      '',
      'Ücretsiz ön değerleme talebi bırakmak istiyorum.',
      `Gayrimenkul Tipi: ${data.property}`,
      `İşlem Türü: ${data.goal}`,
      `Bölge: ${data.district}`,
      `Brüt m²: ${data.sqm}`,
      `Oda Sayısı: ${data.rooms}`,
      `Beklenen Fiyat: ${data.expectation || '-'}`,
      `Ad Soyad: ${data.name}`,
      `Telefon: ${data.phone}`,
      `Not: ${data.note || '-'}`,
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,'_blank');
    form.reset(); setStep(1); closeModals();
  });
}

function setupMenu(){
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', ()=>{
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  mobileMenu.querySelectorAll('a,button').forEach(node => node.addEventListener('click', ()=>{
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }));
}

function setupReveal(){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
  }, {threshold:.16});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function setupProgress(){
  const bar = document.getElementById('pageProgress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${ratio}%`;
  };
  onScroll(); document.addEventListener('scroll', onScroll, {passive:true});
}

function attachEvents(){
  document.addEventListener('click', e => {
    const target = e.target.closest('[data-open],[data-close],[data-detail],[data-favorite],[data-detail-thumb]');
    if(!target) return;
    if(target.dataset.open){
      if(target.dataset.open === 'search'){renderModalListings(listings); openModal('searchModal');}
      if(target.dataset.open === 'valuation'){openModal('valuationModal');}
    }
    if(target.dataset.close !== undefined) closeModals();
    if(target.dataset.detail) showDetail(target.dataset.detail);
    if(target.dataset.favorite){
      const id = target.dataset.favorite;
      if(state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      saveFavorites();
      renderListings(listings);
      if(document.getElementById('searchModal').classList.contains('open')) renderModalListings(applyFilters({
        type: document.getElementById('filterType').value,
        category: document.getElementById('filterCategory').value,
        region: document.getElementById('filterRegion').value,
        price: document.getElementById('filterPrice').value,
      }));
      if(document.getElementById('listingModal').classList.contains('open')) showDetail(id, state.detailImageIndex);
      renderTeam();
    }
    if(target.dataset.detailThumb) showDetail(target.dataset.detailThumb, Number(target.dataset.imageIndex || 0));
  });
  document.querySelectorAll('.modal-backdrop').forEach(node => node.addEventListener('click', closeModals));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModals(); });
}

renderListings(listings);
renderModalListings(listings);
renderTeam();
setupHero();
setupRegionTabs();
setupFilters();
setupForms();
setupMenu();
setupReveal();
setupProgress();
attachEvents();
