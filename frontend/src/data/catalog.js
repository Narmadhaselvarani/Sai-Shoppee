export const CATEGORIES = [
  { name: 'All', icon: '🕉️', count: 16 },
  { name: 'God & Goddess Statues', icon: '🪔', count: 3 },
  { name: 'Statue Dresses', icon: '👘', count: 2 },
  { name: 'Incense & Dhoops', icon: '🌿', count: 3 },
  { name: 'Diyas & Lamps', icon: '🔥', count: 2 },
  { name: 'Devotional Books', icon: '📖', count: 2 },
  { name: 'Devotional Gifts', icon: '🎁', count: 2 },
  { name: 'Household Items', icon: '🔔', count: 2 }
];

export const PRODUCTS = [
  {
    id: 'sai-statue-brass',
    name: 'Antique Brass Shirdi Sai Baba Statue',
    category: 'God & Goddess Statues',
    oldPrice: 2950,
    price: 2499,
    rating: 5.0,
    featured: true,
    accent: '#d96b14',
    icon: '🙏',
    specs: 'Height: 8 inches • Pure Antique-Finish Solid Brass',
    description:
      'Finely sculpted Shirdi Sai Baba idol in traditional antique brass finish. Ideal for home altars, meditation corners, and auspicious New Year housewarming gifts.'
  },
  {
    id: 'lakshmi-ganesh-idol',
    name: 'Lakshmi & Ganesh Sacred Idol Pair',
    category: 'God & Goddess Statues',
    oldPrice: 3699,
    price: 3150,
    rating: 4.9,
    featured: true,
    accent: '#c89b3c',
    icon: '🐘',
    specs: 'Height: 6.5 inches • Handcrafted Brass with Gold Polish',
    description:
      'A serene pair of Goddess Lakshmi and Lord Ganesha idols designed with intricate traditional detailing to bring prosperity and grace to your puja room.'
  },
  {
    id: 'balaji-brass-murti',
    name: 'Tirupati Balaji Temple Brass Murti',
    category: 'God & Goddess Statues',
    oldPrice: 3200,
    price: 2720,
    rating: 4.8,
    featured: false,
    accent: '#8b2435',
    icon: '🛕',
    specs: 'Height: 7.5 inches • South Indian Temple Craftsmanship',
    description:
      'Sacred Lord Venkateswara idol finished in rich temple bronze-gold polish with ornate prabhavali arch.'
  },
  {
    id: 'silk-vastra-set',
    name: 'Zari Embroidered Silk Statue Vastra Set',
    category: 'Statue Dresses',
    oldPrice: 820,
    price: 699,
    rating: 4.9,
    featured: true,
    accent: '#6b1d2f',
    icon: '👘',
    specs: 'Fits: 6–10 inch Idols • Banarasi Silk Blend & Gold Zari',
    description:
      'Rich maroon and antique gold embroidered poshak tailored for God and Goddess statues. Includes matching mukut and patka accent.'
  },
  {
    id: 'sai-velvet-shawl',
    name: 'Royal Saffron & Gold Sai Baba Shawl',
    category: 'Statue Dresses',
    oldPrice: 650,
    price: 549,
    rating: 4.8,
    featured: false,
    accent: '#d96b14',
    icon: '🧣',
    specs: 'Fits: 8–12 inch Sai Baba Statues • Soft Velvet & Zari Border',
    description:
      'Hand-finished saffron devotional shawl with golden temple border crafted especially for Sai Baba idols.'
  },
  {
    id: 'brass-lotus-diya',
    name: 'Traditional Brass Lotus Akhand Diya',
    category: 'Diyas & Lamps',
    oldPrice: 1050,
    price: 899,
    rating: 4.9,
    featured: true,
    accent: '#f29f24',
    icon: '🪔',
    specs: 'Height: 5 inches • Heavy-Gauge Solid Brass',
    description:
      'Classic lotus-inspired brass oil lamp crafted for steady, warm illumination during daily aarti, Fridays, and New Year prayers.'
  },
  {
    id: 'kerala-nilavilakku',
    name: 'Standing Brass Nilavilakku Temple Lamp',
    category: 'Diyas & Lamps',
    oldPrice: 2250,
    price: 1890,
    rating: 4.9,
    featured: true,
    accent: '#c89b3c',
    icon: '🔥',
    specs: 'Height: 11 inches • 5-Wick Traditional Standing Lamp',
    description:
      'Authentic Kerala-style standing brass lamp with five wick grooves, bringing auspicious temple radiance to your home.'
  },
  {
    id: 'sandalwood-agarbatti',
    name: 'Mysore Sandalwood & Rose Agarbatti',
    category: 'Incense & Dhoops',
    oldPrice: 330,
    price: 280,
    rating: 4.8,
    featured: true,
    accent: '#1a6b5c',
    icon: '🌿',
    specs: 'Pack of 120 Sticks • Charcoal-Free Natural Masala Blend',
    description:
      'Hand-rolled temple incense infused with pure sandalwood oil, rose petals, and natural resins for a calming, sacred aroma.'
  },
  {
    id: 'sambrani-dhoop-cups',
    name: 'Pure Loban & Sambrani Dhoop Cups',
    category: 'Incense & Dhoops',
    oldPrice: 400,
    price: 340,
    rating: 4.7,
    featured: false,
    accent: '#8b2435',
    icon: '💨',
    specs: 'Box of 24 Cups • Includes Brass Holding Plate',
    description:
      'Ready-to-light herbal sambrani cups made with cow dung, loban, and camphor to purify your home atmosphere.'
  },
  {
    id: 'dasangam-dhoop-cones',
    name: 'Temple Dasangam Herbal Dhoop Cones',
    category: 'Incense & Dhoops',
    oldPrice: 290,
    price: 245,
    rating: 4.8,
    featured: false,
    accent: '#1a6b5c',
    icon: '✨',
    specs: 'Jar of 60 Cones • Ten Sacred Botanical Herbs',
    description:
      'Traditional ten-herb dasangam dhoop cones crafted for serene morning and evening temple-like fragrance.'
  },
  {
    id: 'sai-satcharitra-book',
    name: 'Sri Sai Satcharitra (Gold-Foil Edition)',
    category: 'Devotional Books',
    oldPrice: 650,
    price: 550,
    rating: 5.0,
    featured: true,
    accent: '#6b1d2f',
    icon: '📖',
    specs: 'Hardbound • Large Readable Print • Silk Ribbon Marker',
    description:
      'Sacred life stories and teachings of Shirdi Sai Baba presented in an heirloom hardbound edition with gold-foil lettering.'
  },
  {
    id: 'bhagavad-gita-edition',
    name: 'Srimad Bhagavad Gita (Velvet Sleeve)',
    category: 'Devotional Books',
    oldPrice: 780,
    price: 660,
    rating: 4.9,
    featured: false,
    accent: '#c89b3c',
    icon: '📜',
    specs: 'Hardbound • Sanskrit Verses with Clear Commentary',
    description:
      'Illustrated sacred Bhagavad Gita edition presented with a velvet protective sleeve, ideal for daily reading and gifting.'
  },
  {
    id: 'newyear-gift-hamper',
    name: 'New Year Auspicious Puja Gift Box',
    category: 'Devotional Gifts',
    oldPrice: 1750,
    price: 1450,
    rating: 4.9,
    featured: true,
    accent: '#d96b14',
    icon: '🎁',
    specs: 'Includes Brass Diya, Incense, Kumkum-Haldi Bowls & Gift Box',
    description:
      'Thoughtfully curated luxury devotional gift hamper ideal for New Year blessings, housewarmings, weddings, and festive milestones.'
  },
  {
    id: 'brass-kalash-gift',
    name: 'Festive Brass Kalash & Return Gift Set',
    category: 'Devotional Gifts',
    oldPrice: 1150,
    price: 975,
    rating: 4.8,
    featured: false,
    accent: '#c89b3c',
    icon: '🏺',
    specs: 'Pure Brass Kalash • Velvet Gift Pouch Included',
    description:
      'Auspicious brass kalash gift set packaged in traditional maroon and gold for family celebrations and spiritual occasions.'
  },
  {
    id: 'brass-puja-thali',
    name: 'Engraved Brass Puja Thali & Bell Set',
    category: 'Household Items',
    oldPrice: 1520,
    price: 1290,
    rating: 4.9,
    featured: true,
    accent: '#f29f24',
    icon: '🔔',
    specs: 'Diameter: 10 inches • 6-Piece Complete Puja Set',
    description:
      'Complete daily worship household set featuring an engraved brass thali, temple bell (ghanti), kalash, katori bowls, and agarbatti stand.'
  },
  {
    id: 'brass-camphor-aarti',
    name: 'Handcrafted Brass Camphor Aarti Holder',
    category: 'Household Items',
    oldPrice: 540,
    price: 460,
    rating: 4.7,
    featured: false,
    accent: '#6b1d2f',
    icon: '🕯️',
    specs: 'Length: 7 inches • Insulated Brass Handle',
    description:
      'Sturdy traditional brass karpoora aarti spoon crafted for safe, comfortable daily evening aarti at home.'
  }
];

export const DEVOTIONAL_THOUGHTS = [
  {
    quote: '“Why fear when I am here? Cast all your burdens on Me and be at peace.”',
    author: '— Shirdi Sai Baba (Shraddha & Saburi)'
  },
  {
    quote: '“Faith and Patience (Shraddha & Saburi) are the two luminous lamps that guide every soul.”',
    author: '— Sri Sai Satcharitra'
  },
  {
    quote: '“Perform your duty with a serene heart, offering every action to the Divine.”',
    author: '— Srimad Bhagavad Gita'
  },
  {
    quote: '“When you light a diya in your home, let gratitude and kindness shine within your heart.”',
    author: '— Daily Devotional Wisdom'
  },
  {
    quote: '“See the Divine in every being; serve with love and speak with gentle truth.”',
    author: '— Shirdi Sai Baba'
  },
  {
    quote: '“Peace begins the moment we surrender worry to prayer and trust in divine timing.”',
    author: '— Sacred Morning Thought'
  }
];

export const DAILY_PANCHANGAM = {
  tithi: 'Shukla Paksha Panchami',
  nakshatra: 'Rohini (Auspicious for new beginnings)',
  rahukaal: '01:30 PM – 03:00 PM',
  abhijitMuhurat: '11:52 AM – 12:40 PM',
  godOfTheDay: 'Shirdi Sai Baba & Lord Dakshinamurthy',
  mantra: 'Om Sai Namo Namah • Sri Sai Namo Namah'
};

export const UPCOMING_FESTIVALS = [
  { date: 'Jan 14', name: 'Makar Sankranti / Pongal', note: 'Harvest & Surya Puja' },
  { date: 'Jan 23', name: 'Vasant Panchami', note: 'Saraswati Puja & Knowledge' },
  { date: 'Feb 15', name: 'Maha Shivaratri', note: 'Night-long Shiva Worship' },
  { date: 'Mar 04', name: 'Holi / Phalguna Purnima', note: 'Festival of Colors & Joy' }
];

export const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Lakshmi Narayanan',
    city: 'Chennai',
    rating: 5,
    product: 'Antique Brass Shirdi Sai Baba Statue',
    comment: 'The detailing on the Sai Baba murti is extraordinary. Packaging was very safe and arrived before Thursday.'
  },
  {
    id: 2,
    name: 'Ananya Deshmukh',
    city: 'Pune',
    rating: 5,
    product: 'Zari Embroidered Silk Statue Vastra Set',
    comment: 'Rich zari work and perfect fit for our home mandir. Truly feels like temple-grade craftsmanship.'
  },
  {
    id: 3,
    name: 'Raghavendra Rao',
    city: 'Hyderabad',
    rating: 5,
    product: 'Mysore Sandalwood & Rose Agarbatti',
    comment: 'Pure, soothing fragrance without any harsh smoke. Our entire home feels peaceful during morning aarti.'
  }
];
