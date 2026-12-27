const page = document.body.dataset.page;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = n => `${esc(db.settings.currency)} ${Number(n).toLocaleString()}`;
const picture = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" onerror="this.onerror=null;this.src='assets/images/fallback.svg'">`;

// Form fields for every editable collection: [key, label, type]
const F = {
  members: [['name', 'Name'], ['role', 'Relationship'], ['birthday', 'Birthday', 'date'], ['photo', 'Photo (optional)', 'file']],
  events: [['title', 'Event'], ['date', 'Date', 'date'], ['notes', 'Details (optional)']],
  tasks: [['title', 'Task'], ['who', 'Assigned to'], ['due', 'Due date', 'date']],
  shopping: [['title', 'Item'], ['qty', 'Quantity']],
  expenses: [['title', 'Expense'], ['amount', 'Amount', 'number'], ['category', 'Category'], ['date', 'Date', 'date']],
  photos: [['title', 'Caption'], ['album', 'Album'], ['url', 'Image', 'file']],
  notes: [['title', 'Title'], ['text', 'Note']],
  announcements: [['title', 'Title'], ['text', 'Message']]
};
const addBtn = (c, label) => `<button class="btn" data-add="${c}">${label}</button>`;
const actions = (c, id) => `<p class="row"><button class="btn alt" data-edit="${c}" data-id="${id}">Edit</button><button class="btn alt" data-del="${c}" data-id="${id}">Remove</button></p>`;

function card(c, x, manage) {
  let body = '';
  if (c === 'members') body = `${picture(x.photo || 'assets/images/fallback.svg', x.name)}<h3>${esc(x.name)}</h3><p>${esc(x.role)}<br><span class="muted">Born ${esc(x.birthday)}</span></p>`;
  else if (c === 'photos') body = `${picture(x.url, x.title)}<h3>${esc(x.title)}</h3><p class="muted">${esc(x.album)}</p>`;
  else {
    const detail = F[c].slice(1).map(([k]) => k === 'amount' ? money(x[k]) : esc(x[k])).filter(Boolean).join('<br>');
    body = `<h3>${esc(x.title)}</h3><p>${detail}</p>`;
    if (manage && 'done' in x) body += `<label><input type="checkbox" style="width:auto" data-toggle="${c}" data-id="${x.id}" ${x.done ? 'checked' : ''}> Done</label>`;
  }
  return `<article class="card ${x.done ? 'done' : ''}">${body}${manage ? actions(c, x.id) : ''}</article>`;
}
const grid = (c, list, manage) => list.length ? `<div class="grid">${list.map(x => card(c, x, manage)).join('')}</div>` : '<p class="card">Nothing here yet. Add your first entry.</p>';
const section = (title, c, list, label) => `<section><div class="row"><h2>${title}</h2>${label ? addBtn(c, label) : ''}</div>${grid(c, list, !!label)}</section>`;
const upcoming = () => db.events.filter(e => e.date >= inDays(0)).sort((a, b) => a.date.localeCompare(b.date));
const spent = () => db.expenses.filter(e => e.date.startsWith(inDays(0).slice(0, 7))).reduce((s, e) => s + Number(e.amount), 0);

let month = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
function calendar() {
  const y = month.getFullYear(), m = month.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  let cells = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<b>${d}</b>`).join('') + '<span></span>'.repeat(month.getDay());
  for (let d = 1; d <= days; d++) {
    const date = new Date(y, m, d).toLocaleDateString('en-CA');
    const has = db.events.some(e => e.date === date);
    cells += `<span ${has ? 'style="background:var(--gold);color:#241a10;border-radius:8px"' : ''}>${d}${has ? ' ★' : ''}</span>`;
  }
  return `<div class="card"><div class="row"><button class="btn alt" data-month="-1">Previous</button><h2>${month.toLocaleString('en', { month: 'long', year: 'numeric' })}</h2><button class="btn alt" data-month="1">Next</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">${cells}</div></div>`;
}

// Upload card shown first in the photo grid.
const uploadTile = `<button class="upload-card" data-add="photos"><span aria-hidden="true">+</span><b>+ Add photo</b></button>`;
const withUpload = html => html.replace('<div class="grid">', '<div class="grid">' + uploadTile);
document.head.insertAdjacentHTML('beforeend', `<style>
.upload-card{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:300px;cursor:pointer;font:inherit;font-size:1.15rem;color:var(--brand);border:2px dashed var(--brand);border-radius:18px;background:linear-gradient(160deg,var(--card),var(--bg));transition:transform .2s,box-shadow .2s}
.upload-card:hover{transform:translateY(-4px);box-shadow:0 14px 30px #0002}
.upload-card span{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font-size:2.6rem;line-height:1;background:var(--brand);color:var(--on)}
</style>`);

// Permanent photos: stored in the website files, so every visitor sees them.
const FIXED = ['With our elders', 'Wedding stage', 'Family at night', 'Family gathering'].map((title, i) => ({ id: 'f' + i, title, album: 'Wedding', url: `assets/images/family/photo-${i + 1}.jpg` }));
const uploads = db.photos.filter(p => !/^[pf]\d$/.test(p.id));
db.photos = [...FIXED, ...uploads];
document.head.insertAdjacentHTML('beforeend', `<style>
.grid .card img[src^="assets/images/family"]{height:auto;aspect-ratio:3/2}
@media(min-width:1000px){body[data-page="index"] .grid:has(.upload-card){grid-template-columns:repeat(5,1fr)}}
</style>`);

const views = {
  index: () => `<section class="hero"><div><h1>Your family, close and organised</h1><p>Welcome to ${esc(db.settings.family)}. Plans, chores, memories and budgets live in one warm place.</p><a class="btn" href="dashboard.html">Open Dashboard</a></div>${picture(PHOTOS[0], 'Happy family together')}</section>
    <section class="grid">${[['members', 'Members', 'Profiles and birthdays'], ['calendar', 'Calendar', 'Never miss a gathering'], ['tasks', 'Tasks and shopping', 'Share the work'], ['expenses', 'Budget', 'See where money goes']].map(([u, t, d]) => `<a class="card" href="${u}.html"><h3>${t}</h3><span class="muted">${d}</span></a>`).join('')}</section>
    ${withUpload(section('Family photos', 'photos', db.photos))}${section('Upcoming events', 'events', upcoming().slice(0, 3))}${section('Announcements', 'announcements', db.announcements, 'Add announcement')}`,
  dashboard: () => `<h1>${esc(db.settings.family)}</h1><div class="grid">${[['Members', db.members.length], ['Upcoming events', upcoming().length], ['Pending tasks', db.tasks.filter(t => !t.done).length], ['Spent this month', money(spent())]].map(([l, v]) => `<div class="card stat">${l}<b>${v}</b></div>`).join('')}</div>
    <section class="row" style="justify-content:flex-start">${addBtn('members', 'Add member')}${addBtn('events', 'Add event')}${addBtn('tasks', 'Add task')}${addBtn('expenses', 'Add expense')}</section>
    <section class="card"><h2>Recent activity</h2><ul>${db.activity.map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>${section('Next events', 'events', upcoming().slice(0, 3))}${section('Important notes', 'notes', db.notes, 'Add note')}`,
  members: () => `<h1>Family members</h1>${section('Profiles', 'members', db.members, 'Add member')}`,
  calendar: () => `<h1>Family calendar</h1>${calendar()}${section('All events', 'events', [...db.events].sort((a, b) => a.date.localeCompare(b.date)), 'Add event')}`,
  tasks: () => `<h1>Tasks and shopping</h1>${section('Shared tasks', 'tasks', db.tasks, 'Add task')}${section('Shopping list', 'shopping', db.shopping, 'Add item')}`,
  expenses: () => { const left = db.settings.budget - spent(); return `<h1>Budget and expenses</h1><div class="card"><p>${money(spent())} of ${money(db.settings.budget)} used this month. ${left < 0 ? 'Over budget by' : 'Remaining:'} <b>${money(Math.abs(left))}</b></p><progress style="width:100%" max="${Number(db.settings.budget)}" value="${spent()}" aria-label="Budget used"></progress></div>${section('Expenses', 'expenses', db.expenses, 'Add expense')}`; },
  gallery: () => `<h1>Photo albums</h1>${withUpload([...new Set(db.photos.map(p => p.album))].map(a => section(esc(a), 'photos', db.photos.filter(p => p.album === a), '+ Add photo')).join('') || section('Album', 'photos', [], '+ Add photo'))}`,
  settings: () => `<h1>Family settings</h1><form class="card" id="settings"><label>Family name<input name="family" required maxlength="50" value="${esc(db.settings.family)}"></label><label>Currency<input name="currency" required maxlength="5" value="${esc(db.settings.currency)}"></label><label>Monthly budget<input name="budget" type="number" min="1" required value="${Number(db.settings.budget)}"></label><button class="btn">Save settings</button> <button type="button" class="btn alt" data-reset>Reset demo data</button></form><p class="muted">Data is stored only in this browser.</p>`
};

const render = () => { $('#main').innerHTML = views[page](); };

const nav = [['index', 'Home'], ['dashboard', 'Dashboard'], ['members', 'Members'], ['calendar', 'Calendar'], ['tasks', 'Tasks'], ['expenses', 'Expenses'], ['gallery', 'Gallery'], ['settings', 'Settings'], ['family', 'Family Wall']];
const links = nav.map(([u, t]) => `<a href="${u}.html" ${u === page ? 'aria-current="page"' : ''}>${t}</a>`).join('');
$('#header').innerHTML = `<div class="nav"><a class="logo" href="index.html"><img src="assets/icons/logo.svg" width="36" height="36" alt="">FamilyHub</a><button class="btn alt" id="menu" aria-expanded="false">Menu</button><nav class="links" aria-label="Main">${links}</nav><button class="btn alt" id="theme">Switch theme</button></div>`;
$('#footer').innerHTML = `<div class="foot"><b>FamilyHub</b>${links}</div>`;
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
$('#menu').onclick = e => e.target.setAttribute('aria-expanded', $('.links').classList.toggle('open'));

// Resize uploads so they fit in localStorage.
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function openForm(c, id) {
  const item = db[c].find(x => x.id === id) || {};
  const d = $('#dialog');
  d.innerHTML = `<form><h2>${id ? 'Edit' : 'Add'} entry</h2>${F[c].map(([k, l, t = 'text']) => t === 'file' ? `<label>+ ${item[k] ? 'Replace' : 'Upload'} ${l}<input name="${k}" type="file" accept="image/*" ${item[k] || l.includes('optional') ? '' : 'required'}></label>` : `<label>${l}<input name="${k}" type="${t}" value="${esc(item[k])}" ${l.includes('optional') ? '' : 'required'} ${t === 'number' ? 'min="1"' : 'maxlength="300"'} pattern=".*\\S.*"></label>`).join('')}<button class="btn">Save</button> <button type="button" class="btn alt" data-close>Cancel</button></form>`;
  d.querySelector('[data-close]').onclick = () => d.close();
  d.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    try {
      for (const [k, , t] of F[c]) {
        if (t !== 'file') continue;
        if (data[k].size) data[k] = await shrink(data[k]);
        else delete data[k]; // keep the current picture
      }
    } catch (error) {
      alert('That file could not be read. Please choose a JPG or PNG image.');
      return;
    }
    if (id) Object.assign(item, data);
    else db[c].push({ id: Date.now().toString(36), ...data, ...(['tasks', 'shopping'].includes(c) ? { done: false } : {}) });
    save(`${id ? 'Updated' : 'Added'} ${data.title || data.name}`);
    d.close(); render();
  };
  d.showModal();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { add, edit, del, id, month: step } = b.dataset;
  if (add) openForm(add);
  if (edit) openForm(edit, id);
  if (del && confirm('Remove this entry?')) { db[del] = db[del].filter(x => x.id !== id); save('Removed an entry'); render(); }
  if (step) { month = new Date(month.getFullYear(), month.getMonth() + Number(step), 1); render(); }
  if ('reset' in b.dataset && confirm('Replace all your data with the demo data?')) { db = seed(); save(); render(); }
});
document.addEventListener('change', e => {
  const { toggle, id } = e.target.dataset;
  if (!toggle) return;
  const item = db[toggle].find(x => x.id === id);
  item.done = e.target.checked;
  save(`${item.done ? 'Completed' : 'Reopened'} ${item.title}`); render();
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'settings') return;
  e.preventDefault();
  Object.assign(db.settings, Object.fromEntries(new FormData(e.target)));
  save('Updated family settings'); alert('Settings saved.'); render();
});
render();

// Full-screen photo viewer: click a photo, or focus it and press Enter.
const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.setAttribute('aria-label', 'Full photo');
viewer.innerHTML = '<form method="dialog"><button class="btn">Close</button></form><img alt="">';
document.body.append(viewer);
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });

function showPhoto(photo) {
  const big = viewer.querySelector('img');
  big.src = photo.src;
  big.alt = photo.alt;
  viewer.showModal();
}
const main = $('#main');
main.addEventListener('click', e => { if (e.target.tagName === 'IMG') showPhoto(e.target); });
main.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'IMG') showPhoto(e.target); });
const focusable = () => main.querySelectorAll('img').forEach(i => { i.tabIndex = 0; });
new MutationObserver(focusable).observe(main, { childList: true, subtree: true });
focusable();

// Homepage: large photo slider, centred introduction and two feature photos.
if (page === 'index') {
  let sd = false;
  try { sd = localStorage.getItem('fh-lang') === 'sd'; } catch (e) {}
  document.head.insertAdjacentHTML('beforeend', `<style>
:root[data-theme="light"]{--brand:#25325c;--bg:#fff;--line:#e6e8ee;--gold:#25325c}
body[data-page="index"] main{width:100%}
.wrap,.intro{width:min(1120px,92%);margin:40px auto}
.slider{position:relative;background:#eee;padding:20px 20px 46px}
:root[data-theme="dark"] .slider{background:#0d121d}
.slider .slide{width:100%;aspect-ratio:2/1;object-position:center 65%}
.slide[hidden]{display:none}
.arrow{position:absolute;top:calc(50% - 34px);width:44px;height:44px;border:0;border-radius:50%;background:#0008;color:#fff;font-size:1.6rem;cursor:pointer}
.dots{position:absolute;bottom:14px;left:0;right:0;display:flex;justify-content:center;gap:10px}
.dots button{width:13px;height:13px;padding:0;border:0;border-radius:50%;background:#777;cursor:pointer}
.dots button[aria-current="true"]{background:var(--brand)}
.intro{text-align:center}.intro h1{color:var(--brand)}.intro p{font-size:1.15rem}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:30px}
.pair img{width:100%;aspect-ratio:3/2}
</style>`);
  const rest = views.index;
  views.index = () => {
    const old = document.createElement('div');
    old.innerHTML = rest();
    old.querySelector('.hero').remove();
    const slides = FIXED.map((p, i) => `<img class="slide" src="${p.url}" alt="${p.title}" ${i ? 'hidden' : ''}>`).join('');
    const dots = FIXED.map((p, i) => `<button data-slide="${i}" aria-label="Photo ${i + 1}" aria-current="${!i}"></button>`).join('');
    return `<div class="slider">${slides}<button class="arrow" data-step="-1" aria-label="Previous photo" style="left:36px">‹</button><button class="arrow" data-step="1" aria-label="Next photo" style="right:36px">›</button><div class="dots">${dots}</div></div>
      <div class="intro"><h1>${sd ? 'منهنجو خاندان' : 'My Family'}</h1><p>${sd ? 'اسان جون يادون، خوشيون ۽ گڏ گذاريل وقت.' : 'Our memories, our celebrations and our time together.'}</p></div>
      <div class="wrap pair">${picture(FIXED[0].url, FIXED[0].title)}${picture(FIXED[3].url, FIXED[3].title)}</div>
      <div class="wrap">${old.innerHTML}</div>`;
  };
  render();

  let current = 0;
  const show = n => {
    const slides = document.querySelectorAll('.slide');
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.hidden = i !== current; });
    document.querySelectorAll('[data-slide]').forEach((d, i) => d.setAttribute('aria-current', i === current));
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-step],[data-slide]');
    if (!b) return;
    show(b.dataset.step ? current + Number(b.dataset.step) : Number(b.dataset.slide));
  });
}
