// Live search, plus a magazine-style "Photos and memories" section on the homepage.
(() => {
  let sd = false;
  try { sd = localStorage.getItem('fh-lang') === 'sd'; } catch (e) {}
  document.head.insertAdjacentHTML('beforeend', `<style>
.search{display:block;width:min(560px,92%);margin:14px auto;padding:13px 22px;border-radius:99px;border:2px solid var(--line);background:var(--card);color:var(--text);font:inherit;box-shadow:0 6px 20px #10172b14}
.search:focus{outline:0;border-color:var(--brand)}
.none{text-align:center}
.nomatch{display:none!important}
.mag{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px}
.mag-title{text-align:center}.mag-title::after{content:"";display:block;width:56px;height:4px;margin:8px auto;background:var(--brand)}
.story{display:grid;grid-template-columns:45% 1fr;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.story img{width:100%;height:100%;min-height:150px;aspect-ratio:3/2;object-fit:contain;background:#10172b}
.story div{padding:14px}.story small{color:var(--brand);font-weight:700}
.story:first-child{grid-row:span 2;grid-template-columns:1fr;grid-template-rows:1fr auto}
@media(max-width:700px){.mag{grid-template-columns:1fr;grid-template-rows:none}.story:first-child{grid-row:auto}}
</style>`);

  if (page === 'index') {
    const before = views.index;
    views.index = () => {
      const stories = FIXED.slice(0, 3).map(p => `<article class="story">${picture(p.url, p.title)}<div><small>${esc(p.album)}</small><h3>${esc(p.title)}</h3></div></article>`).join('');
      const block = `<div class="wrap"><h2 class="mag-title">${sd ? 'تصويرون ۽ يادون' : 'Photos and memories'}</h2><div class="mag">${stories}</div></div>`;
      return before().replace('<div class="wrap">', () => block + '<div class="wrap">');
    };
    render();
  }

  const main = document.getElementById('main');
  const box = document.createElement('input');
  box.type = 'search';
  box.className = 'search';
  box.placeholder = sd ? 'ڳوليو…' : 'Search photos, events and news…';
  box.setAttribute('aria-label', box.placeholder);
  const none = document.createElement('p');
  none.className = 'none';
  none.setAttribute('role', 'status');
  main.before(box, none);

  function filter() {
    const q = box.value.trim().toLowerCase();
    let found = 0;
    main.querySelectorAll('.card, .story').forEach(card => {
      const match = card.textContent.toLowerCase().includes(q);
      card.classList.toggle('nomatch', !match);
      if (match) found++;
    });
    main.querySelectorAll('.slider, .intro, .pair, .upload-card, .mag-title').forEach(el => el.classList.toggle('nomatch', !!q));
    none.textContent = q && !found ? (sd ? 'ڪجهه نه مليو' : 'No results found') : '';
  }
  box.addEventListener('input', filter);
  new MutationObserver(filter).observe(main, { childList: true, subtree: true });
})();
