// Circle today's date on the calendar, using the device's own date.
(() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
#main .card span.today{justify-self:center;width:44px;height:44px;display:grid;place-items:center;border:3px solid var(--brand);border-radius:50%!important;font-weight:700;color:var(--brand)}
</style>`);
  const mark = () => {
    const now = new Date();
    const sameMonth = month.getFullYear() === now.getFullYear() && month.getMonth() === now.getMonth();
    document.querySelectorAll('#main .card > div:nth-child(2) > span').forEach(cell => {
      const isToday = sameMonth && parseInt(cell.textContent, 10) === now.getDate();
      cell.classList.toggle('today', isToday);
    });
  };
  new MutationObserver(mark).observe(document.getElementById('main'), { childList: true, subtree: true });
  setInterval(mark, 60000); // moves the circle after midnight
  mark();
})();
