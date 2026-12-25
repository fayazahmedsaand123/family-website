// Runs in <head> so the saved theme applies before the page paints.
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('fh-theme', t); } catch (e) {}
}
let saved;
try { saved = localStorage.getItem('fh-theme'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
