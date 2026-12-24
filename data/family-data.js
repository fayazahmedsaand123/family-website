/* =========================================================
   FAMILY DATA FILE  (data/family-data.js)

   This is the ONLY file you need to edit to change names,
   photos, stories and events on the website.
   All names and images here are placeholders.
   Never put phone numbers, addresses, CNIC numbers or any
   private information in this file.
   ========================================================= */

window.FAMILY_DATA = {
  /* Basic family information shown across the website. */
  family: {
    name: "The Heritage Family",
    shortName: "Family Heritage",
    tagline: "Rooted in love, growing through generations.",
    welcome: "Welcome to our family home on the web. This is a place to celebrate our roots, remember our stories and stay close across the miles.",
    builtBy: "Built with love by the family."
  },

  /* Numbers shown in the animated counters on the home page. */
  stats: {
    members: 14,
    generations: 3,
    years: 75
  },

  /* The memory highlighted on the home page. */
  featuredMemory: {
    title: "The First Family Reunion",
    year: 1998,
    text: "One summer afternoon, every branch of the family gathered under the old tree in the garden. There was food, laughter and stories that carried on until the stars came out. That day became the memory we still measure our gatherings by.",
    image: "assets/images/memory.svg"
  },

  /* Every person in the family. All photos are placeholder images. */
  members: [
    {
      id: "m1",
      name: "Member 1",
      relation: "Grandfather",
      generation: 1,
      photo: "assets/images/avatar.svg",
      bio: "The heart of our family, always ready with a story and a warm cup of tea."
    },
    {
      id: "m2",
      name: "Member 2",
      relation: "Grandmother",
      generation: 1,
      photo: "assets/images/avatar.svg",
      bio: "Famous for her recipes, her patience and a home that always felt open."
    },
    {
      id: "m3",
      name: "Member 3",
      relation: "Father",
      generation: 2,
      photo: "assets/images/avatar.svg",
      bio: "Loves gardening and keeps the family traditions alive with quiet care."
    },
    {
      id: "m4",
      name: "Member 4",
      relation: "Mother",
      generation: 2,
      photo: "assets/images/avatar.svg",
      bio: "Brings everyone together with kindness, good food and thoughtful advice."
    },
    {
      id: "m5",
      name: "Member 5",
      relation: "Aunt",
      generation: 2,
      photo: "assets/images/avatar.svg",
      bio: "Known for her laughter and for remembering every birthday in the family."
    },
    {
      id: "m6",
      name: "Member 6",
      relation: "Uncle",
      generation: 2,
      photo: "assets/images/avatar.svg",
      bio: "The family storyteller, with a tale for every photograph in the album."
    },
    {
      id: "m7",
      name: "Member 7",
      relation: "Uncle",
      generation: 2,
      photo: "assets/images/avatar.svg",
      bio: "Enjoys long walks, old songs and teaching the younger ones new skills."
    },
    {
      id: "m8",
      name: "Member 8",
      relation: "Son",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "Curious, energetic and always first to organise a family game."
    },
    {
      id: "m9",
      name: "Member 9",
      relation: "Daughter",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "Loves books, painting and listening to the family's oldest stories."
    },
    {
      id: "m10",
      name: "Member 10",
      relation: "Son",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "A budding photographer who captures every family gathering."
    },
    {
      id: "m11",
      name: "Member 11",
      relation: "Daughter",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "Friendly and caring, she makes sure nobody sits alone at a gathering."
    },
    {
      id: "m12",
      name: "Member 12",
      relation: "Son",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "Mad about cricket and always ready to help in the kitchen."
    },
    {
      id: "m13",
      name: "Member 13",
      relation: "Daughter",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "Creative and cheerful, she designs the cards for every family event."
    },
    {
      id: "m14",
      name: "Member 14",
      relation: "Son",
      generation: 3,
      photo: "assets/images/avatar.svg",
      bio: "The youngest of the family, bringing smiles wherever he goes."
    }
  ],

  /* Family tree groups. Each generation lists member ids from above. */
  tree: [
    { generation: 1, label: "First Generation", members: ["m1", "m2"] },
    { generation: 2, label: "Second Generation", members: ["m3", "m4", "m5", "m6", "m7"] },
    { generation: 3, label: "Third Generation", members: ["m8", "m9", "m10", "m11", "m12", "m13", "m14"] }
  ],

  /* Parent links shown in the family tree popup card ("child" -> "parents"). */
  relationships: [
    { child: "m3", parents: ["m1", "m2"] },
    { child: "m5", parents: ["m1", "m2"] },
    { child: "m7", parents: ["m1", "m2"] },
    { child: "m8", parents: ["m3", "m4"] },
    { child: "m9", parents: ["m3", "m4"] },
    { child: "m10", parents: ["m5", "m6"] },
    { child: "m11", parents: ["m5", "m6"] },
    { child: "m12", parents: ["m5", "m6"] },
    { child: "m13", parents: ["m7"] },
    { child: "m14", parents: ["m7"] }
  ],

  /* Photo gallery items. Categories: Events, Weddings, Eid, Trips. */
  gallery: [
    { id: "g1", title: "Event Photo 1", titleSd: "تقريب جي تصوير 1", category: "Events", image: "assets/images/gallery-1.svg", caption: "A happy gathering at a family event.", captionSd: "خانداني تقريب ۾ هڪ خوشگوار گڏجاڻي." },
    { id: "g2", title: "Event Photo 2", titleSd: "تقريب جي تصوير 2", category: "Events", image: "assets/images/gallery-2.svg", caption: "Smiles and conversation during the event.", captionSd: "تقريب دوران مرڪ ۽ ڳالهيون." },
    { id: "g3", title: "Event Photo 3", titleSd: "تقريب جي تصوير 3", category: "Events", image: "assets/images/gallery-3.svg", caption: "The whole group in one frame.", captionSd: "سڄو گروهه هڪ تصوير ۾." },
    { id: "g4", title: "Wedding Photo 1", titleSd: "شادي جي تصوير 1", category: "Weddings", image: "assets/images/gallery-4.svg", caption: "Flowers and celebration at a family wedding.", captionSd: "خانداني شادي ۾ گل ۽ خوشيون." },
    { id: "g5", title: "Wedding Photo 2", titleSd: "شادي جي تصوير 2", category: "Weddings", image: "assets/images/gallery-5.svg", caption: "A joyful moment from the wedding day.", captionSd: "شادي جي ڏينهن جو هڪ خوشگوار لمحو." },
    { id: "g6", title: "Wedding Photo 3", titleSd: "شادي جي تصوير 3", category: "Weddings", image: "assets/images/gallery-6.svg", caption: "Family members together at the celebration.", captionSd: "تقريب ۾ گڏ خاندان جا فرد." },
    { id: "g7", title: "Eid Photo 1", titleSd: "عيد جي تصوير 1", category: "Eid", image: "assets/images/gallery-7.svg", caption: "Eid morning greetings and sweets.", captionSd: "عيد جي صبح جون مبارڪون ۽ مٺايون." },
    { id: "g8", title: "Eid Photo 2", titleSd: "عيد جي تصوير 2", category: "Eid", image: "assets/images/gallery-8.svg", caption: "The dinner table full of favourite dishes.", captionSd: "پسنديده کاڌن سان ڀريل کاڌي جو ميز." },
    { id: "g9", title: "Eid Photo 3", titleSd: "عيد جي تصوير 3", category: "Eid", image: "assets/images/gallery-9.svg", caption: "Younger members enjoying the Eid gifts.", captionSd: "ننڍڙا فرد عيد جا تحفا وٺندي خوش." },
    { id: "g10", title: "Trip Photo 1", titleSd: "سفر جي تصوير 1", category: "Trips", image: "assets/images/gallery-10.svg", caption: "A scenic stop on a family road trip.", captionSd: "خانداني سفر دوران هڪ خوبصورت جاءِ تي وقفو." },
    { id: "g11", title: "Trip Photo 2", titleSd: "سفر جي تصوير 2", category: "Trips", image: "assets/images/gallery-11.svg", caption: "Laughs on the way to the hills.", captionSd: "جبلن ڏانهن وڃڻ دوران مرڪون." },
    { id: "g12", title: "Trip Photo 3", titleSd: "سفر جي تصوير 3", category: "Trips", image: "assets/images/gallery-12.svg", caption: "The view we still talk about.", captionSd: "اهو منظر جنهن بابت اسين اڃا به ڳالهايون ٿا." }
  ],

  /* Important family events shown on the timeline page. */
  timeline: [
    { year: 1950, title: "The Family Begins", text: "The first generation starts a new chapter in a small home full of hope and hard work." },
    { year: 1975, title: "A Growing Household", text: "The second generation arrives and the house fills with noise, laughter and new traditions." },
    { year: 1998, title: "The First Big Reunion", text: "Every branch of the family gathers for a summer afternoon that becomes a yearly tradition." },
    { year: 2008, title: "A Home of Our Own", text: "A new family home is built with room for everyone and a garden for evening tea." },
    { year: 2018, title: "Seventy Years Together", text: "The family celebrates seventy years of shared history with a grand dinner and a photo album." },
    { year: 2026, title: "Our Website Is Born", text: "The family goes online so that stories, photos and memories can be shared across the miles." }
  ],

  /* Family stories. Each body is a list of paragraphs. */
  stories: [
    {
      id: "s1",
      title: "The Old Tree in the Garden",
      author: "Member 1",
      date: "Summer 1998",
      excerpt: "Every family has a place it returns to. Ours is a tree that has seen three generations grow up in its shade.",
      body: [
        "Every family has a place it returns to. Ours is a tree that has seen three generations grow up in its shade.",
        "In the early days it was just a small sapling planted near the kitchen window. Nobody thought much about it. But as the family grew, so did the tree, and soon its branches became the roof for every summer lunch and evening chat.",
        "Today the youngest members play under it while the oldest tell stories about the days when the house was smaller and the evenings were longer. The tree has become a quiet member of the family, keeping our memories in its shade."
      ]
    },
    {
      id: "s2",
      title: "Recipes That Traveled With Us",
      author: "Member 2",
      date: "Winter 2005",
      excerpt: "Some recipes were never written down. They passed from hand to hand, taste to taste, kitchen to kitchen.",
      body: [
        "Some recipes were never written down. They passed from hand to hand, taste to taste, kitchen to kitchen.",
        "The first Sunday of every month was cooking day. The older generation would gather in the kitchen while the younger ones watched, learned and, of course, tasted everything.",
        "Today those same dishes appear at every gathering. Each one carries the memory of the person who taught it, and the kitchen still smells like home."
      ]
    },
    {
      id: "s3",
      title: "The Long Drive to the Hills",
      author: "Member 6",
      date: "Spring 2014",
      excerpt: "Three cars, a dozen people, and a playlist that everyone pretended to dislike but secretly loved.",
      body: [
        "Three cars, a dozen people, and a playlist that everyone pretended to dislike but secretly loved.",
        "The plan was simple: leave early, reach the hills by lunch and take photos. As with every family trip, nothing went exactly to plan, and that is what made it memorable.",
        "We stopped at every viewpoint, shared snacks, got lost once and laughed about it for years. The photographs from that trip now sit in the middle of our family album."
      ]
    },
    {
      id: "s4",
      title: "A Wedding Full of Songs",
      author: "Member 5",
      date: "Autumn 2019",
      excerpt: "There were flowers, lights and more songs than anyone could count. It was a wedding the whole family helped to build.",
      body: [
        "There were flowers, lights and more songs than anyone could count. It was a wedding the whole family helped to build.",
        "Aunts arranged the decorations, uncles handled the music and the younger cousins practised a dance for weeks. Nobody was a professional, but everyone had a part to play.",
        "What we remember most is not the details but the feeling of the house: crowded, warm and full of joy. That is the kind of celebration our family does best."
      ]
    },
    {
      id: "s5",
      title: "New Year, New Traditions",
      author: "Member 9",
      date: "New Year 2023",
      excerpt: "Every year we add one new tradition and keep one old one. This is the story of the newest one.",
      body: [
        "Every year we add one new tradition and keep one old one. This is the story of the newest one.",
        "It started with a simple idea: leave a handwritten note for the year ahead and open it together the next New Year's Eve. The first notes were short and shy, but they quickly became heartfelt.",
        "Reading those notes aloud has become the part of the evening everyone waits for. It reminds us where we were, how far we have come and how close we still are."
      ]
    },
    {
      id: "s6",
      title: "Letters From Far Away",
      author: "Member 3",
      date: "Spring 2026",
      excerpt: "When some of us moved to distant cities, letters and long phone calls kept the family close.",
      body: [
        "When some of us moved to distant cities, letters and long phone calls kept the family close.",
        "At first the distance felt large. Then the letters began to arrive, filled with everyday news: a new job, a favourite meal, a picture of the view from a window.",
        "Those letters taught us that family is not about being in the same room. It is about making the effort to stay connected, one small message at a time."
      ]
    }
  ],

  /* Upcoming family events. Change the dates when you update the site. */
  events: [
    {
      id: "e1",
      title: "Family Reunion Picnic",
      date: "2027-03-21T10:00:00",
      location: "Family Garden",
      description: "A relaxed picnic for every generation. Bring a dish to share and stories to tell."
    },
    {
      id: "e2",
      title: "Eid Family Dinner",
      date: "2027-04-10T18:00:00",
      location: "Family Home",
      description: "Our traditional Eid dinner with favourite recipes, sweets and evening tea."
    },
    {
      id: "e3",
      title: "Summer Trip to the Hills",
      date: "2027-07-15T08:00:00",
      location: "Hills View Point",
      description: "A two-day trip for the whole family. Sign up with any organiser to join."
    },
    {
      id: "e4",
      title: "Grandparents' Day",
      date: "2027-09-05T12:00:00",
      location: "Family Home",
      description: "A special lunch to honour the first generation and record their stories."
    }
  ]
};
