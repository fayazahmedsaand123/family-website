const KEY = 'familyhub-v1';
const img = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
const PHOTOS = ['1511895426328-dc8714191300', '1609220136736-443140cffec6', '1542037104857-ffbb0b9155fb', '1475503572774-15a45e5d60b9', '1581952976147-5a2d15560349'].map(img);
const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };

function seed() {
  return {
    settings: { family: 'The Khan Family', currency: 'PKR', budget: 120000 },
    members: [['Ahmed Khan', 'Father', '1980-04-12'], ['Sana Khan', 'Mother', '1983-09-03'], ['Ali Khan', 'Son', '2010-01-22'], ['Ayesha Khan', 'Daughter', '2014-06-15'], ['Rahim Khan', 'Grandfather', '1952-11-08'], ['Zainab Khan', 'Grandmother', '1956-02-27']].map(([name, role, birthday], i) => ({ id: 'm' + i, name, role, birthday, photo: '' })),
    events: [{ id: 'e1', title: 'Family dinner', date: inDays(2), notes: 'At grandparents’ home' }, { id: 'e2', title: 'School parents meeting', date: inDays(6), notes: '10:00 AM' }, { id: 'e3', title: 'Picnic day', date: inDays(14), notes: 'Bring the cricket set' }],
    tasks: [{ id: 't1', title: 'Pay electricity bill', who: 'Ahmed', due: inDays(3), done: false }, { id: 't2', title: 'Water the plants', who: 'Ayesha', due: inDays(1), done: false }],
    shopping: [{ id: 's1', title: 'Milk', qty: '2 litres', done: false }, { id: 's2', title: 'Rice', qty: '5 kg', done: false }],
    expenses: [{ id: 'x1', title: 'Groceries', amount: 18500, category: 'Food', date: inDays(0) }, { id: 'x2', title: 'School fees', amount: 24000, category: 'Education', date: inDays(0) }],
    photos: ['Together at home', 'Weekend outing', 'Family gathering', 'Children at play', 'Special moments'].map((title, i) => ({ id: 'p' + i, title, album: i % 2 ? 'Outings' : 'Home', url: PHOTOS[i] })),
    notes: [{ id: 'n1', title: 'Doctor contact', text: 'Keep the clinic card in the kitchen drawer.' }],
    announcements: [{ id: 'a1', title: 'Friday lunch together', text: 'Everyone please be home by 2 PM.' }],
    activity: ['Welcome to FamilyHub']
  };
}

let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }

function save(message) {
  if (message) db.activity = [message, ...db.activity].slice(0, 6);
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (e) { alert('Your browser could not save this change.'); }
}
