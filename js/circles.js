// Circle photo gallery on the homepage: four per row. Tap a circle to see the full photo.
(() => {
  if (page !== 'index') return;
  let sd = false;
  try { sd = localStorage.getItem('fh-lang') === 'sd'; } catch (e) {}
  document.head.insertAdjacentHTML('beforeend', `<style>
.circles .ring{display:grid;grid-template-columns:repeat(4,1fr);gap:28px 22px;margin-top:20px}
.circles figure{margin:0;min-width:0}
.circles img{width:100%;max-width:190px;height:auto;aspect-ratio:1;margin:auto;border-radius:50%;object-fit:cover;object-position:center 30%;border:4px solid var(--card);box-shadow:0 0 0 2px var(--brand),0 10px 24px #10172b26;transition:transform .25s}
.circles img:hover{transform:scale(1.07)}
.circles figcaption{margin-top:12px;font-weight:700;font-size:.95rem;line-height:1.3}
@media(max-width:700px){.circles .ring{gap:18px 10px}.circles img{border-width:2px}.circles figcaption{font-size:.68rem}}
@media(prefers-reduced-motion:reduce){.circles img{transition:none}}
</style>`);
  const before = views.index;
  views.index = () => {
    const items = FIXED.map(p => `<figure>${picture(p.url, p.title)}<figcaption>${esc(p.title)}</figcaption></figure>`).join('');
    const block = `<div class="intro circles"><h2>${sd ? 'خاندان جون يادون' : 'Family moments'}</h2><div class="ring">${items}</div></div>`;
    return before().replace('<div class="wrap">', () => block + '<div class="wrap">');
  };
  render();
})();
