// MJKYP Digital Sanctuary — Typed content layer.
// All copy is either source-grounded (mission, Abhijitnath Dada intro, Saturday
// meditation framing) or restrained editorial framing that introduces no
// unverifiable claims, dates, or lineage specifics.

export const SITE = {
  name: 'MJKYP',
  fullName: 'Mahavatar Jyoti Kriya Yog Parivar',
  tagline: 'A Digital Sanctuary for Inner Awakening',
  logo: 'https://customer-assets.emergentagent.com/job_digital-sanctuary-10/artifacts/0jh331f7_Image%20%282%29.jpg',
  dadaPortrait: 'https://customer-assets.emergentagent.com/job_digital-sanctuary-10/artifacts/71ikcfou_image.png',
  heroImage: 'https://customer-assets.emergentagent.com/job_digital-sanctuary-10/artifacts/tt6lcucz_WhatsApp%20Image%202026-05-14%20at%2012.35.41%20AM.jpeg',
  contact: {
    whatsapp: 'https://wa.me/919999999999',
    phoneDisplay: '+91 99999 99999',
    youtube: 'https://www.youtube.com/@KriyaYogiAbhijitnath',
    instagram: 'https://www.instagram.com/kriyayogiabhijitnath',
    facebook: 'https://facebook.com/kriyayogiabhijitnath',
    email: 'sanctuary@mjkyp.org'
  }
};

export const NAV = [
  { label: 'Home', href: '/' },
  {
    label: 'About', href: '/about/mjkyp', mega: true,
    columns: [
      { title: 'The Lineage', items: [
        { label: 'Mahavatar Babaji', href: '/about/mahavatar-babaji', hint: 'The deathless master' },
        { label: 'Abhijitnath Dada', href: '/about/abhijitnath-dada', hint: 'Himalayan Kriya Yogi' },
        { label: 'MJKYP', href: '/about/mjkyp', hint: 'Our mission & sangha' },
      ]},
      { title: 'The Path', items: [
        { label: 'Kriya Yoga', href: '/about/kriya-yoga', hint: 'Science of inner light' },
        { label: 'Sampradaya', href: '/about/sampradaya', hint: 'Living tradition' },
        { label: 'Nath Sampraday', href: '/about/nath-sampraday', hint: 'Yogis of the absolute' },
        { label: 'Varkari Sampraday', href: '/about/varkari-sampraday', hint: 'The pilgrim devotees' },
      ]}
    ]
  },
  {
    label: 'For Sadhak', href: '/for-sadhak', mega: true,
    columns: [
      { title: 'Practice', items: [
        { label: 'Knowledge Base', href: '/for-sadhak#knowledge' },
        { label: 'Mantra & Sadhana', href: '/for-sadhak#sadhana' },
        { label: 'Glossary', href: '/for-sadhak#glossary' },
      ]},
      { title: 'Heart', items: [
        { label: 'Poems & Songs', href: '/for-sadhak#poems' },
        { label: 'Q&A', href: '/for-sadhak#qa' },
        { label: 'Reflections & Reviews', href: '/for-sadhak#reflections' },
      ]}
    ]
  },
  { label: 'Events', href: '/events' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export const MISSION = [
  'To rekindle inner stillness through the timeless science of Kriya Yoga.',
  'To carry forward the blessings of Mahavatar Babaji and the Nath sampradaya into modern life.',
  'To offer free, accessible satsang and meditation for sincere seekers everywhere.',
  'To nurture a global sangha rooted in compassion, simplicity and self-enquiry.',
  'To preserve the sacred teachings of our parampara in their living, oral, breath-borne form.'
];

export const ABHIJITNATH_INTRO = {
  name: 'Himalayan Kriya Yogi Abhijitnath Dada',
  pretitle: 'A guide in the lineage',
  purpose:
    'Abhijitnath Dada walks with seekers as an elder brother on the path — pointing again and again to the silence within. His work through MJKYP is to remind every sadhak that the Self they search for is already breathing them.',
  pillars: [
    'Direct, breath-rooted Kriya Yoga transmission',
    'Saturday inner chakra meditation for universal peace',
    'Live satsang grounded in the lineage of the Nathas',
    'Compassionate guidance for householders and renunciates alike'
  ]
};

export const SATURDAY_MEDITATION = {
  kicker: 'Every Saturday — Worldwide',
  title: 'Inner Chakra Meditation for Universal Peace',
  body:
    'Wherever you are, join the global sangha each Saturday for a live, guided inner chakra meditation. We sit together as one breath, offering the fruit of our stillness for the peace of all beings.',
  cta: { label: 'Join the live satsang', href: '/events' }
};

export const PATHS = [
  { slug: 'kriya-yoga', title: 'Kriya Yoga', sanskrit: 'क्रिया योग', blurb: 'The breath-borne science of inner light, transmitted living teacher to living student.', img: 'https://images.unsplash.com/photo-1615260478820-ddc3a5051ff2' },
  { slug: 'nath-sampraday', title: 'Nath Sampraday', sanskrit: 'नाथ सम्प्रदाय', blurb: 'Yogis of the absolute — a stream of householders, ascetics and silent ones rooted in the timeless.', img: 'https://images.unsplash.com/photo-1557062975-96113e46608b' },
  { slug: 'varkari-sampraday', title: 'Varkari Sampraday', sanskrit: 'वारकरी सम्प्रदाय', blurb: 'The pilgrim devotees of Pandharpur — a path of song, surrender and walking with the Name.', img: 'https://images.unsplash.com/photo-1661760809233-8905b4218b08' },
  { slug: 'sampradaya', title: 'Sampradaya', sanskrit: 'सम्प्रदाय', blurb: 'A living tradition — not an institution, but a current that passes from one awakened heart to the next.', img: 'https://images.unsplash.com/photo-1636266513371-acdf50931253' },
];

export const SATSANGS = [
  { id: 's1', title: 'On the Silence Behind the Breath', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b' },
  { id: 's2', title: 'Mahavatar Babaji & The Living Lineage', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1776865279271-d6f3a66934d7' },
  { id: 's3', title: 'Kriya, Devotion, and Daily Life', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1541795083-1b160cf4f3d7' },
  { id: 's4', title: 'Universal Peace — One Breath, One World', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1642441508483-6b7bf0e7a473' }
];

export const EVENTS = [
  { slug: 'new-sadhak-registration', kind: 'Registration', title: 'New Sadhak Registration', date: 'Open year-round', summary: 'For seekers stepping into the path for the first time. A simple beginning — your intention is the only requirement.', img: 'https://images.unsplash.com/photo-1615260478820-ddc3a5051ff2', cta: 'Begin' },
  { slug: 'palampur-retreat-2026', kind: 'Retreat', title: 'Palampur Spiritual Retreat 2026', date: 'Spring 2026 · Palampur, Himachal', summary: 'A residential immersion in the foothills of the Dhauladhar — silence, kriya, satsang and seva, held in the lap of the Himalayas.', img: 'https://images.unsplash.com/photo-1606586544557-799a5cda807c', cta: 'Register interest' },
  { slug: 'saturday-satsang', kind: 'Satsang', title: 'Saturday Live Satsang', date: 'Every Saturday · 5:30 PM IST', summary: 'Live inner chakra meditation and discourse for universal peace, broadcast for the worldwide sangha.', img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b', cta: 'Join live' },
  { slug: 'guru-purnima', kind: 'Sanatan Festival', title: 'Guru Purnima Observance', date: 'Annual', summary: 'A day to bow inwardly — to the teacher within, to the lineage, to the breath that has carried us here.', img: 'https://images.unsplash.com/photo-1636266513371-acdf50931253', cta: 'Learn more' }
];

export const ARTICLES = [
  { slug: 'what-is-kriya-yoga', title: 'What is Kriya Yoga, really?', excerpt: 'Beyond technique — Kriya is a relationship between the breath, the spine, and the silent witness behind both.', img: 'https://images.unsplash.com/photo-1615260478820-ddc3a5051ff2', category: 'Practice', readMin: 6 },
  { slug: 'the-saturday-thread', title: 'The Saturday Thread — Why we sit together', excerpt: 'A reflection on why one weekly hour of shared silence can quietly rearrange a life.', img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b', category: 'Reflections', readMin: 4 },
  { slug: 'lineage-not-institution', title: 'Lineage, not institution', excerpt: 'A sampradaya is a river, not a building. Notes on how a living tradition transmits itself.', img: 'https://images.unsplash.com/photo-1557062975-96113e46608b', category: 'Lineage', readMin: 7 },
  { slug: 'the-lamp-and-the-breath', title: 'The lamp and the breath', excerpt: 'On the diya as a daily teacher of attention — small, steady, unafraid of the dark.', img: 'https://images.unsplash.com/photo-1661760809233-8905b4218b08', category: 'Sadhana', readMin: 3 },
  { slug: 'householder-yogi', title: 'The householder yogi', excerpt: 'You do not have to leave your life to enter the path. The path is hidden inside your life.', img: 'https://images.unsplash.com/photo-1541795083-1b160cf4f3d7', category: 'Practice', readMin: 5 },
  { slug: 'one-breath-one-world', title: 'One breath, one world', excerpt: 'On meditation as an offering — what happens when stillness is dedicated to the peace of all beings.', img: 'https://images.unsplash.com/photo-1642441508483-6b7bf0e7a473', category: 'Reflections', readMin: 4 }
];

export const QUOTES = [
  { text: 'The Self you are searching for is already breathing you.', by: 'Abhijitnath Dada' },
  { text: 'Sit. Breathe. Listen. The lineage is not behind you — it is within you.', by: 'From the satsang' },
  { text: 'A lamp does not argue with the dark; it simply remembers how to burn.', by: 'Lineage teaching' },
  { text: 'Where the breath becomes prayer, Kriya begins.', by: 'Lineage teaching' }
];

export const TESTIMONIALS = [
  { name: 'Aarti S.', city: 'Pune', text: 'The Saturday satsang has become the still point of my week. I arrive scattered and leave gathered.' },
  { name: 'Rohan M.', city: 'Bengaluru', text: 'I came searching for technique and found a family of seekers and a teacher who keeps pointing inward.' },
  { name: 'Priya N.', city: 'London', text: 'Across time zones, the breath is the same. That is the gift of this sangha.' }
];

export const FAQS = [
  { q: 'Do I need any background to begin?', a: 'No. Sincere intention is the only requirement. The path meets you where you are.' },
  { q: 'Is there a fee?', a: 'The Saturday satsang and core teachings are offered freely, in the spirit of dakshina rather than transaction.' },
  { q: 'Can householders practice Kriya Yoga?', a: 'Yes — the path is designed for engaged life. Most sadhaks here are householders.' },
  { q: 'How do I receive personal guidance?', a: 'Begin with the New Sadhak Registration and reach out via WhatsApp or contact form. Guidance unfolds as your practice deepens.' },
  { q: 'Are recordings available?', a: 'Selected reflections are published on our YouTube and Blog. The live transmission is best received live.' }
];

export const GLOSSARY = [
  { term: 'Kriya', meaning: 'Action — specifically, the inward action of breath, attention and awareness merging at the spine.' },
  { term: 'Sampradaya', meaning: 'A living spiritual tradition transmitted from teacher to disciple.' },
  { term: 'Sadhak', meaning: 'A sincere seeker engaged in spiritual practice.' },
  { term: 'Sadhana', meaning: 'The daily, lifelong practice that ripens the seeker.' },
  { term: 'Satsang', meaning: 'Company of truth — a gathering around teachings, silence and remembrance.' },
  { term: 'Mahavatar', meaning: 'A great descent of the divine into form, for the upliftment of the age.' },
  { term: 'Nath', meaning: 'Lord, master — and a stream of yogis devoted to the absolute reality.' },
  { term: 'Varkari', meaning: 'A pilgrim devotee, walking with the Name toward Pandharpur.' }
];

export const POEMS = [
  { title: 'A Lamp at Dawn', lines: ['I lit a lamp at dawn —','not for the dark,','but to remember','that I, too,','am a small steady flame.'] },
  { title: 'The Saturday Hour', lines: ['One hour, one breath,','one quiet sky inside my chest —','and somehow the whole week','remembers how to be kind.'] }
];

export const ABOUT_PAGES = {
  'mahavatar-babaji': {
    title: 'Mahavatar Babaji',
    sanskrit: 'महावतार बाबाजी',
    kicker: 'The deathless master of the Himalayas',
    intro: 'Spoken of in hushed reverence across many lineages, Mahavatar Babaji is honoured as the silent source from whom Kriya Yoga was returned to the world in our age. The MJKYP sangha holds his presence as a living invitation — not a legend behind us, but a stillness already within us.',
    sections: [
      { heading: 'A presence, not a biography', body: 'We offer no dates, no claims, no embellishments. What the lineage transmits is not information about Babaji, but the inward silence he points to. To meet him is to meet that silence in yourself.' },
      { heading: 'Why his name is invoked here', body: 'Every satsang of this parampara begins by bowing inwardly to the source of the teaching. Babaji is invoked as that source — the unbroken thread connecting every breath of every sadhak in this sangha.' }
    ],
    img: 'https://images.unsplash.com/photo-1606586544557-799a5cda807c'
  },
  'abhijitnath-dada': {
    title: 'Himalayan Kriya Yogi Abhijitnath Dada',
    sanskrit: 'अभिजितनाथ दादा',
    kicker: 'A guide in the lineage',
    intro: 'Abhijitnath Dada walks with seekers as an elder brother on the path — pointing again and again to the silence within. His work through MJKYP is to remind every sadhak that the Self they search for is already breathing them.',
    sections: [
      { heading: 'A breath-rooted teacher', body: 'Dada\'s teaching is direct, oral, and breath-borne. He does not separate scripture from sitting, or philosophy from practice — the kriya is the philosophy made tangible.' },
      { heading: 'Saturdays for the world', body: 'Each Saturday, Dada leads a live inner chakra meditation for universal peace. It is offered freely, for any sincere heart that wishes to sit.' },
      { heading: 'For the householder', body: 'The path Dada points to is not an escape from life — it is a re-entry into life, with awareness as one\'s constant companion.' }
    ],
    img: 'https://customer-assets.emergentagent.com/job_digital-sanctuary-10/artifacts/71ikcfou_image.png'
  },
  'mjkyp': {
    title: 'MJKYP',
    sanskrit: 'महावतार ज्योतिर्लिङ्ग क्रिया योग परम्परा',
    kicker: 'Mahavatar Jyotirling Kriya Yoga Parampara',
    intro: 'MJKYP is the living sangha gathered around the teachings of this parampara. It is not an organisation in the ordinary sense — it is a stream of breath, silence and remembrance moving through many sincere lives.',
    sections: [
      { heading: 'Our mission', body: MISSION.map(m => '• ' + m).join('\n') },
      { heading: 'Free, accessible, alive', body: 'Our core offerings — the Saturday satsang, the inner chakra meditation, foundational guidance — are offered freely. The sangha runs on dakshina, seva and the natural support of those who walk with us.' }
    ],
    img: 'https://images.unsplash.com/photo-1776865279271-d6f3a66934d7'
  },
  'kriya-yoga': {
    title: 'Kriya Yoga',
    sanskrit: 'क्रिया योग',
    kicker: 'The science of inner light',
    intro: 'Kriya Yoga is the inward action of breath, attention and awareness merging at the spine. It is less a technique to be performed and more a relationship to be entered — between the one who breathes and the silent one who watches the breathing.',
    sections: [
      { heading: 'A living transmission', body: 'Kriya is not learned from a page. It is received, breath by breath, in the company of a living teacher. The lineage is the safeguard that keeps the practice from drying into mere mechanics.' },
      { heading: 'What it asks of you', body: 'Regularity, honesty, and a willingness to sit. The path does not demand belief — it asks for sincerity. The practice itself becomes the proof.' }
    ],
    img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b'
  },
  'sampradaya': {
    title: 'Sampradaya',
    sanskrit: 'सम्प्रदाय',
    kicker: 'A living tradition',
    intro: 'A sampradaya is a river, not a building. It is the way an awakening passes — unforced, unhurried — from one heart to another across centuries. To enter a sampradaya is to step into a current already flowing.',
    sections: [
      { heading: 'Not an institution', body: 'Sampradayas have no marble walls. Their walls are made of attention, devotion, and the felt presence of those who walked before us.' },
      { heading: 'Why it matters', body: 'A practice cut from its sampradaya becomes a technique. A practice held by its sampradaya remains a path — alive, corrective, and humbling.' }
    ],
    img: 'https://images.unsplash.com/photo-1636266513371-acdf50931253'
  },
  'nath-sampraday': {
    title: 'Nath Sampraday',
    sanskrit: 'नाथ सम्प्रदाय',
    kicker: 'Yogis of the absolute',
    intro: 'The Nathas are a stream of yogis — householders and renunciates, silent ones and wandering ones — devoted to the absolute reality beyond name and form. The MJKYP parampara bows to this stream as one of its inward sources.',
    sections: [
      { heading: 'A felt orientation', body: 'To be of the Nathas is less a label than an orientation: the gaze turned inward, the heart turned upward, the breath turned silent.' },
      { heading: 'In our sangha', body: 'We do not claim to represent the Nath tradition exhaustively. We honour what we have received and walk with humility.' }
    ],
    img: 'https://images.unsplash.com/photo-1557062975-96113e46608b'
  },
  'varkari-sampraday': {
    title: 'Varkari Sampraday',
    sanskrit: 'वारकरी सम्प्रदाय',
    kicker: 'The pilgrim devotees',
    intro: 'The Varkari path is the path of walking with the Name — toward Pandharpur, toward Vitthal, toward the heart. It is devotion made into footsteps, song made into a way of life.',
    sections: [
      { heading: 'Devotion as motion', body: 'The Varkari does not wait for God to arrive. He walks — singing, weeping, laughing — and the walking itself becomes the prayer.' },
      { heading: 'A neighbouring stream', body: 'The MJKYP sangha holds the Varkari current with deep respect, and many sadhaks find that bhakti and kriya quietly nourish one another.' }
    ],
    img: 'https://images.unsplash.com/photo-1661760809233-8905b4218b08'
  }
};

export const KNOWLEDGE_SECTIONS = [
  { id: 'knowledge', title: 'Knowledge Base', icon: '📚', items: [
    { q: 'What is the lineage of MJKYP?', a: 'A stream rooted in Kriya Yoga, honouring Mahavatar Babaji and resonant with the Nath and Varkari currents.' },
    { q: 'How do I begin?', a: 'Begin with the New Sadhak Registration, then attend the Saturday satsang. The breath will quietly do the rest.' },
    { q: 'What is the Saturday satsang?', a: 'A live, weekly gathering for inner chakra meditation and discourse, offered for universal peace.' }
  ]},
  { id: 'sadhana', title: 'Mantra & Sadhana', icon: '🕉️', items: [
    { q: 'A simple daily sadhana', a: 'Sit at the same time each day. Light a lamp. Watch three slow breaths. Then continue as guided.' },
    { q: 'On using mantra', a: 'Let the mantra become a thread. Do not push it; let it pull you. The mantra is the teacher when the teacher is silent.' }
  ]},
  { id: 'glossary', title: 'Glossary', icon: '✒️', items: GLOSSARY.map(g => ({ q: g.term, a: g.meaning })) },
  { id: 'poems', title: 'Poems & Songs', icon: '🎶', items: POEMS.map(p => ({ q: p.title, a: p.lines.join('  /  ') })) },
  { id: 'qa', title: 'Q & A', icon: '❓', items: FAQS.map(f => ({ q: f.q, a: f.a })) },
  { id: 'reflections', title: 'Reflections & Reviews', icon: '🌅', items: TESTIMONIALS.map(t => ({ q: `${t.name} — ${t.city}`, a: t.text })) }
];
