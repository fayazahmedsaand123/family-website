const $ = id => document.getElementById(id);
const say = text => { $('msg').textContent = text; };
if (!SUPABASE_URL.startsWith('https://')) {
  say('Setup needed: add your Supabase URL and key in js/config.js.');
  throw new Error('Missing config');
}
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
let user = null, registering = false, channel = null, turn = 0;

$('eye').onclick = () => {
  const show = $('password').type === 'password';
  $('password').type = show ? 'text' : 'password';
  $('eye').textContent = show ? '🙈' : '👁';
  $('eye').setAttribute('aria-pressed', show);
  $('eye').setAttribute('aria-label', show ? 'Hide password' : 'Show password');
};
$('switch').onclick = () => {
  registering = !registering;
  $('name').hidden = !registering;
  $('name').required = registering;
  $('heading').textContent = $('submit').textContent = registering ? 'Register' : 'Login';
  $('switch').textContent = registering ? 'I already have an account' : 'Create an account';
};
$('auth').onsubmit = async e => {
  e.preventDefault();
  say('Please wait…');
  const login = { email: $('email').value, password: $('password').value };
  const { error } = registering
    ? await db.auth.signUp({ ...login, options: { data: { name: $('name').value.trim() } } })
    : await db.auth.signInWithPassword(login);
  say(error ? error.message : '');
};
$('logout').onclick = () => db.auth.signOut();

async function load() {
  const mine = ++turn;
  const { data, error } = await db.from('posts').select('*, profiles!posts_user_id_fkey(name), likes(user_id)').order('created_at', { ascending: false });
  if (error) return say(error.message);
  const links = data.length ? (await db.storage.from('photos').createSignedUrls(data.map(p => p.path), 3600)).data || [] : [];
  if (mine !== turn || !user) return;
  $('grid').replaceChildren(...data.map((p, i) => {
    const card = document.createElement('article');
    card.className = 'card';
    const add = (tag, text) => { const el = document.createElement(tag); el.textContent = text; card.append(el); return el; };
    add('h3', p.title);
    const img = add('img', '');
    img.src = links[i]?.signedUrl || '';
    img.alt = p.title;
    img.onclick = () => { $('big').src = img.src; $('viewer').showModal(); };
    add('p', `${p.body} — ${p.profiles?.name || 'Family'}`);
    const row = add('div', '');
    const button = (text, run) => { const b = document.createElement('button'); b.textContent = text; b.onclick = run; row.append(b); };
    const liked = p.likes.some(l => l.user_id === user.id);
    button(`${liked ? '♥' : '♡'} Like ${p.likes.length}`, async () => {
      const q = db.from('likes');
      const { error } = liked ? await q.delete().match({ post_id: p.id, user_id: user.id }) : await q.insert({ post_id: p.id });
      if (error) say(error.message); else load();
    });
    button('Share', async () => {
      const url = location.href.split('#')[0];
      try {
        if (navigator.share) await navigator.share({ title: p.title, url });
        else { await navigator.clipboard.writeText(url); say('Link copied.'); }
      } catch (e) { /* sharing cancelled */ }
    });
    if (p.user_id === user.id) button('Delete', async () => {
      if (!confirm('Delete this post?')) return;
      const { error } = await db.from('posts').delete().eq('id', p.id);
      if (error) return say(error.message);
      await db.storage.from('photos').remove([p.path]);
      load();
    });
    return card;
  }));
  if (!data.length) $('grid').textContent = 'No photos yet. Share the first one.';
}

$('post').onsubmit = async e => {
  e.preventDefault();
  const file = $('file').files[0];
  if (file.size > 5e6) return say('Please choose a photo smaller than 5 MB.');
  const button = e.target.querySelector('button');
  button.disabled = true;
  say('Uploading…');
  const path = `${user.id}/${Date.now()}.${file.type.split('/')[1]}`;
  let { error } = await db.storage.from('photos').upload(path, file);
  if (!error) ({ error } = await db.from('posts').insert({ title: $('title').value.trim(), body: $('body').value.trim(), path }));
  button.disabled = false;
  say(error ? error.message : 'Posted.');
  if (!error) { e.target.reset(); load(); }
};

async function start(session) {
  user = session?.user || null;
  $('auth').hidden = !!user;
  $('logout').hidden = !user;
  $('wall').hidden = true;
  $('grid').replaceChildren();
  if (channel) { db.removeChannel(channel); channel = null; }
  if (!user) return;
  const { data, error } = await db.from('profiles').select('approved').eq('id', user.id).single();
  if (error) return say(error.message);
  if (!data.approved) return say('Your account is waiting for approval. Refresh this page after you are approved.');
  say('');
  $('wall').hidden = false;
  channel = db.channel('wall')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, load)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'likes' }, load)
    .subscribe();
  load();
}
let lastId;
db.auth.onAuthStateChange((event, session) => {
  const id = session?.user?.id || '';
  if (id === lastId) return;
  lastId = id;
  setTimeout(() => start(session), 0);
});
