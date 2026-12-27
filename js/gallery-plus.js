// Newest uploads first, shown as large gallery cards.
(() => {
  const added = ['Wedding stage with elders', 'Flowers and celebration', 'With the children', 'Wedding greetings', 'Wedding portrait']
    .map((title, i) => ({ id: 'f' + (i + 4), title, album: 'Wedding', url: `assets/images/family/photo-${i + 5}.jpg` }));
  FIXED.push(...added);
  db.photos = [...added, ...db.photos];
  const newestFirst = view => () => {
    const all = db.photos;
    db.photos = [...all.filter(p => !p.id.startsWith('f')).reverse(), ...all.filter(p => p.id.startsWith('f'))];
    try { return view(); } finally { db.photos = all; }
  };
  if (page !== 'index' && page !== 'gallery') return;
  views[page] = newestFirst(views[page]);
  const g = 'body[data-page] main .grid:has(img):not(.pair)';
  document.head.insertAdjacentHTML('beforeend', `<style>
${g}{grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:20px}
${g} .card{position:relative;overflow:hidden;padding:0;min-height:0;aspect-ratio:4/3;background:#10172b;border:0;border-radius:16px;box-shadow:0 10px 26px #10172b26;transition:transform .25s,box-shadow .25s}
${g} .card:hover{transform:translateY(-6px);box-shadow:0 18px 40px #10172b4d}
${g} .card img{position:absolute;inset:0;width:100%;height:100%;margin:0;border-radius:0;aspect-ratio:auto;object-fit:contain}
${g} .card h3,${g} .card>p:not(.row){position:absolute;left:0;right:0;margin:0;padding:0 16px;color:#fff;pointer-events:none;text-shadow:0 1px 4px #000}
${g} .card h3{bottom:30px;padding-top:36px;background:linear-gradient(transparent,#000c)}
${g} .card>p:not(.row){bottom:0;height:30px;background:#000c;font-size:.9rem}
body[data-page="gallery"] ${'.grid'} .card>p.row{position:absolute;top:8px;left:8px;margin:0}
body[data-page="gallery"] .card>p.row .btn{background:#fff;color:#25325c;padding:4px 12px}
${g} .upload-card{min-height:0;aspect-ratio:4/3;border-radius:16px}
@media(min-width:900px){body[data-page="index"] main .grid:has(.upload-card){grid-template-columns:repeat(4,1fr)}
body[data-page="index"] .grid .upload-card+.card{grid-column:span 2;grid-row:span 2}}
@media(prefers-reduced-motion:reduce){${g} .card{transition:none}}
</style>`);
  render();
})();
