// ---------- data ----------
// Free-to-use photos: Unsplash License + Pexels License. To add more, add one line to a list below.
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop`;
const P = id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;

// Unsplash: [photo id, title, category, photographer, page id]
const unsplashList = [
  ['1766685322256-3ee56fad7f42', 'Blue Sky Peaks',       'Nature',   'Sawyer Bergeron',  'bwmClfRTn_s'],
  ['1767601002039-858e35ec7224', 'Foggy Pine Peak',      'Nature',   'Jacob Padilla',    'WSpHsIaCrhk'],
  ['1763904446267-a2aef1ae7308', 'Forest Valley',        'Nature',   'Nico Knaack',      'kdGkESqUhkw'],
  ['1764193875922-9c7df90a44cc', 'Night Skyscrapers',    'City',     'Luise and Nic',    'EXDM5STTlxU'],
  ['1767908853602-26e1787c7db4', 'New York Nights',      'City',     'Ryan Fleischer',   '1lRJIS8Qxdo'],
  ['1597388708659-93999d38d96a', 'San Francisco Lights', 'City',     'Hari Nandakumar',  'MARQqyuH02s'],
  ['1749060684970-49b860214a74', 'Swirl Waves',          'Abstract', 'Logan Voss',       'PySmHPap5h0'],
  ['1684446116392-051d581d1a77', 'Purple Waves',         'Abstract', 'Pawel Czerwinski', 'TNIy2MF3JBQ'],
  ['1750652064505-35d572f7b40b', 'Orange Waves',         'Abstract', 'Sufyan',           'Gz9JXsVlhas']
];

// Pexels: [photo id, title, category]
const pexelsList = [
  [34543002, 'Controller Lineup', 'Gaming'], [10661333, 'Red & Black Pads', 'Gaming'], [7862350, 'Orange Duo', 'Gaming'],
  [30107749, 'Colour Shadows', 'Gaming'], [1298601, 'Xbox Blue', 'Gaming'], [9281226, 'Retro Pads', 'Gaming'],
  [4027440, 'Xbox Top View', 'Gaming'], [30107751, 'Red & White Pads', 'Gaming'],
  [3049429, 'Sunset Silhouettes', 'Aesthetic'], [898208, 'Scarf Dancer', 'Aesthetic'], [1124528, 'Siesta Key Dusk', 'Aesthetic'],
  [3308744, 'Cannon Beach Walk', 'Aesthetic'], [2340157, 'Norwegian Cliff', 'Aesthetic'], [1143008, 'San Diego Cliffs', 'Aesthetic'],
  [1435075, 'Rowboat Sunset', 'Aesthetic'], [6747708, 'Falmouth Dusk', 'Aesthetic'],
  [9007366, 'Misty Forest Sunrise', 'Nature'], [28618884, 'Autumn Forest Stream', 'Nature'], [28618883, 'Autumn River', 'Nature'],
  [10972751, 'Autumn Path', 'Nature'], [9070677, 'Dewy Ferns', 'Nature'], [32220754, 'Purple Bud', 'Nature'],
  [8584160, 'Karelia Lake', 'Nature'], [27307665, 'Red Barn', 'Nature'],
  [11371382, 'Norway Coastal Road', 'Travel'], [14866434, 'River Canyon', 'Travel'], [20317255, 'Turquoise Coast', 'Travel'],
  [11155384, 'Rogaland Cliffs', 'Travel'], [35562345, 'Reinefjord', 'Travel'], [7966094, 'Misty Coastline', 'Travel'],
  [11360298, 'Snow Peak Sunset', 'Travel'],
  [3232767, 'Golden Beach Sunset', 'Sunsets'], [3011656, 'Sardinian Sea Sunset', 'Sunsets'], [2995276, 'Coast at Dusk', 'Sunsets'],
  [29528862, 'Dramatic Ocean Sunset', 'Sunsets'], [12655330, 'Aegean Sunset', 'Sunsets'], [26570044, 'Waves at Sunset', 'Sunsets'],
  [5541446, 'Golden Waves', 'Sunsets'],
  [2803294, 'Golden Retriever', 'Animals'], [54197, 'Winter Retriever', 'Animals'], [9291124, 'Gentle Portrait', 'Animals'],
  [31169729, 'Snowy Forest Dog', 'Animals'], [25664903, 'Snowflake Pup', 'Animals'], [21852974, 'Lawn Retriever', 'Animals'],
  [15463281, 'Sunny Retriever', 'Animals'],
  [12111086, 'Amsterdam Tower', 'City'], [12489187, 'Neon Blue Lines', 'Abstract'], [2387532, 'Black Waves', 'Abstract']
];

// Offline placeholders (only shown if a photo cannot load)
const FB = {
  Nature: ['mountain', 'forest', 'ocean'], City: ['skyline', 'bridge', 'street'], Abstract: ['waves', 'circles', 'blocks'],
  Gaming: ['blocks', 'circles', 'waves'], Aesthetic: ['circles', 'waves', 'ocean'], Travel: ['mountain', 'ocean', 'forest'],
  Sunsets: ['ocean', 'waves', 'bridge'], Animals: ['forest', 'mountain', 'street']
};
const fbCount = {};
const fbFor = cat => { fbCount[cat] = (fbCount[cat] || 0) + 1; const a = FB[cat]; return 'images/' + a[(fbCount[cat] - 1) % a.length] + '.svg'; };

const unsplash = unsplashList.map(([id, title, cat, by, pid]) => ({
  key: id, title, cat, by, fb: fbFor(cat), site: 'Unsplash', page: 'https://unsplash.com/photos/' + pid,
  tiny: `${U(id)}&w=160&q=60`, thumb: `${U(id)}&w=800&q=70`, src: `${U(id)}&w=1800&q=80`, hd: `${U(id)}&w=2600&q=90&fm=jpg`
}));
const pexels = pexelsList.map(([id, title, cat]) => ({
  key: 'px' + id, title, cat, fb: fbFor(cat), site: 'Pexels', page: 'https://www.pexels.com/photo/' + id,
  tiny: `${P(id)}&w=160`, thumb: `${P(id)}&w=800`, src: `${P(id)}&w=1800`, hd: `${P(id)}&w=2600`
}));

// Mix the categories so the first screen has variety
const CAT_ORDER = ['Gaming', 'Aesthetic', 'Nature', 'City', 'Travel', 'Sunsets', 'Animals', 'Abstract'];
const pool = [...unsplash, ...pexels], groups = CAT_ORDER.map(c => pool.filter(i => i.cat === c));
const images = [];
for (let n = 0; groups.some(g => n < g.length); n++) groups.forEach(g => { if (g[n]) images.push(g[n]); });

// Photos you downloaded yourself (Pixabay, ...): put the file in images/ and add one line here.
// [file, title, category, photographer, page link on the site, site name]
const local = [
  // ['images/alps.jpg', 'Alps Valley', 'Nature', 'k_michels', 'https://pixabay.com/photos/alps-mountains-valley-nature-lake-10445555/', 'Pixabay'],
];
local.forEach(([src, title, cat, by, page, site]) => images.push({ key: src, title, cat, by, page, site, src, thumb: src, ext: src.match(/\.[^.]+$/)[0] }));

const $ = id => document.getElementById(id);
const grid = $('grid'), filtersEl = $('filters'), lightbox = $('lightbox'), lbImg = $('lbImg'), strip = $('strip');
const favs = new Set((() => { try { return JSON.parse(localStorage.getItem('gallery-favs')) || []; } catch (e) { return []; } })());
const saveFavs = () => { try { localStorage.setItem('gallery-favs', JSON.stringify([...favs])); } catch (e) {} };
let filter = 'All', query = '', visible = [], list = [], current = 0, timer = null, opener = null, dirty = false;

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const icon = (path, cls = 's') => `<svg viewBox="0 0 24 24" class="${cls}"><path d="${path}"/></svg>`;
const HEART = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z';

// ---------- filters + grid ----------
const matches = (i, f) => f === 'All' || (f === 'Favorites' ? favs.has(i.key) : i.cat === f);

function renderFilters() {
  const cats = ['All', 'Favorites', ...new Set(images.map(i => i.cat))];
  filtersEl.innerHTML = '';
  cats.forEach(c => {
    const b = el('button', c === filter ? 'active' : '', c);
    const n = el('small', '', images.filter(i => matches(i, c)).length);
    b.append(n);
    b.setAttribute('aria-pressed', c === filter);
    b.onclick = () => { filter = c; renderFilters(); renderGrid(); };
    filtersEl.append(b);
  });
}

function renderGrid() {
  visible = images.filter(i => matches(i, filter) && (i.title + ' ' + i.cat + ' ' + (i.by || '')).toLowerCase().includes(query));
  grid.innerHTML = '';
  visible.forEach((img, idx) => {
    const f = el('figure', 'card');
    f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Open ' + img.title);
    f.style.animationDelay = Math.min(idx, 12) * 45 + 'ms';
    const im = el('img'); im.src = img.thumb || img.src;
    if (img.fb) im.onerror = () => { im.onerror = null; im.src = img.fb; }; im.alt = img.title; im.loading = 'lazy'; im.decoding = 'async';
    const cap = el('figcaption'); cap.append(el('b', '', img.title), el('span', '', img.by ? img.cat + ' \u00b7 ' + img.by : img.cat));
    const heart = el('button', 'tag' + (favs.has(img.key) ? ' on' : ''));
    heart.dataset.key = img.key; heart.innerHTML = icon(HEART);
    heart.setAttribute('aria-label', 'Favorite ' + img.title);
    heart.onclick = e => { e.stopPropagation(); toggleFav(img.key); };
    const dlb = el('button', 'tag dl'); dlb.innerHTML = icon('M12 3v12m0 0-4-4m4 4 4-4M4 21h16');
    dlb.setAttribute('aria-label', 'Download ' + img.title);
    dlb.onclick = e => { e.stopPropagation(); downloadImage(img); };
    f.append(im, cap, heart, dlb);
    if (img.id !== undefined) {
      const rm = el('button', 'tag rm'); rm.innerHTML = icon('M18 6 6 18M6 6l12 12');
      rm.setAttribute('aria-label', 'Remove ' + img.title);
      rm.onclick = e => { e.stopPropagation(); removeImage(img); };
      f.append(rm);
    }
    f.onclick = () => openBox(idx);
    f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBox(idx); } };
    grid.append(f);
  });
  $('empty').hidden = visible.length > 0;
  $('count').textContent = `${images.length} images \u00b7 ${favs.size} favorite${favs.size === 1 ? '' : 's'}`;
}

function toggleFav(key) {
  favs.has(key) ? favs.delete(key) : favs.add(key);
  saveFavs();
  document.querySelectorAll('.tag[data-key]').forEach(t => { if (t.dataset.key === key) t.classList.toggle('on', favs.has(key)); });
  if (lightbox.classList.contains('open')) { paintFav(); dirty = true; }
  else if (filter === 'Favorites') renderGrid();
  renderFilters(); $('count').textContent = `${images.length} images \u00b7 ${favs.size} favorite${favs.size === 1 ? '' : 's'}`;
}

// ---------- download (saves the real file) ----------
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2800);
}
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
async function downloadImage(it) {
  const url = it.hd || it.src;
  toast('Downloading ' + it.title + '...');
  try {
    const r = await fetch(url, { mode: 'cors' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const blob = await r.blob();
    const ext = it.ext || '.' + ((blob.type.split('/')[1] || 'jpeg').replace('jpeg', 'jpg').replace('svg+xml', 'svg'));
    const name = slug(it.title) + ext;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('Saved ' + name);
  } catch (e) {
    window.open(url, '_blank', 'noopener');
    toast('Opened the full image. Long-press or right-click it to save.');
  }
}

// ---------- lightbox ----------
function paintFav() { $('fav').classList.toggle('on', list[current] && favs.has(list[current].key)); }

function show(idx) {
  const it = list[(idx + list.length) % list.length];
  current = list.indexOf(it);
  const swap = () => { lbImg.onerror = () => { lbImg.onerror = null; if (it.fb) lbImg.src = it.fb; lbImg.classList.remove('fade'); }; lbImg.src = it.src; lbImg.alt = it.title; lbImg.dataset.k = it.key; };
  lbImg.classList.remove('zoom');
  if (lbImg.dataset.k === it.key) swap();
  else { lbImg.classList.add('fade'); lbImg.onload = () => lbImg.classList.remove('fade'); setTimeout(swap, 120); }
  const cap = $('lbCap'); cap.textContent = it.title;
  if (it.page) {
    const c = el('small', '', it.by ? 'Photo by ' + it.by + ' \u00b7 ' : 'Photo \u00b7 '), a = el('a', '', it.site);
    a.href = it.page; a.target = '_blank'; a.rel = 'noopener';
    c.append(a); cap.append(c);
  }
  $('lbCount').textContent = `${current + 1} / ${list.length} \u00b7 ${it.cat}`;
  paintFav();
  [...strip.children].forEach((b, i) => { b.classList.toggle('on', i === current); if (i === current) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); });
  [list[(current + 1) % list.length], list[(current - 1 + list.length) % list.length]].forEach(n => { new Image().src = n.src; });
}

function openBox(idx) {
  list = visible.slice(); opener = document.activeElement; dirty = false;
  strip.innerHTML = '';
  list.forEach((it, i) => {
    const b = el('button'); b.setAttribute('aria-label', 'Show ' + it.title);
    const t = el('img'); t.src = it.tiny || it.thumb || it.src;
    if (it.fb) t.onerror = () => { t.onerror = null; t.src = it.fb; }; t.alt = ''; b.append(t); b.onclick = () => show(i); strip.append(b);
  });
  const single = list.length < 2;
  document.querySelectorAll('.nav,.strip,#slide').forEach(n => n.style.display = single ? 'none' : '');
  lbImg.dataset.k = '';
  show(idx);
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('close').focus();
}

function closeBox() {
  stopSlides();
  lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (dirty) renderGrid();
  if (opener && document.contains(opener)) opener.focus();
}

function stopSlides() { clearInterval(timer); timer = null; $('slideIcon').setAttribute('d', 'M7 4l13 8-13 8z'); $('slide').setAttribute('aria-label', 'Start slideshow'); }
function toggleSlides() {
  if (timer) return stopSlides();
  timer = setInterval(() => show(current + 1), 3000);
  $('slideIcon').setAttribute('d', 'M6 4h4v16H6zM14 4h4v16h-4z'); $('slide').setAttribute('aria-label', 'Pause slideshow');
}

$('next').onclick = () => show(current + 1);
$('prev').onclick = () => show(current - 1);
$('close').onclick = closeBox;
$('slide').onclick = toggleSlides;
$('dl').onclick = () => downloadImage(list[current]);
$('fav').onclick = () => toggleFav(list[current].key);
lbImg.onclick = () => lbImg.classList.toggle('zoom');
lightbox.onclick = e => { if (e.target === lightbox || e.target === $('stage')) closeBox(); };

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowRight') show(current + 1);
  else if (e.key === 'ArrowLeft') show(current - 1);
  else if (e.key === 'Escape') closeBox();
  else if (e.key === 'd' || e.key === 'D') downloadImage(list[current]);
  else if (e.key === 'f' || e.key === 'F') toggleFav(list[current].key);
  else if (e.key === ' ' && list.length > 1 && !e.target.closest('button,a')) { e.preventDefault(); toggleSlides(); }
  else if (e.key === 'Tab') { // keep focus inside the viewer
    const f = [...lightbox.querySelectorAll('button,a[role=button]')].filter(n => n.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

let x0 = null; // swipe on touch screens
$('stage').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
$('stage').addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0; x0 = null;
  if (Math.abs(dx) > 50 && list.length > 1) show(current + (dx < 0 ? 1 : -1));
});

// ---------- your own images (saved in the browser) ----------
const openDB = () => new Promise((res, rej) => {
  const r = indexedDB.open('glass-gallery', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('imgs', { keyPath: 'id', autoIncrement: true });
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const store = async (mode, fn) => {
  const d = await openDB();
  return new Promise((res, rej) => { const t = d.transaction('imgs', mode), o = fn(t.objectStore('imgs')); t.oncomplete = () => res(o.result); t.onerror = () => rej(t.error); });
};
const mk = (name, blob, id) => {
  const m = name.match(/\.[^.]+$/);
  return { src: URL.createObjectURL(blob), title: name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim(), cat: 'My Uploads', key: 'u' + id, id, ext: m ? m[0] : '' };
};

async function addFiles(files) {
  let added = 0;
  for (const f of [...files].filter(f => f.type.startsWith('image/'))) {
    let id; try { id = await store('readwrite', s => s.put({ name: f.name, blob: f })); } catch (e) { id = -1 - images.length; }
    images.push(mk(f.name, f, id)); added++;
  }
  if (added) { filter = 'My Uploads'; query = ''; $('search').value = ''; renderFilters(); renderGrid(); }
}

async function removeImage(img) {
  try { if (img.id >= 0) await store('readwrite', s => s.delete(img.id)); } catch (e) {}
  URL.revokeObjectURL(img.src); favs.delete(img.key); saveFavs();
  images.splice(images.indexOf(img), 1);
  if (!images.some(i => i.cat === filter) && filter !== 'All' && filter !== 'Favorites') filter = 'All';
  renderFilters(); renderGrid();
}

$('upload').onchange = e => { addFiles(e.target.files); e.target.value = ''; };
$('search').oninput = e => { query = e.target.value.trim().toLowerCase(); renderGrid(); };
['dragover', 'drop'].forEach(ev => document.addEventListener(ev, e => e.preventDefault()));
document.addEventListener('drop', e => addFiles(e.dataTransfer.files));

renderFilters(); renderGrid();
(async () => {
  try {
    const saved = await store('readonly', s => s.getAll());
    if (saved.length) { saved.forEach(r => images.push(mk(r.name, r.blob, r.id))); renderFilters(); renderGrid(); }
  } catch (e) {}
})();
