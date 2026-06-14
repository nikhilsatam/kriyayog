// MJKYP Digital Sanctuary Typed content layer.
// All copy is either source-grounded (mission, Abhijitnath Dada intro, Saturday
// meditation framing) or restrained editorial framing that introduces no
// unverifiable claims, dates, or lineage specifics.

export const SITE = {
  name: 'Himalayan Kriya Yogi Abhijitnath',
  fullName: 'Mahavatar Jyoti Kriya Yog Parivar',
  tagline: 'A Digital Sanctuary for Inner Awakening',
  logo: 'https://customer-assets.emergentagent.com/job_digital-sanctuary-10/artifacts/0jh331f7_Image%20%282%29.jpg',
  dadaPortrait: '/abhijitnath-dada.jpg',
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
    label: 'About', href: '/about/abhijitnath-dada', mega: true,
    columns: [
      { title: 'The Lineage', items: [
        { label: 'Abhijitnath Dada', href: '/about/abhijitnath-dada', hint: 'Himalayan Kriya Yogi' },
        { label: 'Vision', href: '/about/vision', hint: 'Our purpose & mission' },
      ]},
      { title: 'The Path', items: [
        { label: 'Kriya Yoga', href: '/about/kriya-yoga', hint: 'Science of inner light' },
        { label: 'Sampradaya', href: '/about/sampradaya', hint: 'Living tradition' },
      ]}
    ]
  },
  { label: 'For Sadhak', href: '/for-sadhak' },
  { label: 'Events', href: '/events' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export const MISSION = [
  'To channel and spread positive universal energy helping every individual become an instrument of peace, compassion, and healing for the world.',
  'To unite Gyan, Bhakti, and Karma Yoga through Kriya a sacred inner science guiding the seeker toward awakening, purification, and completeness.',
  'To help every seeker experience the divine consciousness within where the breath grows still, the mind becomes silent, and the Self is realized.'
];

export const ABHIJITNATH_INTRO = {
  name: 'Himalayan Kriya Yogi Abhijitnath Dada',
  pretitle: 'A guide in the lineage',
  purpose:
    'Guided by the eternal grace of the Himalayan yogic tradition and blessed by Mahavatar Babaji, Abhijitnath Dada walks the path of inner awakening with a single vision to help humanity rediscover peace, consciousness, and the divine presence that already exists within every being.',
  pillars: [
    'A guiding light for seekers worldwide through Kriya Yoga, Shaktipat initiation, and advanced chakra meditation',
    'A rare union of mysticism and science bridging ancient yogic wisdom with deep knowledge of energy, consciousness, and the human system',
    '160+ Saturday Satsangs dedicated to inner growth, universal peace, and collective well-being touching millions across the world',
    'A path beyond religion and nationality, welcoming every sincere seeker toward higher consciousness and self-realisation'
  ]
};

export const SATURDAY_MEDITATION = {
  kicker: 'Every Saturday Worldwide',
  title: 'Inner Chakra Meditation for Universal Peace',
  body:
    'Wherever you are, join the global sangha each Saturday for a live, guided inner chakra meditation. We sit together as one breath, offering the fruit of our stillness for the peace of all beings.',
  cta: { label: 'Join the live satsang', href: 'https://www.youtube.com/@KriyaYogiAbhijitnath/streams' }
};

export const PATHS = [
  { slug: 'kriya-yoga', title: 'Kriya Yoga', sanskrit: 'क्रिया योग', blurb: 'The breath-borne science of inner light, transmitted living teacher to living student.', img: '/kriya-home.png' },
  { slug: 'sampradaya', title: 'Nath Sampraday', sanskrit: 'नाथ सम्प्रदाय', blurb: 'Yogis of the absolute a stream of householders, ascetics and silent ones rooted in the timeless.', img: '/sampradaya-home.png' },
  { slug: 'varkari-sampraday', title: 'Varkari Sampraday', sanskrit: 'वारकरी सम्प्रदाय', blurb: 'The pilgrim devotees of Pandharpur a path of song, surrender and walking with the Name.', img: 'https://images.unsplash.com/photo-1661760809233-8905b4218b08' },
  { slug: 'sampradaya', title: 'Sampradaya', sanskrit: 'सम्प्रदाय', blurb: 'A living tradition not an institution, but a current that passes from one awakened heart to the next.', img: 'https://images.unsplash.com/photo-1636266513371-acdf50931253' },
];

export const SATSANGS = [
  { id: 's1', title: 'On the Silence Behind the Breath', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b' },
  { id: 's2', title: 'Mahavatar Babaji & The Living Lineage', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1776865279271-d6f3a66934d7' },
  { id: 's3', title: 'Kriya, Devotion, and Daily Life', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1541795083-1b160cf4f3d7' },
  { id: 's4', title: 'Universal Peace One Breath, One World', day: 'Saturday', timing: '5:30 PM IST', img: 'https://images.unsplash.com/photo-1642441508483-6b7bf0e7a473' }
];

export const EVENTS = [
  {
    slug: '150th-satsang',
    kind: 'Satsang',
    title: '150th Satsang',
    date: '7th March 2026 · Panchvati, Nashik',
    location: 'Panchvati, Nashik',
    summary: 'A milestone confluence of world peace, spiritual practice, and environmental service marking 150 Satsangs under the guidance of Himalayan Kriya Yogi Abhijitnath Dada.',
    img: '/event-150th.jpeg',
    banner: '/150th.png',
    cta: 'Learn more',
    sections: [
      {
        heading: 'A Historic Milestone',
        body: 'Under the guidance of MahaAvatar Babaji, Himalayan Kriya Yogi Abhijitnath Dada initiated the Satsang along with the Advanced Chakra Meditation Process nearly four years ago with the aim of world peace. What began with just two participants has now grown to include nearly 2.1 million people.\n\nThis spiritual journey reached a significant milestone with its 150th Satsang on 7th March 2026, organized for the first time at Panchvati, Nashik. The Satsang was celebrated with devotion and enthusiasm, honouring environmental workers and promoting their work in society.'
      },
      {
        heading: 'The Celebration',
        body: 'The program commenced with a lamp lighting ceremony by Nashik\'s Mayor Smt. Himgauri Aher-Adke. Her inspiring address and support for environmental work energized all attendees, and at the children\'s request, a small cake cutting ceremony was done by Abhijitnath Dada along with other guests, making the event even more joyful.\n\nSeveral distinguished guests attended, including Shri Devang Jani, President of Godapremi Seva Samiti; Shri Rajesh Pandit, President of Namami Goda Foundation; Shri Manoj Sathe, the visionary behind Kusumadi Pattern tree plantation initiative; Dr. Vrushineet Saudagar, the first Homeopathic Psychiatrist of North Maharashtra; and many social and environmental activists.\n\nOn this occasion, Dada honored all environmental workers with shawl and coconut. Their dedication and service served as a profound inspiration for all attendees. Dada, along with all the environmentalists, initiated the movement to rejuvenate the Aruna River and Triveni Sangam before Nashik\'s KumbhMela an initiative fully supported by the Mayor.'
      },
      {
        heading: 'Spiritual Teachings',
        body: 'During the Satsang, Abhijitnath Dada explained that working for the environment is not just a social duty but also a deep spiritual sadhana. True world peace is possible only when we maintain peace and purity in the natural systems around us. Drop by drop the ocean fills hence each individual must contribute their small effort toward protecting the environment as a dedicated warrior.\n\nDada also highlighted that while most environmental workers are highly skilled in their work, they need further spiritual empowerment. Therefore, the path from Karma Yoga to Kriya Yoga has also been made available to them.\n\nHe taught that while performing service, one must relinquish the thought of "I did this." When the ego of "I" arises, service becomes binding karma. However, when one feels that God is performing the work through them and they are merely a medium, the act becomes selfless service and true spiritual practice.'
      },
      {
        heading: 'Collective Meditation and Environmental Service',
        body: 'At the end of the program, all participants experienced collective spiritual energy through Omkar chanting and meditation, purifying their aura. Following this, Dada invited all workers and practitioners to join a cleanliness drive at the Godavari Mata the next day.\n\nThe following morning, all participants offered flowers at the Godavari Mata temple and began cleaning Indrakund and Ramakund. Abhijitnath Dada pledged that all people connected with Dada would participate in such service work at least once every month and ensure the cleanliness of the sacred kunds before the upcoming Nashik Kumbh Mela.\n\nThe 150th Satsang was not just a celebration but a true confluence of spiritual practice and service. By the grace of Mahavatar Babaji, this Satsang tradition continues to illuminate the lives of thousands of practitioners with awareness, peace, and spiritual awakening.'
      }
    ]
  },
  {
    slug: 'mahashivratri',
    kind: 'Sanatan Festival',
    title: 'Mahashivratri Mahotsav',
    date: '16th February 2026 · Dhankal Ashram',
    location: 'Shri Gagangiri Maharaj Ashram, Dhankal',
    summary: 'A divine confluence of Shiva consciousness, sadhana, and spiritual energy celebrated with immense devotion under the guidance of Abhijitnath Dada.',
    img: '/event-mahashiv.png',
    banner: '/maha-shiv.png',
    cta: 'Learn more',
    sections: [
      {
        heading: 'The Sacred Night of Shiva',
        body: 'Maha Shivaratri, observed on the 14th night of the dark fortnight in the month of Phalguna, symbolizes the sacred union of Shiva and Parvati and the triumph of light over darkness and ignorance.\n\nWith the blessings of Mahavatar Babaji and under the divine guidance of Abhijitnath Dada, Mahashivratri 2026 was celebrated with immense devotion and spiritual fervour on 16th February 2026 at Shri Gagangiri Maharaj Ashram in Dhankal.'
      },
      {
        heading: 'Satsang and Spiritual Teachings',
        body: 'The sacred celebrations commenced with a deeply enlightening Satsang by Abhijitnath Dada. Through profound yet simple explanations, Dada described the essence of Shivtatva explaining that Shiva is not limited to temples or idols, but exists as divine consciousness within every being. He elaborated on the spiritual significance of Mahashivratri, the story of Samudra Manthan, the union of Shiva and Shakti, and the importance of staying awake and committing to Sadhana during this divine night.\n\nDada also explained that Mahashivratri is an exceptionally powerful night for spiritual practices because cosmic energies and special celestial alignments naturally activate the Sushumna Nadi for longer durations. This makes it easier for seekers to elevate their inner energy and raise their consciousness to higher spiritual states through meditation, mantra chanting, and intense spiritual discipline.'
      },
      {
        heading: 'Sacred Rituals Rudrabhishek and Mahahavan',
        body: 'Following the Satsang, a sacred Rudrabhishek was performed on the Shaligram Shivling and Parad Shivling with great devotion. The Shivlings were ceremonially bathed with Panchamrit while devotees continuously chanted "Om Namah Shivaya" and offered Bel Patra. Rudraksha beads were also purified with Gangajal and rose water, filling the Ashram with divine vibrations, positivity, and spiritual energy.\n\nAt around 2 AM, the Maha Havan commenced one of the most powerful phases of the entire spiritual gathering. Sacred offerings were made into the holy fire while various Beej Mantras, Shabar Mantras, Shiva Vedic Mantras, and divine shlokas were chanted continuously.\n\nIn Sanatan tradition, the Havan Kund is considered the mouth of the divine. During the Mahahavan, devotees experienced as if all negativity, impurities, and inner limitations were being surrendered into the sacred fire and transformed into purity and light.'
      },
      {
        heading: 'Divine Blessings and Shaktipat',
        body: 'After the completion of the Mahahavan, Abhijitnath Dada lovingly blessed each seeker individually by offering energized and spiritually consecrated Rudraksha beads. Dada also performed Shaktipat by touching the Sahasrara Chakra (Crown Chakra) of the devotees, showering them with divine grace and spiritual blessings.\n\nThe atmosphere during those moments became deeply emotional, peaceful, and spiritually charged. Many seekers experienced profound inner silence, positivity, heightened vibrations, and a deep awakening of consciousness.\n\nAs the celebrations concluded, every devotee returned home carrying renewed spiritual strength, divine grace, positivity, and the blessings of Shiva within their hearts. Mahashivratri 2026 became a truly unforgettable night of devotion, surrender, spiritual discipline, and inner transformation a sacred celebration where Shivtatva awakened within every soul.'
      }
    ]
  },
  {
    slug: 'creating-future-leaders',
    kind: 'Workshop',
    title: 'Creating Future Leaders',
    date: '5th February 2026 · Mumbai',
    location: 'Mumbai',
    summary: 'A unique workshop for children aged 5–18, nurturing the next generation of leaders through yoga, spiritual wisdom, and the cultivation of inner strength and human values.',
    img: '/event-CFL.png',
    banner: '/CFL.png',
    cta: 'Learn more',
    sections: [
      {
        heading: 'About the Workshop',
        body: 'The "Creating Future Leaders" workshop was specially organized for children between the ages of 5 and 18 years. Under the divine guidance of MahaAvtar Babaji, and with Himalayan Kriya Yogi Abhijitnath Dada serving as a humble medium, this unique workshop was thoughtfully designed to nurture and develop young minds with the potential to become the leaders, innovators, and visionaries of tomorrow.'
      },
      {
        heading: 'The Core Vision',
        body: 'The core vision behind this initiative is to help children understand that the purpose of life extends far beyond merely earning wealth. While financial success and prosperity are important, true fulfilment comes from inner peace, a healthy body, a balanced mind, strong values, and a compassionate heart.\n\nIn today\'s fast-paced world, children are experiencing mental pressure, lack of concentration, and emotional imbalance at a very young age. Abhijitnath Dada believes that children should be guided not only toward academic and professional excellence but also toward personal growth, emotional resilience, ethical leadership, and spiritual awareness.\n\nThis workshop aims to lay the foundation for a generation that is prosperous, responsible, confident, and deeply connected to human values individuals who can create great achievements in the world while remaining grounded in wisdom, compassion, and inner peace.'
      },
      {
        heading: 'What Children Learned',
        body: 'During the workshop, children were taught various yoga asanas, Surya Namaskar, yoga mudras, and pranayama techniques to help bring balance to both the body and mind. They were also introduced to special hand techniques and exercises designed to improve concentration, activate midbrain activity, and enhance coordination between the mind and body.\n\nAbhijitnath Dada conducted a special Satsang with the children, where he explained the importance of a calm and stable mind in very simple and inspiring words. Dada shared that all successful and renowned individuals in life have faced struggles, challenges, and continuous efforts on their journey. Success is never achieved instantly patience, discipline, and consistent effort are the true keys to achieving greatness.'
      },
      {
        heading: 'Healthy Living and Joyful Activities',
        body: 'Dada also encouraged the children to adopt a healthy lifestyle emphasizing healthy eating habits, sleeping on time, waking up early, and making regular exercise and yoga a part of daily life. He explained how excessive screen time, mobile usage, and video games can negatively affect children\'s energy levels, mental abilities, and concentration. He inspired the children to stay connected with nature, physical activities, and a positive way of living.\n\nTo make the workshop enjoyable and engaging, various fun activities and games were also organized. These activities played an important role in enhancing personality development, self-confidence, teamwork, and concentration. The children participated enthusiastically and joyfully in every activity throughout the workshop.\n\nThe program concluded in a highly motivating atmosphere where Abhijitnath Dada encouraged each child and presented them with participation certificates and medals. "Creating Future Leaders" was not merely a workshop, but a beautiful initiative dedicated to building a generation that is mentally strong, physically healthy, and spiritually balanced.'
      }
    ]
  },
  {
    slug: 'girnar-yatra',
    kind: 'Sacred Yatra',
    title: 'Girnar Yatra',
    date: 'Jan 2026 · Gujarat',
    location: 'Girnar, Gujarat',
    summary: 'A sacred pilgrimage to one of the most powerful spiritual centers of Bharat — where every step is an ascent of consciousness, and the mountain itself becomes the Guru.',
    img: '/event-girnar.png',
    banner: '/girnar.png',
    cta: 'Learn more',
    sections: [
      {
        heading: 'Girnar – The Land of Siddhas and Divine Presence',
        body: 'Among the many sacred pilgrimage sites of Bharat, Girnar holds a unique and extraordinary spiritual significance. Rising majestically from the ancient land of Gujarat, Girnar is not merely a mountain range; it is a living center of divine consciousness, tapasya, yoga, and Guru Shakti. For centuries, sages, siddhas, Nath Yogis, and seekers have regarded Girnar as a sacred gateway where the human soul can reconnect with its higher spiritual nature.\n\nAccording to ancient spiritual traditions, Girnar has been sanctified by the presence of countless enlightened beings. It is deeply associated with Guru Dattatreya, who is revered as the eternal Guru and embodiment of Brahma, Vishnu, and Mahesh. The vibrations of centuries of meditation, austerity, and spiritual practices continue to resonate throughout its sacred peaks.\n\nMany saints have described Girnar as a place where the visible and invisible worlds meet, where sincere seekers can experience profound silence, spiritual energy, and inner transformation.'
      },
      {
        heading: 'The Inner Meaning of the Climb',
        body: 'When a pilgrim begins the ascent of Girnar, the journey appears to be physical. However, the deeper significance lies beyond the body.\n\nEvery step represents overcoming a limitation. Every breath becomes a prayer. Every moment of fatigue becomes an opportunity for surrender.\n\nAs the seeker climbs higher, worldly concerns gradually lose their grip, and the mind naturally turns inward. The mountain teaches patience, determination, humility, and faith.\n\nJust as the Kundalini Shakti rises through the chakras toward higher consciousness, the climb toward the sacred peaks symbolizes the soul\'s upward journey toward divine realization. The true Girnar Yatra is not measured by the number of steps climbed but by the transformation that occurs within the heart.'
      },
      {
        heading: 'Guru Dattatreya and the Eternal Path of Wisdom',
        body: 'The summit associated with Guru Dattatreya holds immense spiritual importance. Guru Dattatreya is regarded as the universal Guru who saw divine wisdom in every aspect of creation. His teachings remind seekers that the entire universe is a spiritual classroom and every experience can become a source of awakening when approached with awareness.\n\nThe presence of Guru Dattatreya at Girnar continues to inspire seekers toward self-discipline, meditation, devotion, and selfless service. For many pilgrims, reaching the sacred peak is not the end of the journey but the beginning of a deeper relationship with their own inner consciousness.'
      },
      {
        heading: 'Girnar and the Nath Tradition',
        body: 'Within the Nath Sampradaya, Girnar occupies a revered place due to its connection with Guru Dattatreya and the lineage of Siddha Yogis. The Nath path teaches that true spirituality is not confined to external rituals but is realized through direct experience, disciplined sadhana, Guru devotion, and inner awakening.\n\nMany Nath Yogis have performed intense tapasya in the caves, forests, and sacred spaces surrounding Girnar. Their spiritual presence continues to inspire seekers who approach the mountain with sincerity and reverence. The sacred vibration of "Alakh Niranjan" and the spirit of "Aadesh" remind pilgrims that the ultimate goal is the realization of the divine consciousness already present within.'
      },
      {
        heading: 'The Spiritual Benefits of Girnar Yatra',
        body: 'The Girnar Yatra offers benefits that extend far beyond the physical journey:\n\n• It strengthens faith and determination.\n• It purifies the mind through devotion and discipline.\n• It inspires humility and surrender before the Divine.\n• It awakens gratitude and self-reflection.\n• It helps seekers disconnect from worldly distractions and reconnect with their inner self.\n• It creates an opportunity to experience the presence of Guru Consciousness and Divine Grace.\n\nWhen performed with devotion, awareness, and a pure heart, the pilgrimage becomes a powerful form of meditation in motion.'
      },
      {
        heading: 'The Message of Girnar for Modern Humanity',
        body: 'In today\'s fast-paced world, people often search for peace in external achievements while forgetting the vast reservoir of peace that exists within. Girnar teaches us to pause, breathe, and reconnect with our true nature.\n\nThe mountain reminds us that spiritual growth requires effort, patience, and perseverance, just as every summit is reached one step at a time. Its message is timeless: Rise above fear. Rise above ego. Rise above limitation. Awaken the divine consciousness within.\n\nThe true destination of the Girnar Yatra is not the peak of the mountain, but the awakening of the soul. May the blessings of Guru Dattatreya, the Siddhas, and the sacred Nath lineage guide every seeker toward inner peace, self-realization, and universal welfare.\n\nOm Anand Om.'
      }
    ]
  },
  {
    slug: 'himachal-yatra',
    kind: 'Sacred Yatra',
    title: 'Himachal Yatra',
    date: 'May 2025 · Palampur',
    location: 'Mahavatar Babaji Meditation Center, Palampur',
    summary: 'A sacred Himalayan pilgrimage nestled amidst the serene mountains of Palampur — a powerful environment of meditation, satsang, Kriya Diksha, and inner transformation under the guidance of Abhijitnath Dada.',
    img: '/event-himachal.png',
    banner: '/himachal.png',
    cta: 'Learn more',
    sections: [
      {
        heading: 'A Journey Beyond Tourism',
        body: 'The Himalayas have always been revered as the abode of sages, yogis, and divine consciousness. For thousands of years, seekers have travelled to these sacred mountains in search of peace, wisdom, and spiritual awakening. Yet the true purpose of a Himalayan pilgrimage is not merely to witness the beauty of nature but to discover the divine presence that exists within.\n\nThe Himalayan Inner Peace Yatra organized under the guidance of Abhijitnath Dada is a sacred opportunity for seekers to step away from the noise of daily life and immerse themselves in a powerful environment of meditation, discipline, self-reflection, and spiritual transformation.\n\nThis is not a holiday. This is not a sightseeing tour. This is a spiritual pilgrimage. Every moment of the journey is designed to help the seeker move inward. Surrounded by the purity of the Himalayas, one gradually becomes free from the distractions of modern life and reconnects with the natural rhythm of the soul.'
      },
      {
        heading: 'Living the Ashram Life',
        body: 'One of the most transformative aspects of the Yatra is the opportunity to live according to the principles of an authentic spiritual ashram. Nestled amidst the serene mountains near Palampur, the Mahavatar Babaji Meditation Center serves as a spiritually energized space where seekers dedicate themselves to sadhana, satsang, yoga, and inner awakening.\n\nThe discipline of silence, simplicity, respect for nature, and mindful living creates an environment where the mind naturally becomes calm and focused. Seekers are encouraged to reduce unnecessary conversations, avoid distractions, and remain fully present throughout the spiritual journey.\n\nIn silence, the seeker begins to hear the voice of the inner self. In simplicity, the seeker discovers contentment. In discipline, the seeker experiences freedom.'
      },
      {
        heading: 'Meditation, Havan, and Sushma Yoga',
        body: 'The day begins in the early morning hours with meditation, a time traditionally regarded as highly conducive for spiritual practices. During meditation, the seeker gradually withdraws attention from the external world and turns awareness inward.\n\nAlongside meditation, the sacred practice of Havan plays an important role in the daily routine. As the flames rise upward, the seeker is reminded of the soul\'s aspiration to rise toward higher consciousness.\n\nThe Himalayan Yatra also includes the practice of Sushma Yoga and Sun Yoga — disciplines that help harmonize the body, breath, mind, and consciousness. Sun Yoga (Surya Sadhana) is a sacred practice received through Babaji\'s lineage, helping seekers experience the interconnectedness of all existence and move toward inner peace and universal harmony.'
      },
      {
        heading: 'The Transformative Power of Satsang',
        body: 'A significant portion of the Yatra is dedicated to Satsang under the guidance of Abhijitnath Dada. Throughout history, saints and realized masters have emphasized the importance of Satsang as a means of purifying the mind and awakening higher understanding.\n\nDuring Satsang, seekers are exposed to teachings that inspire self-reflection, spiritual discipline, compassion, and inner growth. Questions about life, spirituality, karma, consciousness, and self-realization are explored in a sacred atmosphere of learning and contemplation.\n\nThe company of truth gradually transforms the direction of one\'s life. When the mind receives noble thoughts repeatedly, negativity begins to dissolve and inner clarity emerges.'
      },
      {
        heading: 'Kriya Diksha – A Sacred Milestone',
        body: 'For many seekers, one of the most profound experiences of the Himalayan Yatra is Kriya Diksha. Kriya Diksha is not merely the learning of a technique. It is a sacred spiritual initiation that marks the beginning of a deeper relationship between the seeker, the Guru Parampara, and the path of self-realization.\n\nThe Kriya Yoga tradition teaches that through conscious regulation of breath, awareness, and pranic energy, the seeker gradually awakens higher states of consciousness. Receiving Kriya Diksha in the spiritually charged atmosphere of the Himalayas becomes a deeply transformative experience that often leaves a lasting impact on the seeker\'s spiritual journey.'
      },
      {
        heading: 'The Message of the Himalayas',
        body: 'The greatest teaching of the Himalayas is simplicity. The mountains do not compete. The rivers do not rush. Nature remains established in its own divine rhythm.\n\nThe Himalayan Inner Peace Yatra invites every seeker to rediscover this forgotten harmony within themselves. When meditation deepens, when the breath becomes conscious, when the mind becomes silent, and when the heart opens to divine grace, a profound transformation begins to take place.\n\nThe true purpose of the Yatra is not simply to visit the Himalayas. The true purpose is to awaken the Himalaya within — to rise above fear, above ego, above limitation, and to realize the divine consciousness that has always existed within the soul.\n\nMay the blessings of Mahavatar Babaji, the Himalayan Siddhas, the Guru Parampara, and the Divine Consciousness guide every seeker toward peace, self-realization, and universal welfare.\n\nOm Anand Om.'
      }
    ]
  }
];

export const ARTICLES = [
  { slug: 'what-is-kriya-yoga', title: 'What is Kriya Yoga, really?', excerpt: 'Beyond technique Kriya is a relationship between the breath, the spine, and the silent witness behind both.', img: 'https://images.unsplash.com/photo-1615260478820-ddc3a5051ff2', category: 'Practice', readMin: 6 },
  { slug: 'the-saturday-thread', title: 'The Saturday Thread Why we sit together', excerpt: 'A reflection on why one weekly hour of shared silence can quietly rearrange a life.', img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b', category: 'Reflections', readMin: 4 },
  { slug: 'lineage-not-institution', title: 'Lineage, not institution', excerpt: 'A sampradaya is a river, not a building. Notes on how a living tradition transmits itself.', img: 'https://images.unsplash.com/photo-1557062975-96113e46608b', category: 'Lineage', readMin: 7 },
  { slug: 'the-lamp-and-the-breath', title: 'The lamp and the breath', excerpt: 'On the diya as a daily teacher of attention small, steady, unafraid of the dark.', img: 'https://images.unsplash.com/photo-1661760809233-8905b4218b08', category: 'Sadhana', readMin: 3 },
  { slug: 'householder-yogi', title: 'The householder yogi', excerpt: 'You do not have to leave your life to enter the path. The path is hidden inside your life.', img: 'https://images.unsplash.com/photo-1541795083-1b160cf4f3d7', category: 'Practice', readMin: 5 },
  { slug: 'one-breath-one-world', title: 'One breath, one world', excerpt: 'On meditation as an offering what happens when stillness is dedicated to the peace of all beings.', img: 'https://images.unsplash.com/photo-1642441508483-6b7bf0e7a473', category: 'Reflections', readMin: 4 }
];

export const QUOTES = [
  { text: 'What has passed was a part of destiny. It is wiser to focus on shaping the present and taking positive steps toward the future.', by: 'Abhijitnath Dada' },
  { text: 'Taking time for yourself is essential for maintaining mental peace, staying energized, and reconnecting with your inner self. It is not selfishness; rather, it is a conscious way to recharge, restore balance, and nurture your overall well-being.', by: 'Abhijitnath Dada' },
  { text: 'Meditation is the foundation of life, but true spirituality lies in using the energy gained from it for the welfare of the world and in performing one\'s daily duties with awareness and compassion.', by: 'Abhijitnath Dada' },
  { text: 'Life often begins with the pursuit of pleasure and attraction, but as experience and maturity grow, we gradually realize that lasting peace can only be attained by understanding the truth and living it in our daily lives.', by: 'Abhijitnath Dada' },
  { text: 'When you dive within yourself, you realize that the peace and happiness you were searching for outside have always existed within you.', by: 'Abhijitnath Dada' }
];

export const TESTIMONIALS = [
  { name: 'Veena Sukerkar', city: 'Mumbai', text: 'Gurudev, I also perform the special sadhanas you give us on specific occasions. Because of this, my stream of thoughts has reduced, I have started gaining a little control over my anger, and I feel peace in my mind! Thank you very much for the guidance and graceful blessings received through Babaji and your satsangs.' },
  { name: 'Prajakta', city: 'Mumbai', text: 'Thank you very much to Abhijitnath Dada for the Saturday satsang. I am currently at the beginner level of my sadhana, and this spiritual journey started quite unexpectedly. A brief conversation with Dada has made me feel calm and positive from within. Thank you for your guidance and blessings.' },
  { name: 'Swati', city: 'Mumbai', text: 'Dada, the prayer you have given is extremely powerful. Reciting it daily feels like it has brought a significant transformation in my life. Thank you very much and my deepest gratitude to you for sharing this prayer with all of us.' }
];

export const FAQS = [
  { q: 'Do I need any background to begin?', a: 'No. Sincere intention is the only requirement. The path meets you where you are.' },
  { q: 'Is there a fee?', a: 'The Saturday satsang and core teachings are offered freely, in the spirit of dakshina rather than transaction.' },
  { q: 'Can householders practice Kriya Yoga?', a: 'Yes the path is designed for engaged life. Most sadhaks here are householders.' },
  { q: 'How do I receive personal guidance?', a: 'Begin with the New Sadhak Registration and reach out via WhatsApp or contact form. Guidance unfolds as your practice deepens.' },
  { q: 'Are recordings available?', a: 'Selected reflections are published on our YouTube and Blog. The live transmission is best received live.' }
];

export const GLOSSARY = [
  { term: 'Kriya', meaning: 'Action specifically, the inward action of breath, attention and awareness merging at the spine.' },
  { term: 'Sampradaya', meaning: 'A living spiritual tradition transmitted from teacher to disciple.' },
  { term: 'Sadhak', meaning: 'A sincere seeker engaged in spiritual practice.' },
  { term: 'Sadhana', meaning: 'The daily, lifelong practice that ripens the seeker.' },
  { term: 'Satsang', meaning: 'Company of truth a gathering around teachings, silence and remembrance.' },
  { term: 'Mahavatar', meaning: 'A great descent of the divine into form, for the upliftment of the age.' },
  { term: 'Nath', meaning: 'Lord, master and a stream of yogis devoted to the absolute reality.' },
  { term: 'Varkari', meaning: 'A pilgrim devotee, walking with the Name toward Pandharpur.' }
];

export const POEMS = [
  { title: 'A Lamp at Dawn', lines: ['I lit a lamp at dawn','not for the dark,','but to remember','that I, too,','am a small steady flame.'] },
  { title: 'The Saturday Hour', lines: ['One hour, one breath,','one quiet sky inside my chest','and somehow the whole week','remembers how to be kind.'] }
];

export const ABOUT_PAGES = {
  'vision': {
    title: 'Vision & Purpose',
    sanskrit: 'दृष्टि',
    kicker: 'Awakening Inner Peace · Elevating Human Consciousness · Spreading Universal Harmony',
    portrait: '/vision.png',
    intro: 'The vision of Himalayan Kriya Yogi Abhijitnath Dada is rooted in the timeless understanding that true transformation in the world begins with transformation within the individual. Through Kriya Yoga, meditation, satsang, and spiritual awareness, the mission is to awaken humanity to higher consciousness, inner peace, and universal harmony.',
    sections: [
      {
        heading: 'To Channel and Spread Positive Universal Energy',
        body: 'The universe is filled with divine consciousness and subtle positive energy. Through spiritual practices such as meditation, Kriya Yoga, satsang, havan, and sacred rituals, the purpose is to help individuals connect with this higher cosmic energy and become instruments for spreading peace, compassion, healing, and positivity throughout the world.'
      },
      {
        heading: 'To Help Every Individual Experience Peace and Joy',
        body: 'Modern life has distanced humanity from inner stillness. Most people remain trapped either in the regrets of the past or the anxieties of the future, rarely experiencing the peace of the present moment.\n\nThe path of spirituality and Kriya Yoga helps individuals return to the present, the only space where true peace, happiness, clarity, and inner fulfillment can be experienced. The mission is to guide seekers toward a life of emotional balance, awareness, and lasting joy.'
      },
      {
        heading: 'To Build Strong and Conscious Human Beings',
        body: 'In a time where negativity, stress, emotional instability, and disconnection continue to rise, humanity needs individuals who are inwardly strong, compassionate, and spiritually grounded.\n\nThe purpose is to nurture personalities capable of facing life\'s challenges with stability, patience, awareness, and inner strength. Spirituality is not an escape from life. It is the foundation that enables a person to remain centered amidst every situation.'
      },
      {
        heading: 'To Unite the Paths of Knowledge, Devotion, and Action',
        body: 'True spiritual evolution happens when wisdom, devotion, and conscious action become one.\n\nThe path of Kriya Yoga beautifully integrates:\n• Gyan Yoga: the path of higher knowledge and awareness\n• Bhakti Yoga: the path of devotion and surrender\n• Karma Yoga: the path of selfless and conscious action\n\nKriya Yoga is the sacred union of these paths, a profound inner science that guides the seeker toward spiritual awakening, inner purification, and ultimate completeness.'
      },
      {
        heading: 'To Help Seekers Experience the Divine Consciousness Within',
        body: 'The highest purpose of spiritual practice is not to search for the Divine outside, but to awaken the Divine presence within.\n\nThrough Kriya Yoga and advanced meditative practices, the breath gradually becomes calm, the mind becomes silent, and deeper dimensions of consciousness begin to unfold. In the stillness beyond thought and breath, seekers begin to experience the Guru Tattva the supreme consciousness residing within themselves.\n\nThe ultimate vision is to help humanity move closer to this direct inner experience of truth, peace, and divine realization.'
      }
    ],
    img: 'https://images.unsplash.com/photo-1776865279271-d6f3a66934d7'
  },
  'mahavatar-babaji': {
    title: 'Mahavatar Babaji',
    sanskrit: 'महावतार बाबाजी',
    kicker: 'The deathless master of the Himalayas',
    intro: 'Spoken of in hushed reverence across many lineages, Mahavatar Babaji is honoured as the silent source from whom Kriya Yoga was returned to the world in our age. The MJKYP sangha holds his presence as a living invitation not a legend behind us, but a stillness already within us.',
    sections: [
      { heading: 'A presence, not a biography', body: 'We offer no dates, no claims, no embellishments. What the lineage transmits is not information about Babaji, but the inward silence he points to. To meet him is to meet that silence in yourself.' },
      { heading: 'Why his name is invoked here', body: 'Every satsang of this parampara begins by bowing inwardly to the source of the teaching. Babaji is invoked as that source the unbroken thread connecting every breath of every sadhak in this sangha.' }
    ],
    img: 'https://images.unsplash.com/photo-1606586544557-799a5cda807c'
  },
  'abhijitnath-dada': {
    title: 'Himalayan Kriya Yogi Abhijitnath Dada',
    sanskrit: 'अभिजितनाथ दादा',
    kicker: 'Himalayan Kriya Yogi · MJKYP',
    portrait: '/abhijitnath-dada.jpg',
    intro: 'There are moments in life when a seeker begins to feel that true peace cannot be found in the outer world alone. Beyond the noise of everyday life, beyond success, struggle, and uncertainty, a deeper calling begins to awaken within the call to reconnect with one\'s true self.',
    sections: [
      {
        heading: 'A Guiding Light in the Himalayan Tradition',
        body: 'Guided by the eternal grace of the Himalayan yogic tradition and the sacred Guru lineages of the Datta Sampradaya and Nath Sampradaya, Abhijitnath Dada walks the path of inner awakening with a single vision to help humanity rediscover peace, consciousness, and the divine presence that already exists within every being.\n\nBlessed by the grace of Mahavatar Babaji, he has become a guiding light for thousands of seekers across the world through Kriya Yoga, Satsang, Shaktipat initiation, chakra meditation, and profound spiritual guidance. His presence bridges the ancient wisdom of the Himalayas with the needs of modern life making spirituality not an escape from the world, but a way to live within it with awareness, balance, and joy.'
      },
      {
        heading: 'Where Mysticism Meets Science',
        body: 'What makes his work truly unique is the rare union of mysticism and science. Alongside his spiritual journey, Abhijitnath Dada is a renowned Meridian Scientist with deep knowledge of the human body, energy systems, chakras, consciousness, and the subtle flow of pranic energy.\n\nThrough this understanding, he presents ancient yogic sciences with remarkable clarity and depth helping modern seekers experience spirituality not merely as belief, but as direct inner transformation.'
      },
      {
        heading: '160+ Saturday Satsangs for Universal Peace',
        body: 'For over four years, Abhijitnath Dada has selflessly conducted weekly Saturday Satsangs, completing more than 160 sessions dedicated to inner growth, higher awareness, and collective well-being.\n\nThese sacred gatherings filled with wisdom, advanced inner chakra meditations, and prayers for Universal Peace have touched the lives of millions, helping people navigate emotional struggles, mental stress, personal challenges, and spiritual emptiness with renewed strength, hope, and inner peace.\n\nAt the heart of his teachings lies a simple yet profound truth: "True world peace can arise only when peace awakens within the individual."'
      },
      {
        heading: 'A Path for Every Sincere Seeker',
        body: 'His path transcends religion, nationality, and ideology welcoming every sincere seeker who wishes to experience higher consciousness, self-realisation, and the timeless bliss of the soul.\n\nThrough the Universe Peace Process and his continued spiritual work, Abhijitnath Dada inspires seekers to move beyond fear, confusion, and limitation, and enter a life of deeper awareness, compassion, purpose, and inner fulfillment.\n\nToday, a growing global community continues to walk this sacred journey under his guidance a journey inward, toward silence, truth, awakening, and the realisation of one\'s highest potential.\n\nOm Anand Om'
      }
    ],
    img: 'https://customer-assets.emergentagent.com/job_digital-sanctuary-10/artifacts/71ikcfou_image.png'
  },
  'mjkyp': {
    title: 'MJKYP',
    sanskrit: 'महावतार ज्योतिर्लिङ्ग क्रिया योग परम्परा',
    kicker: 'Mahavatar Jyotirling Kriya Yoga Parampara',
    intro: 'MJKYP is the living sangha gathered around the teachings of this parampara. It is not an organisation in the ordinary sense it is a stream of breath, silence and remembrance moving through many sincere lives.',
    sections: [
      { heading: 'Our mission', body: MISSION.map(m => '• ' + m).join('\n') },
      { heading: 'Free, accessible, alive', body: 'Our core offerings the Saturday satsang, the inner chakra meditation, foundational guidance are offered freely. The sangha runs on dakshina, seva and the natural support of those who walk with us.' }
    ],
    img: 'https://images.unsplash.com/photo-1776865279271-d6f3a66934d7'
  },
  'kriya-yoga': {
    title: 'Kriya Yoga',
    sanskrit: 'क्रिया योग',
    kicker: 'The Divine Science of Self-Awakening · Pranic Consciousness · Union with the Supreme',
    portrait: '/kriya-yog.jpg',
    intro: 'Human life is not limited only to the body, thoughts, and emotions. Within every individual exists a divine consciousness, a subtle energy, and an inner spiritual light known in the Sanatan yogic tradition as Prana Shakti. Kriya Yoga is the complete spiritual discipline that harmonizes body, mind, prana, and consciousness the royal path from outer chaos to inner divine peace.',
    sections: [
      {
        heading: 'What is Kriya Yoga?',
        body: 'Kriya Yoga is an ancient yogic science in which breath, pranic energy, meditation, mantra, mudras, and the subtle flow of consciousness are regulated to elevate the seeker to higher spiritual states.\n\nThis practice is primarily based on awakening the subtle energy centers the chakras located within the spinal column. Through Kriya Yoga, pranic energy is consciously directed to elevate awareness from the Muladhara Chakra to the Sahasrara Chakra.\n\nThis sacred yogic tradition was reintroduced to humanity by Yogiraj Shyama Charan Lahiri, who received this divine knowledge from Mahavatar Babaji.'
      },
      {
        heading: 'Kriya Yoga and Kundalini Awakening',
        body: 'The primary purpose of Kriya Yoga is not merely mental relaxation, but the awakening of the dormant Kundalini Shakti within the seeker.\n\nUnder the guidance of a Guru, when a seeker practices pranayama, meditation, bandhas, mudras, and mantra sadhana, the subtle inner energy awakens and begins ascending through the chakras towards the Sahasrara. This process becomes the foundation of expanded consciousness and self-realization.\n\nBoth Tantra and Kriya Yoga are connected to this divine awakening of energy. While Tantra broadly represents the science of harmonizing energy and consciousness, Kriya Yoga is considered a highly subtle, scientific, and powerful spiritual practice within the same sacred tradition.'
      },
      {
        heading: 'The Mystery of Breath, Prana and Consciousness',
        body: 'Breathing is not merely a biological process for survival. According to yogic philosophy, with every breath we absorb not only oxygen but also Pranic Energy. This prana governs the body, mind, and consciousness.\n\nWhen the mind becomes restless, the breath becomes fast and unbalanced. When the breath becomes slow and aware, the mind naturally begins to calm down.\n\nKriya Yoga works by subtly regulating this flow of breath. Through deep, slow, and conscious breathing, the mind becomes stable, stress reduces, and the inner energy gradually comes into balance.'
      },
      {
        heading: 'The Path to Freedom from Karmic Bondage',
        body: 'According to Sanatan philosophy, every thought, word, and action creates a subtle impression known as karma. These karmas influence a person\'s life, circumstances, and mental tendencies.\n\nKriya Yoga is regarded as a highly effective spiritual practice for weakening karmic bondage. It generates an intense flow of pranic energy within the subtle body, gradually dissolving old karmic impressions.\n\nWhen a seeker learns to perform actions without attachment to results, new karmic bondage ceases to form, and the soul slowly moves toward liberation from the cycle of birth and death.'
      },
      {
        heading: 'Kriya Yoga and Naam Jap',
        body: 'In Indian spirituality, both Naam Jap (mantra chanting) and Kriya Yoga are considered highly powerful spiritual practices. Naam Jap is the path of devotion and love, while Kriya Yoga is the path of scientific control over energy and consciousness. When both are practiced together, the spiritual journey becomes profoundly deep and transformative.\n\nIn Kriya Yoga, a mantra is not merely a word but becomes a living vibration connected with breath and pranic energy. Mental repetition of the mantra calms the mind, purifies consciousness, and leads the seeker into a state of inner silence.'
      },
      {
        heading: 'The Royal Path to Self-Realization',
        body: 'The experience of the soul becomes possible only when the mind is calm, steady, and inwardly focused. A restless mind remains entangled in the external world, while a still mind begins to experience inner consciousness.\n\nKriya Yoga establishes the seeker in the present moment, reduces ego, develops witness consciousness, turns the senses inward, and ultimately guides one toward Samadhi and self-realization.\n\nThis sacred practice allows a person to experience their true nature an immortal soul.'
      },
      {
        heading: 'The Importance of the Guru',
        body: 'Kriya Yoga is an extremely subtle and powerful spiritual discipline. It is not sufficient to learn it merely through books or the internet. The guidance of an experienced, realized, and living Guru is essential the Guru safely and systematically guides the seeker according to their spiritual energy and inner state. In the yogic tradition, the Guru is not merely a teacher but a guide for the awakening of consciousness.\n\nKriya Yoga is not just a technique of meditation, but a complete spiritual science that connects human life with divinity. It leads the seeker from worldly restlessness toward inner peace, balance, and self-realization.\n\nWhen the breath becomes conscious, prana becomes balanced, and the mind becomes silent, the seeker begins to experience the divine consciousness within. This is the essence of Kriya Yoga "To know oneself, awaken consciousness, and unite with the Supreme."'
      }
    ],
    img: 'https://images.unsplash.com/photo-1607551848581-7ee851bf978b'
  },
  'sampradaya': {
    title: 'Sampradaya',
    sanskrit: 'सम्प्रदाय',
    kicker: 'The Divine Tradition of Guru Parampara, Yoga, and Universal Welfare',
    portrait: '/sampradaya.png',
    intro: 'Among the ancient spiritual traditions of India, the Nath Sampradaya is regarded as one of the most mystical, powerful, and experience-based yogic traditions. It is not merely a sect, but a living path of self-awakening, yoga, tantra, guru devotion, and the welfare of humanity. Originating from Adiyogi Lord Shiva revered as "Adinath" this divine wisdom was transmitted through Guru Dattatreya, Matsyendranath, Guru Gorakhnath, and the lineage of the Navnath Yogis and the eighty-four Siddhas.',
    sections: [
      {
        heading: 'The Divine Guru-Disciple Tradition',
        body: 'In the Nath Sampradaya, the Guru holds the highest position not merely a teacher, but the living embodiment of Shiva consciousness. True Nath sadhana cannot begin without Guru initiation. Through yoga, hatha yoga, kriya yoga, kundalini science, and subtle tantric practices, the Guru transforms the disciple internally.\n\nShaktipat initiation holds special importance in Nath Yoga, where the Guru transmits spiritual energy, consciousness, and the power of tapasya into the disciple. This initiation may occur through touch, sight, or sacred mantras. The Guru pays special attention to the disciple\'s discipline, conduct, surrender, and inner purity.\n\nThe foundation of this tradition is not external rituals, but direct spiritual experience. Nath Yogis remain detached from worldly illusion and stay established in self-discipline, sadhana, and the remembrance of "Alakh Niranjan."'
      },
      {
        heading: '"Aadesh" – The Union of Soul and Supreme Consciousness',
        body: 'In the Nath tradition, the word "Aadesh" is considered extremely sacred. When two Nath Yogis or practitioners meet, they greet each other by saying "Aadesh." This is not merely a greeting, but a remembrance of the unity between the individual soul and the Supreme Consciousness.\n\nWhen spoken by the Guru, "Aadesh" symbolizes divine instruction and grace. When spoken by the disciple, it represents complete surrender, service, and readiness to receive the Guru\'s guidance. This sacred exchange connects the disciple to the Guru\'s spiritual power and tapasya.\n\nIn Nath practices, chants such as "Om Namo Aadesh Guruji Ko Aadesh…" are used to awaken Guru Shakti and generate spiritual vibrations within the seeker a tradition that remains especially alive within the Nath lineage of Guru Gorakhnath.'
      },
      {
        heading: 'The Navnath Yogis and the Eighty-Four Siddhas',
        body: 'The Guru lineage of the Nath Sampradaya flowed from Guru Dattatreya through Matsyendranath, Gorakhnath, Jalandharnath, Kanifnath, Gahininath, Bhartriharinath, Revannath, Nagnath, Charpatnath, and many other Siddha Yogis. Through yoga, hatha yoga, and tantric practices, the Navnath Yogis and the eighty-four Siddhas attained extraordinary spiritual accomplishments and worked tirelessly for the welfare of humanity.\n\nIn this tradition, spiritual authority is determined not by age, but by spiritual practice and inner maturity. The story of Saint Muktai and Siddha Yogi Changdev is a beautiful example where Muktai dissolved Changdev\'s ego through her divine wisdom and spiritual consciousness, guiding him toward truth.'
      },
      {
        heading: 'A Universal Spiritual Path Beyond Discrimination',
        body: 'The Nath Sampradaya does not believe in divisions based on caste, religion, language, or social status. It views all humanity as manifestations of the same divine consciousness. Here, a seeker is not identified by outer appearance, but by spiritual discipline, surrender, and inner purity.\n\nThe lives of Nath Yogis have always been dedicated to universal welfare, world peace, and spiritual awakening. Their sadhana is not only for personal liberation, but for the upliftment of the entire creation.'
      },
      {
        heading: 'Abhijitnath Dada and the Nath Tradition in the Modern Era',
        body: 'Even today, the same divine consciousness of the Nath tradition continues to flow through activities dedicated to human welfare and world peace. Himalayan Kriyayogi Abhijitnath Dada carries forward this sacred Nath lineage through sadhana, kriya yoga, and the awakening of human consciousness through positive cosmic energy.\n\nHis path is the path of love, service, spiritual practice, and universal consciousness a path where there is no place for discrimination based on religion, caste, language, or any external identity. His mission is to connect every individual with their inner divinity and spread peace, balance, and spiritual awakening throughout the world.\n\nThe ultimate goal of the Nath tradition is the realization of the "Anahat Naad," the awakening of the Sushumna Nadi, and the union of the soul with the Supreme Consciousness a journey made possible only through Guru\'s grace, surrender, and continuous spiritual practice.'
      }
    ],
    img: 'https://images.unsplash.com/photo-1636266513371-acdf50931253'
  },
  'nath-sampraday': {
    title: 'Sampraday',
    sanskrit: 'सम्प्रदाय',
    kicker: 'Yogis of the absolute',
    intro: 'The Nathas are a stream of yogis householders and renunciates, silent ones and wandering ones devoted to the absolute reality beyond name and form. The MJKYP parampara bows to this stream as one of its inward sources.',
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
    intro: 'The Varkari path is the path of walking with the Name toward Pandharpur, toward Vitthal, toward the heart. It is devotion made into footsteps, song made into a way of life.',
    sections: [
      { heading: 'Devotion as motion', body: 'The Varkari does not wait for God to arrive. He walks singing, weeping, laughing and the walking itself becomes the prayer.' },
      { heading: 'A neighbouring stream', body: 'The MJKYP sangha holds the Varkari current with deep respect, and many sadhaks find that bhakti and kriya quietly nourish one another.' }
    ],
    img: 'https://images.unsplash.com/photo-1661760809233-8905b4218b08'
  }
};

export const KNOWLEDGE_SECTIONS = [
  { id: 'knowledge', title: 'Knowledge Base', items: [
    { q: 'What is the lineage of MJKYP?', a: 'A stream rooted in Kriya Yoga, honouring Mahavatar Babaji and resonant with the Nath and Varkari currents.' },
    { q: 'How do I begin?', a: 'Begin with the New Sadhak Registration, then attend the Saturday satsang. The breath will quietly do the rest.' },
    { q: 'What is the Saturday satsang?', a: 'A live, weekly gathering for inner chakra meditation and discourse, offered for universal peace.' }
  ]},
  { id: 'sadhana', title: 'Mantra & Sadhana', items: [
    { q: 'A simple daily sadhana', a: 'Sit at the same time each day. Light a lamp. Watch three slow breaths. Then continue as guided.' },
    { q: 'On using mantra', a: 'Let the mantra become a thread. Do not push it; let it pull you. The mantra is the teacher when the teacher is silent.' }
  ]},
  { id: 'glossary', title: 'Glossary', items: GLOSSARY.map(g => ({ q: g.term, a: g.meaning })) },
  { id: 'poems', title: 'Poems & Songs', items: POEMS.map(p => ({ q: p.title, a: p.lines.join('  /  ') })) },
  { id: 'qa', title: 'Q & A', items: FAQS.map(f => ({ q: f.q, a: f.a })) },
  { id: 'reflections', title: 'Reflections & Reviews', items: TESTIMONIALS.map(t => ({ q: `${t.name} ${t.city}`, a: t.text })) }
];
