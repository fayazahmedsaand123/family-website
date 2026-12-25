// English / Sindhi switch. Only interface text is translated, not your own data.
(() => {
  const pairs = `Skip to content|مواد تي وڃو
Home|گهر
Dashboard|ڊيش بورڊ
Members|ڀاتي
Calendar|ڪئلينڊر
Tasks|ڪم
Expenses|خرچ
Gallery|تصويرون
Settings|سيٽنگون
Menu|مينيو
Switch theme|ٿيم بدلايو
Your family, close and organised|توهان جو خاندان، ويجهو ۽ منظم
Open Dashboard|ڊيش بورڊ کوليو
Profiles and birthdays|تعارف ۽ جنم ڏينهن
Never miss a gathering|ڪا به گڏجاڻي نه وساريو
Tasks and shopping|ڪم ۽ خريداري
Share the work|ڪم ورهايو
Budget|بجيٽ
See where money goes|ڏسو ته پئسا ڪٿي وڃن ٿا
Family photos|خانداني تصويرون
Our family|اسان جو خاندان
Upcoming events|ايندڙ تقريبون
Announcements|اعلان
Add announcement|اعلان شامل ڪريو
Spent this month|هن مهيني جو خرچ
Pending tasks|رهيل ڪم
Add member|ڀاتي شامل ڪريو
Add event|تقريب شامل ڪريو
Add task|ڪم شامل ڪريو
Add expense|خرچ شامل ڪريو
Recent activity|تازي سرگرمي
Next events|اڳيون تقريبون
Important notes|اهم نوٽ
Add note|نوٽ شامل ڪريو
Family members|خاندان جا ڀاتي
Profiles|تعارف
Family calendar|خانداني ڪئلينڊر
All events|سڀ تقريبون
Shared tasks|گڏيل ڪم
Shopping list|خريداري جي فهرست
Add item|شيءِ شامل ڪريو
Budget and expenses|بجيٽ ۽ خرچ
Photo albums|تصويرن جا البم
+ Add photo|+ تصوير شامل ڪريو
Family settings|خانداني سيٽنگون
Family name|خاندان جو نالو
Currency|ڪرنسي
Monthly budget|مهيني جي بجيٽ
Save settings|سيٽنگون محفوظ ڪريو
Reset demo data|نموني واري ڊيٽا بحال ڪريو
Data is stored only in this browser.|ڊيٽا صرف هن برائوزر ۾ محفوظ آهي.
Nothing here yet. Add your first entry.|اڃا ڪجهه ناهي. پهرين داخلا شامل ڪريو.
Edit|ترميم
Remove|هٽايو
Done|مڪمل
Previous|پويون
Next|اڳيون
Save|محفوظ ڪريو
Cancel|رد ڪريو
Close|بند ڪريو
Add entry|نئين داخلا
Edit entry|داخلا ۾ ترميم
Sun|آچر
Mon|سومر
Tue|اڱارو
Wed|اربع
Thu|خميس
Fri|جمعو
Sat|ڇنڇر`;
  const words = Object.fromEntries(pairs.split('\n').map(p => p.split('|')));
  const months = { January: 'جنوري', February: 'فيبروري', March: 'مارچ', April: 'اپريل', May: 'مئي', June: 'جون', July: 'جولاءِ', August: 'آگسٽ', September: 'سيپٽمبر', October: 'آڪٽوبر', November: 'نومبر', December: 'ڊسمبر' };
  const rules = [
    [/^Welcome to (.*)\. Plans, chores, memories and budgets live in one warm place\.$/, (m, n) => `${n} ۾ ڀليڪار. منصوبا، ڪم، يادون ۽ بجيٽ هڪ ئي هنڌ.`],
    [/^Born (.*)$/, (m, d) => `ڄمڻ جي تاريخ ${d}`],
    [/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/, (m, n, y) => `${months[n]} ${y}`]
  ];
  let lang = 'en';
  try { lang = localStorage.getItem('fh-lang') || 'en'; } catch (e) {}

  const button = document.createElement('button');
  button.className = 'btn alt';
  button.textContent = lang === 'sd' ? 'English' : 'سنڌي';
  button.onclick = () => {
    try { localStorage.setItem('fh-lang', lang === 'sd' ? 'en' : 'sd'); } catch (e) {}
    location.reload();
  };
  document.querySelector('#header .nav').append(button);
  if (lang !== 'sd') return;

  document.documentElement.lang = 'sd';
  document.documentElement.dir = 'rtl';

  function translate() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent.trim();
      if (!text) continue;
      let out = words[text];
      for (const [pattern, make] of rules) if (!out && pattern.test(text)) out = text.replace(pattern, make);
      if (out) node.textContent = node.textContent.replace(text, () => out);
    }
  }
  const watcher = new MutationObserver(() => { translate(); watcher.takeRecords(); });
  watcher.observe(document.body, { childList: true, subtree: true });
  translate();
  watcher.takeRecords();
})();
