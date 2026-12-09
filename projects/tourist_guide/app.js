/**
 * SAFAR NASHIK - Official Tourist Guide & AI Travel Assistant
 * Data & Assets extracted directly from Tourist Guide.apk
 */

const NASHIK_SPOTS = [
  // --- SPIRITUAL & TEMPLES ---
  {
    id: 'trimbakeshwar',
    name: 'Trimbakeshwar Temple',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Pilgrimage',
    badge: '12th Jyotirlinga',
    image: 'images/trimbak.jpg',
    rating: 4.9,
    reviews: 12500,
    address: 'Trimbak, Maharashtra 422212 (30 km from Nashik City)',
    desc: 'One of the 12 sacred Jyotirlingas in India, located at the source of the holy Godavari River at the foot of Brahmagiri Hill. Built by Peshwa Balaji Baji Rao, it features a unique three-faced lingam representing Lord Brahma, Lord Vishnu, and Lord Shiva.',
    hours: '5:30 AM – 9:00 PM',
    websiteUrl: 'https://www.trimbakeshwar.org/',
    gallery: ['images/trimbak.jpg', 'images/kalaram.jpg', 'images/ramkund.jpg', 'images/muktidham.jpg'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Trimbakeshwar+Temple+Nashik',
    lat: 19.9322,
    lng: 73.5298
  },
  {
    id: 'ramkund',
    name: 'Ramkund & Godavari Ghats',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Pilgrimage',
    badge: 'Sacred Bathing Ghat',
    image: 'images/ramkund.jpg',
    rating: 4.8,
    reviews: 8900,
    address: 'Panchavati, River Godavari Bank, Nashik, Maharashtra 422003',
    desc: 'The holiest dip spot in the Godavari River, where Lord Rama, Sita, and Lakshmana took baths during their exile. It is the epicenter of the grand Kumbh Mela held every 12 years.',
    hours: 'Open 24 Hours',
    websiteUrl: 'https://nashik.gov.in/tourist-place/ramkund/',
    gallery: ['images/ramkund.jpg', 'images/kalaram.jpg', 'images/trimbak.jpg', 'images/some.jpg'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ramkund+Nashik',
    lat: 20.0064,
    lng: 73.7925
  },
  {
    id: 'kalaram',
    name: 'Kalaram Mandir',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Pilgrimage',
    badge: 'Historic Heritage Temple',
    image: 'images/kalaram.jpg',
    rating: 4.8,
    reviews: 6400,
    address: 'Panchavati, Nashik, Maharashtra 422003',
    desc: 'An ancient black-stone temple dedicated to Lord Rama, constructed in 1788 by Sardar Rangarao Odhekar. The temple houses a rare 2-foot black sand statue of Lord Rama, Sita, and Lakshmana.',
    hours: '5:00 AM – 10:00 PM',
    websiteUrl: 'https://nashik.gov.in/tourist-place/kalaram-temple/',
    gallery: ['images/kalaram.jpg', 'images/ramkund.jpg', 'images/muktidham.jpg', 'images/trimbak.jpg'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kalaram+Mandir+Nashik',
    lat: 20.0078,
    lng: 73.7946
  },
  {
    id: 'muktidham',
    name: 'Muktidham Temple',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Pilgrimage',
    badge: 'Marble Architecture',
    image: 'images/muktidham.jpg',
    rating: 4.7,
    reviews: 5200,
    address: 'Nashik Road, Nashik, Maharashtra 422101',
    desc: 'A magnificent pure white Rajasthani marble temple complex housing exact replicas of all 12 Jyotirlingas in India. The walls are inscribed with all 18 chapters of the holy Bhagavad Gita.',
    hours: '6:00 AM – 8:00 PM',
    websiteUrl: 'https://nashik.gov.in/tourist-place/muktidham-temple/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Muktidham+Temple+Nashik',
    lat: 19.9542,
    lng: 73.8340
  },
  {
    id: 'someshwar',
    name: 'Someshwar Temple & Waterfall',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Nature',
    badge: 'Shiva Shrine & Falls',
    image: 'images/some.jpg',
    rating: 4.6,
    reviews: 4300,
    address: 'Gangapur-Satpur Link Rd, Near Someshwar, Nashik 422007',
    desc: 'A serene ancient Shiva temple located on the banks of Godavari, surrounded by lush green foliage and the scenic Someshwar (Dudhsagar) Waterfall, popular for peaceful evening walks.',
    hours: '6:00 AM – 8:30 PM',
    websiteUrl: 'https://nashik.gov.in/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Someshwar+Temple+Nashik',
    lat: 20.0248,
    lng: 73.7450
  },

  // --- WINERIES & VINEYARDS ---
  {
    id: 'sula',
    name: 'Sula Vineyards',
    category: 'winery',
    categoryLabel: 'Winery & Resort',
    badge: 'Wine Capital Pioneer',
    image: 'images/sula.jpg',
    rating: 4.9,
    reviews: 15400,
    address: 'Govardhan Shivar, Gangapur-Savargaon Rd, Nashik, Maharashtra 422222',
    desc: 'India’s premier winery and vineyard destination spread across rolling green hills. Offers guided vineyard tours, wine tasting rooms, luxury vineyard resort stays (The Source), Italian & Indian dining, and hosts the world-famous SulaFest.',
    hours: '11:00 AM – 11:00 PM',
    websiteUrl: 'https://sulavineyards.com/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sula+Vineyards+Nashik',
    lat: 20.0061,
    lng: 73.6881
  },

  // --- HERITAGE & CAVES ---
  {
    id: 'pandavleni',
    name: 'Pandavleni Caves',
    category: 'heritage',
    categoryLabel: 'Heritage & Archaeology',
    badge: '1st Century BCE Caves',
    image: 'images/pandavleni.jpg',
    rating: 4.7,
    reviews: 7800,
    address: 'Pathardi Phata, Mumbai-Agra Road, Ambad, Nashik 422010',
    desc: 'A group of 24 rock-cut Hinayana Buddhist caves carved into Trivashmi Hill between 1st Century BCE and 3rd Century CE. Features intricate viharas, chaityas, ancient Brahmi inscriptions, and panoramic city views.',
    hours: '8:00 AM – 6:00 PM',
    websiteUrl: 'https://nashik.gov.in/tourist-place/pandavleni-caves/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pandavleni+Caves+Nashik',
    lat: 19.9430,
    lng: 73.7483
  },
  {
    id: 'coin-museum',
    name: 'Coin Museum (INRES)',
    category: 'heritage',
    categoryLabel: 'Museum & Research',
    badge: 'Asia Numismatics',
    image: 'images/coin.jpg',
    rating: 4.5,
    reviews: 2100,
    address: 'INRES Campus, Anjaneri, Mumbai-Agra Road, Nashik 422213',
    desc: 'The premier Numismatic study center in Asia established by the Indian Institute of Research in Numismatic Studies. Preserves centuries of Indian currency evolution, ancient coins, dies, and historical molds.',
    hours: '9:30 AM – 1:00 PM, 2:00 PM – 5:00 PM',
    websiteUrl: 'https://www.coinmuseum.in/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Coin+Museum+Nashik',
    lat: 19.9435,
    lng: 73.7470
  },

  // --- NATURE & TREKS ---
  {
    id: 'harihar-fort',
    name: 'Harihar Fort (Harishgad)',
    category: 'nature',
    categoryLabel: 'Rock Cut Staircase Trek',
    badge: '3,676 Ft (1,120 m)',
    image: 'images/harihar.png',
    rating: 4.9,
    reviews: 14200,
    address: 'Nirguidpada / Harshewadi, Trimbakeshwar Region, Nashik 422212 (40 km from Nashik)',
    desc: 'World-renowned for its thrilling near-vertical 80-degree rock-cut stone staircases carved directly into a triangular prism cliff face. Offers breathtaking panoramas of the Western Ghats & Vaitarna reservoir.',
    hours: '6:00 AM – 6:00 PM',
    gallery: ['images/harihar.png', 'images/kalsubai.png', 'images/sandhan.png', 'images/ramshej.png'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Harihar+Fort+Nashik',
    lat: 19.9042,
    lng: 73.4735
  },
  {
    id: 'tringalwadi-fort',
    name: 'Tringalwadi Fort',
    category: 'nature',
    categoryLabel: 'Monsoon Lake & Cave Trek',
    badge: '3,000 Ft (914 m)',
    image: 'images/anjineri.jpg',
    rating: 4.7,
    reviews: 4100,
    address: 'Tringalwadi Village, Near Igatpuri, Nashik 422403 (50 km from Nashik)',
    desc: 'Historic hill fort situated near Igatpuri featuring ancient rock-cut Pandav-style caves, a large lake, a unique carved entrance gate shaped like a turban, and sweeping views of Talegaon dam.',
    hours: '6:00 AM – 6:00 PM',
    gallery: ['images/anjineri.jpg', 'images/harihar.png', 'images/sandhan.png'],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tringalwadi+Fort+Igatpuri+Nashik',
    lat: 19.6890,
    lng: 73.5780
  },
  {
    id: 'amk-forts',
    name: 'Alang-Madan-Kulang (AMK) Forts',
    category: 'nature',
    categoryLabel: 'Toughest Sahyadri Trek',
    badge: '4,850 Ft (1,478 m)',
    image: 'images/hero_destination.png',
    rating: 4.9,
    reviews: 6800,
    address: 'Ambewadi / Kulangwadi, Igatpuri-Kalsubai Region, Nashik District',
    desc: 'The legendary ultimate challenge in Sahyadri trekking! A trio of massive rock fortresses: Alang (4,850 ft), Madan (4,842 ft), and Kulang (4,753 ft), featuring vertical rock climbing, technical rappelling, ancient water cisterns, and cave shelters.',
    hours: 'Open for overnight guided multi-day expeditions',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Alang+Madan+Kulang+Forts+Nashik',
    lat: 19.5833,
    lng: 73.6500
  },
  {
    id: 'kalsubai-peak',
    name: 'Kalsubai Peak (Highest in Maharashtra)',
    category: 'nature',
    categoryLabel: 'Highest Peak in Maharashtra',
    badge: '5,400 Ft (1,646 m)',
    image: 'images/kalsubai.png',
    rating: 4.9,
    reviews: 19500,
    address: 'Bari Village, Akole-Igatpuri Region, Nashik District Border (60 km from Nashik)',
    desc: 'The undisputed Highest Peak in Maharashtra ("Everest of Maharashtra") standing proud at 5,400 ft. Features secure steel ladders along steep rock cliffs, lush cloud cover, sunrise panoramas, and the Kalsubai Devi temple at the summit.',
    hours: 'Open 24 Hours (Popular for night sunrise treks)',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kalsubai+Peak+Bari',
    lat: 19.6008,
    lng: 73.7093
  },
  {
    id: 'anjaneri',
    name: 'Anjaneri Hills Trek',
    category: 'nature',
    categoryLabel: 'Trekking & Pilgrimage',
    badge: '4,265 Ft (1,300 m)',
    image: 'images/anjineri.jpg',
    rating: 4.8,
    reviews: 5600,
    address: 'Anjaneri Fort Trail, Trimbak Road, Nashik 422213 (20 km from Nashik)',
    desc: 'Sacred mountain peak (4,265 ft) revered as the birthplace of Lord Hanuman. Features scenic trekking trails passing through ancient Jain caves, serene high-altitude footprint-shaped lake, and monsoon waterfalls.',
    hours: '5:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Anjaneri+Hill+Nashik',
    lat: 19.9238,
    lng: 73.5701
  },
  {
    id: 'sandhan-valley',
    name: 'Sandhan Valley ("Valley of Shadows")',
    category: 'nature',
    categoryLabel: 'Water Carved Canyon & Rappelling',
    badge: '200 Ft Canyon (60 m)',
    image: 'images/sandhan.png',
    rating: 4.9,
    reviews: 11800,
    address: 'Samrad Village, Bhandardara-Igatpuri Region, Nashik District',
    desc: 'A spectacular 200 ft deep rock-cut canyon gorge carved by water over millions of years where sunlight barely touches the valley floor. Famous for water wading, rock climbing, and cliff rappelling adventure.',
    hours: '6:00 AM – 5:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sandhan+Valley+Samrad',
    lat: 19.5398,
    lng: 73.7015
  },
  {
    id: 'hatgad-fort',
    name: 'Hatgad Fort',
    category: 'nature',
    categoryLabel: 'Saputara Border Fort Trek',
    badge: '3,600 Ft (1,100 m)',
    image: 'images/hero_destination.png',
    rating: 4.6,
    reviews: 2800,
    address: 'Hatgad Village, Surgana-Saputara Border, Nashik District (70 km from Nashik)',
    desc: 'A historic Maratha fort situated at 3,600 ft near Saputara hill station. Features ancient rock-cut steps, Ganga-Jamuna water tanks, grain storehouses, and panoramic views of the Surgana valley.',
    hours: '7:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hatgad+Fort+Saputara',
    lat: 20.5510,
    lng: 73.7480
  },
  {
    id: 'brahmagiri-hills',
    name: 'Brahmagiri Hills',
    category: 'nature',
    categoryLabel: 'Spiritual River Source Trek',
    badge: '4,248 Ft (1,295 m)',
    image: 'images/trimbak.jpg',
    rating: 4.8,
    reviews: 8400,
    address: 'Brahmagiri Mountain Trail, Trimbakeshwar, Nashik 422212 (30 km from Nashik)',
    desc: 'Sacred 4,248 ft mountain hill towering above Trimbakeshwar. Revered as the origin place of River Godavari, featuring 750 stone steps carved into steep rock cliffs leading to the origin shrine of Sage Gautama.',
    hours: '6:00 AM – 5:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Brahmagiri+Hills+Trimbakeshwar',
    lat: 19.9310,
    lng: 73.5250
  },
  {
    id: 'mora-fort',
    name: 'Mora Fort',
    category: 'nature',
    categoryLabel: 'Baglan Range Fort Trek',
    badge: '3,800 Ft (1,158 m)',
    image: 'images/anjineri.jpg',
    rating: 4.5,
    reviews: 1900,
    address: 'Baglan Region, Near Salher & Mulher Forts, Nashik District (110 km from Nashik)',
    desc: 'A twin hill fort in the Baglan mountain range standing at 3,800 ft. Features sharp rock pinnacles, ancient cisterns, water tanks, and rugged off-beat Sahyadri trekking terrain.',
    hours: '6:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mora+Fort+Baglan+Nashik',
    lat: 20.7600,
    lng: 73.9800
  },
  {
    id: 'ramshej-fort',
    name: 'Ramshej Fort',
    category: 'nature',
    categoryLabel: 'Historic Maratha Defense Fort',
    badge: '3,273 Ft (997 m)',
    image: 'images/ramshej.png',
    rating: 4.7,
    reviews: 4900,
    address: 'Ashewadi Village, Peth Road, Nashik 422003 (14 km north of Nashik City)',
    desc: 'Famous historic fort at 3,273 ft where a small Maratha garrison held off Mughal forces for 5.5 years under Chhatrapati Sambhaji Maharaj. Features Lord Rama temple, cliffside trails, and water tanks.',
    hours: '6:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ramshej+Fort+Nashik',
    lat: 20.0920,
    lng: 73.7810
  },
  {
    id: 'kavnai-fort',
    name: 'Kavnai Fort',
    category: 'nature',
    categoryLabel: 'Igatpuri Hill Fort Trek',
    badge: '2,500 Ft (762 m)',
    image: 'images/anjineri.jpg',
    rating: 4.6,
    reviews: 2300,
    address: 'Kavnai Village, Near Ghoti-Igatpuri, Nashik 422402 (45 km from Nashik)',
    desc: 'Scenic hill fort at 2,500 ft located near Kapildhara Ashram. Features a metal ladder climb through a narrow rock chimney entrance, water ponds, and ancient Jain cave sculptures.',
    hours: '6:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kavnai+Fort+Igatpuri',
    lat: 19.7120,
    lng: 73.6210
  },
  {
    id: 'chaulher-fort',
    name: 'Chaulher Fort (Chaulheri)',
    category: 'nature',
    categoryLabel: 'Satana Baglan Fort Trek',
    badge: '3,700 Ft (1,128 m)',
    image: 'images/hero_destination.png',
    rating: 4.5,
    reviews: 1600,
    address: 'Chaulher Village, Satana-Baglan Region, Nashik District (95 km from Nashik)',
    desc: 'Imposing mountain fort standing at 3,700 ft in northern Baglan region. Offers historic bastion ruins, underground grain stores, rock-cut water tanks, and panoramic views of the Selbari range.',
    hours: '6:00 AM – 6:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chaulher+Fort+Satana+Nashik',
    lat: 20.6500,
    lng: 74.0200
  },
  {
    id: 'gangapur-dam',
    name: 'Gangapur Dam & Backwaters',
    category: 'nature',
    categoryLabel: 'Dam & Water Sports',
    badge: 'Sunset & Backwaters',
    image: 'images/ganga.jpg',
    rating: 4.6,
    reviews: 3800,
    address: 'Gangapur Village, Gangapur Dam Rd, Nashik 422222',
    desc: 'An earthfill dam built on the Godavari river in 1954, famous for tranquil backwaters, migratory bird watching, boathouse cruises, and scenic sunset views across the wine country.',
    hours: '7:00 AM – 6:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gangapur+Dam+Nashik',
    lat: 20.0384,
    lng: 73.6702
  },
  {
    id: 'zonkers',
    name: 'Zonkers Adventure Park',
    category: 'nature',
    categoryLabel: 'Adventure & Theme Park',
    badge: 'Water & Thrill Sports',
    image: 'images/zon.jpg',
    rating: 4.5,
    reviews: 2900,
    address: 'Gangapur Dam Backwaters, Savargaon Road, Nashik 422222',
    desc: 'High-adrenaline outdoor adventure park right on Gangapur backwaters offering jet skiing, go-karting, zip-lining, ATV rides, speed boating, and rope courses.',
    hours: '10:00 AM – 8:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Zonkers+Adventure+Park+Nashik',
    lat: 20.0400,
    lng: 73.6650
  },

  // --- MISAL & AUTHENTIC FOOD ---
  {
    id: 'grape-embassy-misal',
    name: 'Grape Embassy Misal',
    category: 'food',
    categoryLabel: 'Vineyard Garden Misal',
    badge: 'Grape Arbor Dining',
    image: 'images/grape_embassy.png',
    rating: 4.9,
    reviews: 16500,
    address: 'Makhmalabad-Girnare Road, Mhasrul, Nashik 422004',
    desc: 'Famous theme misal destination where guests dine directly under lush hanging grape arbors. Renowned for rich spicy misal tarri, crispy papad, fresh grape juice, jaggery, and cool buttermilk.',
    hours: '7:30 AM – 4:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Grape+Embassy+Misal+Nashik',
    lat: 20.0620,
    lng: 73.7850
  },
  {
    id: 'sadhana-misal',
    name: 'Sadhana Chulivarchi Misal',
    category: 'food',
    categoryLabel: 'Authentic Misal Trail',
    badge: 'Traditional Clay Stove',
    image: 'images/sadna.jpg',
    rating: 4.9,
    reviews: 18200,
    address: 'Hardev Baug, Gangapur-Satpur Link Rd, Near Someshwar, Nashik 422007',
    desc: 'World-famous authentic Nashik Misal Pav slow-cooked on traditional clay stoves (Chulha), served with crispy papad, jaggery, gulab jamun, and creamy buffalo buttermilk in an open farm setting.',
    hours: '8:00 AM – 3:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sadhana+Chulivarchi+Misal+Nashik',
    lat: 20.0298,
    lng: 73.7410
  },
  {
    id: 'ambika-misal',
    name: 'Ambika Hotel Misal',
    category: 'food',
    categoryLabel: 'Iconic Black Gravy Misal',
    badge: 'Legendary Kala Masala',
    image: 'images/ambika.png',
    rating: 4.8,
    reviews: 14500,
    address: 'Panchavati Karanja, Near Old Tambat Lane, Panchavati, Nashik 422003',
    desc: 'Panchavati heritage spot operating since 1970, world-famous for its pitch-black spicy gravy (Kala Masala Misal) crafted from secret roasted spices, served with fresh pav & sliced onions.',
    hours: '8:00 AM – 3:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ambika+Hotel+Misal+Panchavati+Nashik',
    lat: 20.0055,
    lng: 73.7915
  },
  {
    id: 'mama-misal',
    name: 'Mamachya Gallitil Misal (Mama Misal)',
    category: 'food',
    categoryLabel: 'Heritage Street Misal',
    badge: 'Iconic 1950s Spot',
    image: 'images/mama.png',
    rating: 4.8,
    reviews: 11200,
    address: 'Mama Lane, Old Nashik, Bhadrakali, Nashik 422001',
    desc: 'Tucked in the historic lanes of Old Nashik, this vintage 1950s misal joint is famous for its garlic-chili red tarri, crunchiest farsan mix, and timeless heritage charm.',
    hours: '7:00 AM – 2:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mamachya+Gallitil+Misal+Nashik',
    lat: 20.0012,
    lng: 73.7905
  },
  {
    id: 'krishna-vijay-misal',
    name: 'Shree Krishna Vijay Misal',
    category: 'food',
    categoryLabel: 'Panchavati Misal',
    badge: 'Historic Panchavati Joint',
    image: 'images/krishna.png',
    rating: 4.7,
    reviews: 9800,
    address: 'Gangapuri, Panchavati Karanja, Nashik 422003',
    desc: 'A pillar of Panchavati culinary culture, serving piping hot red-spiced tarri misal with fresh sprouted moth beans, fried papad, and unlimited sample curry.',
    hours: '7:30 AM – 3:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Krishna+Vijay+Misal+Nashik',
    lat: 20.0060,
    lng: 73.7930
  },
  {
    id: 'vihar-misal',
    name: 'Vihar Misal & Fast Food',
    category: 'food',
    categoryLabel: 'Gangapur Road Misal',
    badge: 'Student & Tourist Hub',
    image: 'images/vihar.png',
    rating: 4.7,
    reviews: 10400,
    address: 'Opposite KTHM College, Gangapur Road, Nashik 422002',
    desc: 'Famous Gangapur Road youth hangout known for fiery spice levels, extra tarri sample bowls, crispy batata vada, and quick service.',
    hours: '7:30 AM – 9:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vihar+Misal+Gangapur+Road+Nashik',
    lat: 20.0075,
    lng: 73.7725
  },
  {
    id: 'shamsunder-misal',
    name: 'Shamsunder Misal (Perugachi Velli)',
    category: 'food',
    categoryLabel: 'Vintage Classic Misal',
    badge: 'Perugachi Velli Legend',
    image: 'images/sadna.jpg',
    rating: 4.7,
    reviews: 8900,
    address: 'Perugachi Velli, Bhadrakali, Old Nashik 422001',
    desc: 'Classic vintage joint in Bhadrakali, loved for perfectly balanced medium-spicy tarri, wholesome sprouted beans, and refreshing dahi (curd) misal.',
    hours: '8:00 AM – 2:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shamsunder+Misal+Nashik',
    lat: 19.9995,
    lng: 73.7885
  },
  {
    id: 'shrimant-misal',
    name: 'Shrimant Misal',
    category: 'food',
    categoryLabel: 'Boutique Fine Misal',
    badge: 'Royal Platter Experience',
    image: 'images/aroma.jpg',
    rating: 4.6,
    reviews: 6700,
    address: 'Near Jehan Circle, Gangapur Road, Nashik 422013',
    desc: 'Boutique dining misal destination offering royal Maharashtrian misal thali platters with Solkadhi, Gulab Jamun, Mattha, and comfortable family seating.',
    hours: '8:00 AM – 9:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shrimant+Misal+Gangapur+Road+Nashik',
    lat: 20.0120,
    lng: 73.7630
  },
  {
    id: 'nimbalkar-misal',
    name: 'Hotel Nimbalkar Misal',
    category: 'food',
    categoryLabel: 'Spicy Local Misal',
    badge: 'College Road Legend',
    image: 'images/sadna.jpg',
    rating: 4.6,
    reviews: 5200,
    address: 'College Road, Near Thatte Nagar, Nashik 422005',
    desc: 'Popular spot loved for intense Kolhapuri crossover spicy tarri, abundant sprouts, fresh lemon squeeze, and steaming buttery pav.',
    hours: '8:00 AM – 3:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Nimbalkar+Misal+Nashik',
    lat: 20.0040,
    lng: 73.7660
  },
  {
    id: 'balasaheb-misal',
    name: 'Balasaheb Misal (Hotel Tatu)',
    category: 'food',
    categoryLabel: 'Authentic Local Misal',
    badge: 'Spicy Tarri Special',
    image: 'images/shagun.jpg',
    rating: 4.5,
    reviews: 4300,
    address: 'Sharanpur Road, Near CBS Circle, Nashik 422002',
    desc: 'Non-oily aromatic misal tarri made from freshly ground roasted spices, served with extra sample bowl, coriander, and fresh curd.',
    hours: '7:30 AM – 3:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Balasaheb+Misal+Sharanpur+Road+Nashik',
    lat: 19.9980,
    lng: 73.7810
  },
  {
    id: 'the-namastey',
    name: 'The Namastey Nashik',
    category: 'food',
    categoryLabel: 'Pure Veg Fine Dine',
    badge: 'Multi-Cuisine Delight',
    image: 'images/na.jpg',
    rating: 4.7,
    reviews: 3100,
    address: 'Shop No. 1, Ganesh Gunjan Apartment, Lawate Nagar, Nashik 422002',
    desc: 'Popular pure vegetarian fine-dining restaurant known for authentic North Indian, Chinese, and regional Maharashtrian thalis in an elegant, air-conditioned family setting.',
    hours: '11:00 AM – 11:00 PM',
    mapUrl: 'https://www.google.com/maps/dir//The+Namastey+Nashik,+Shop+No.1,+Ganesh+gunjan+apartment,+Lawate+nagar,+Nashik,+Maharashtra+422002',
    lat: 19.9880,
    lng: 73.7750
  },
  {
    id: 'veg-aroma',
    name: 'Veg Aroma Restaurant',
    category: 'food',
    categoryLabel: 'Pure Veg Dining',
    badge: 'Family Dining',
    image: 'images/aroma.jpg',
    rating: 4.6,
    reviews: 2400,
    address: 'Shop 1 & 2, Roongta Supremus, Chandak Circle, Sharanpur Road, Nashik',
    desc: 'A premium pure vegetarian restaurant offering rich North Indian curries, sizzlers, paneer specialties, and mocktails near Chandak Circle.',
    hours: '11:30 AM – 10:45 PM',
    mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Veg+Aroma+Chandak+Circle+Nashik',
    lat: 19.9950,
    lng: 73.7790
  },
  {
    id: 'house-of-gourmet',
    name: 'House of Gourmet',
    category: 'food',
    categoryLabel: 'Bistro & Cafe',
    badge: 'Gourmet Specialties',
    image: 'images/house.jpg',
    rating: 4.6,
    reviews: 1800,
    address: 'Opposite Westside Store, Off College Road, Yeolekar Mala, Nashik 422007',
    desc: 'Chic gourmet cafe famous for wood-fired pizzas, artisanal pasta, cold brews, and desserts located in the vibrant College Road youth hub.',
    hours: '12:00 PM – 11:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=House+of+Gourmet+Nashik',
    lat: 20.0030,
    lng: 73.7620
  },
  {
    id: 'rajbhog-thali',
    name: 'Shree Rajbhog Thali',
    category: 'food',
    categoryLabel: 'Authentic Thali',
    badge: 'Unlimited Thali',
    image: 'images/raj.jpg',
    rating: 4.7,
    reviews: 2900,
    address: 'CIDCO Colony, Mumbai Agra Road, Nashik 422009',
    desc: 'Royal unlimited Rajasthani & Gujarati Thali experience featuring over 25 traditional items including Dal Baati Churma, Farsan, Rotlis, and Shrikhand.',
    hours: '11:30 AM – 3:30 PM, 7:00 PM – 10:30 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Rajbhog+Thali+Nashik',
    lat: 19.9650,
    lng: 73.7600
  },
  {
    id: 'river-dine',
    name: 'River Dine Restaurant',
    category: 'food',
    categoryLabel: 'Riverside Dining',
    badge: 'Godavari View',
    image: 'images/river.jpg',
    rating: 4.6,
    reviews: 3200,
    address: 'Savarkar Nagar Extension, Off Gangapur Road, Nashik 422013',
    desc: 'Enjoy a romantic multi-cuisine dining experience right on the banks of Godavari river with lush outdoor seating and river breezes.',
    hours: '12:00 PM – 11:30 PM',
    mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=River+Dine+Restaurant+%26+Banquet+Nashik',
    lat: 20.0200,
    lng: 73.7500
  },
  {
    id: 'vedant-dining',
    name: 'Vedant Dining Hall',
    category: 'food',
    categoryLabel: 'Local Maharashtrian',
    badge: 'Authentic Local Thali',
    image: 'images/vedant.jpg',
    rating: 4.5,
    reviews: 1900,
    address: 'Purnvad Nagar, Gangapur Road, Nashik 422013',
    desc: 'Renowned local dining hall serving wholesome traditional Maharashtrian thalis, Puran Poli, Solkadhi, and seasonal Mango Ras during summers.',
    hours: '11:00 AM – 3:00 PM, 7:00 PM – 10:00 PM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vedant+Dining+Hall+Nashik',
    lat: 20.0150,
    lng: 73.7550
  },
  {
    id: 'tales-spirits',
    name: 'Tales & Spirits Bistro',
    category: 'food',
    categoryLabel: 'Lounge & Bistro',
    badge: 'Nightlife & Cocktails',
    image: 'images/tales.jpg',
    rating: 4.6,
    reviews: 2100,
    address: 'Beside Kalika Temple, Mumbai Naka, Renuka Nagar, Nashik',
    desc: 'Vibrant modern bistro serving handcrafted cocktails, wine blends, continental tapas, and live acoustic music performances.',
    hours: '12:00 PM – 12:00 AM',
    mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Tales+%26+Spirits+Bistro+Nashik',
    lat: 19.9880,
    lng: 73.7910
  },

  // --- HOTELS & RESORTS ---
  {
    id: 'gateway-taj',
    name: 'The Gateway Hotel Ambad (Taj)',
    category: 'hotel',
    categoryLabel: '5-Star Taj Luxury',
    badge: '5-Star Luxury Resort',
    image: 'images/gateway.jpg',
    rating: 4.9,
    reviews: 4500,
    address: 'P-17, MIDC Ambad, Mumbai-Agra Road, Nashik 422010',
    desc: 'World-class 5-Star Taj resort set amidst 11 acres of lush manicured gardens. Offers luxury suites, spa, outdoor pool, Pancharatna Indian restaurant, and Sol Terra wine bar.',
    hours: '24 Hours Check-In',
    phone: '+91 253 6692222',
    tariff: '₹7,500 – ₹14,000 / Night',
    websiteUrl: 'https://www.tajhotels.com/en-in/gateway/ambad-nashik/',
    mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=The+Gateway+Hotel+Ambad+Nashik',
    lat: 19.9492,
    lng: 73.7408
  },
  {
    id: 'express-inn',
    name: 'Express Inn Nashik',
    category: 'hotel',
    categoryLabel: '4-Star Business Luxury',
    badge: 'Rooftop Lounge & Pool',
    image: 'images/express.jpg',
    rating: 4.8,
    reviews: 5800,
    address: 'Pathardi Phata, Mumbai-Agra Road, Ambad, Nashik 422010',
    desc: 'Premier 4-star hotel near the highway featuring elegant rooms, Freasia 24/7 coffee shop, Aster Cafe, rooftop lounge bar, swimming pool, and banquets.',
    hours: '24 Hours Check-In',
    phone: '+91 253 2227777',
    tariff: '₹4,200 – ₹8,500 / Night',
    budgetTier: 'luxury',
    websiteUrl: 'https://www.expressinnindia.com/',
    mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Express+Inn+Nashik',
    lat: 19.9405,
    lng: 73.7455
  },
  {
    id: 'radisson-blu',
    name: 'Radisson Blu Resort & Spa Nashik',
    category: 'hotel',
    categoryLabel: '5-Star Resort & Spa',
    badge: '5-Star Wellness Luxury',
    image: 'images/gateway.jpg',
    rating: 4.9,
    reviews: 3600,
    address: 'Pathardi Phata, Mumbai-Agra Highway, Nashik 422010',
    desc: 'Ultra-luxury 5-Star resort surrounded by Sahyadri mountain backdrops. Features temperature-controlled pool, Atman spa, private balconies, and fine dining.',
    hours: '24 Hours Check-In',
    phone: '+91 253 6649999',
    tariff: '₹8,000 – ₹16,000 / Night',
    budgetTier: 'luxury',
    websiteUrl: 'https://www.radissonhotels.com/en-us/hotels/radisson-blu-resort-nashik',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Resort+Nashik',
    lat: 19.9380,
    lng: 73.7460
  },
  {
    id: 'courtyard-marriott',
    name: 'Courtyard by Marriott Nashik',
    category: 'hotel',
    categoryLabel: '5-Star Business Hotel',
    badge: 'Marriott Hospitality',
    image: 'images/express.jpg',
    rating: 4.8,
    reviews: 2900,
    address: 'Mumbai Naka, Near City Center, Nashik 422002',
    desc: 'Contemporary 5-star Marriott hotel located near Mumbai Naka, offering opulent guest rooms, outdoor pool, fitness center, and multi-cuisine buffet restaurant.',
    hours: '24 Hours Check-In',
    phone: '+91 253 6655555',
    tariff: '₹6,500 – ₹12,000 / Night',
    budgetTier: 'luxury',
    websiteUrl: 'https://www.marriott.com/en-us/hotels/iskcy-courtyard-nashik/overview/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Courtyard+by+Marriott+Nashik',
    lat: 19.9860,
    lng: 73.7880
  },
  {
    id: 'swiss-traffalgaar',
    name: 'Swiss Traffalgaar Luxury Hotel',
    category: 'hotel',
    categoryLabel: 'Boutique Hotel',
    badge: 'Boutique Comfort',
    image: 'images/swis.jpeg',
    rating: 4.6,
    reviews: 1400,
    address: 'Forest Colony, Opposite City Center Mall, Parijat Nagar, Nashik',
    desc: 'Boutique luxury hotel located right opposite City Centre Mall, offering plush suites, fine dining, and prompt hospitality for business and leisure travelers.',
    hours: '24 Hours Check-In',
    phone: '+91 253 2311100',
    tariff: '₹3,200 – ₹5,500 / Night',
    budgetTier: 'midrange',
    websiteUrl: 'https://swisstraffalgaar.com/',
    mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Swiss+Traffalgaar+Luxury+Hotels+Nashik',
    lat: 19.9885,
    lng: 73.7720
  },
  {
    id: 'grape-county-resort',
    name: 'Grape County Eco Resort',
    category: 'hotel',
    categoryLabel: 'Eco Resort & Vineyard Villas',
    badge: 'Nature & Horse Riding',
    image: 'images/sula.jpg',
    rating: 4.8,
    reviews: 4100,
    address: 'Anjaneri, Trimbak Road, Nashik 422213',
    desc: 'Sprawling 120-acre eco-resort with private lake, luxury glass tents, vineyard villas, kayak boating, and horse riding right near Anjaneri Hills.',
    hours: '24 Hours Check-In',
    phone: '+91 70309 15060',
    tariff: '₹5,500 – ₹11,000 / Night',
    budgetTier: 'luxury',
    websiteUrl: 'https://grapecounty.in/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Grape+County+Eco+Resort+Nashik',
    lat: 19.9320,
    lng: 73.5850
  },
  {
    id: 'panchavati-yatri',
    name: 'Hotel Panchavati Yatri (Pilgrimage Stay)',
    category: 'hotel',
    categoryLabel: 'Budget & Family Stay',
    badge: 'Panchavati Heritage Stay',
    image: 'images/kalaram.jpg',
    rating: 4.6,
    reviews: 5100,
    address: '430, Vakil Wadi, Chandwadkar Lane, Near MG Road, Nashik 422001',
    desc: 'Highly trusted budget & family hotel located in central Nashik, ideal for pilgrims visiting Panchavati & Kalaram. Features clean AC family rooms and pure veg restaurant.',
    hours: '24 Hours Check-In',
    phone: '+91 253 2575771',
    tariff: '₹1,200 – ₹2,500 / Night',
    budgetTier: 'midrange',
    websiteUrl: 'https://hotelpanchavatiyatri.com/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Panchavati+Yatri+Nashik',
    lat: 20.0005,
    lng: 73.7870
  },

  // --- TRANSIT HUBS ---
  {
    id: 'ozar-airport',
    name: 'Ozar Airport (Nashik Airport - ISK)',
    category: 'transit',
    categoryLabel: 'Airport & Flights',
    badge: 'Domestic Airport',
    image: 'images/airport.jpg',
    rating: 4.6,
    reviews: 1800,
    address: 'Ozar, Maharashtra 422206 (15 km from Nashik)',
    desc: 'Modern domestic airport in Ozar connecting Nashik to Mumbai, Pune, Delhi, Ahmedabad, Hyderabad, and Goa via daily commercial flights.',
    hours: 'Operational per flight schedules',
    phone: '+91 253 2304000',
    websiteUrl: 'https://www.aai.aero/en/airports/nashik',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ozar+Airport+Nashik',
    lat: 20.1192,
    lng: 73.9135
  },
  {
    id: 'nashik-railway',
    name: 'Nashik Road Railway Station',
    category: 'transit',
    categoryLabel: 'Train Terminal',
    badge: 'Central Rail Junction',
    image: 'images/road.jpg',
    rating: 4.5,
    reviews: 9500,
    address: 'Nashik Road, Nashik, Maharashtra 422101',
    desc: 'Major railway junction on Central Railway connecting Nashik to Mumbai (CSMT/Dadra), Pune, Nagpur, Delhi, and Bangalore with 24/7 express trains.',
    hours: '24 Hours Open',
    phone: '139 (Rail Helpline)',
    websiteUrl: 'https://www.indianrail.gov.in/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nashik+Road+Railway+Station',
    lat: 19.9535,
    lng: 73.8345
  },
  {
    id: 'cbs-bus-stand',
    name: 'Central Bus Stand (CBS) & Thakkar Bazaar',
    category: 'transit',
    categoryLabel: 'Bus Terminus',
    badge: 'Intercity MSRTC',
    image: 'images/bus.jpeg',
    rating: 4.4,
    reviews: 6200,
    address: 'CBS Circle, Sharanpur Road, Nashik 422002',
    desc: 'The primary MSRTC intercity bus station connecting Nashik to Pune, Mumbai, Shirdi, Saputara, Surat, Dhule, and Aurangabad with Shivneri Volvo & electric buses.',
    hours: '24 Hours Open',
    phone: '1800 22 1250 (MSRTC Toll-Free)',
    websiteUrl: 'https://msrtc.maharashtra.gov.in/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=CBS+Nashik',
    lat: 20.0002,
    lng: 73.7845
  },
  {
    id: 'city-center-mall',
    name: 'Nashik City Centre Mall (CCM)',
    category: 'transit',
    categoryLabel: 'Shopping & Entertainment',
    badge: 'Largest Mall in Nashik',
    image: 'images/ccm.jpg',
    rating: 4.7,
    reviews: 14200,
    address: 'Lawate Nagar, Parijat Nagar, Nashik 422009',
    desc: 'The premier shopping, dining, and multiplex cinema mall in Nashik featuring top international fashion brands, gaming zones, and food court.',
    hours: '10:00 AM – 10:00 PM',
    websiteUrl: 'https://www.nashikcitycentremall.com/',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=City+Centre+Mall+Nashik',
    lat: 19.9890,
    lng: 73.7712
  }
];

// --- APP STATE ---
let currentCategory = 'all';
let currentBudgetTier = 'all';
let currentSearchKeyword = '';
let leafletMap = null;
let mapMarkers = [];
let savedFavorites = JSON.parse(localStorage.getItem('nashik_favs') || '[]');

// --- DOM INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  renderDestinationsGrid();
  renderDedicatedSectionGrids();
  initLeafletMap();
  updateFavoritesCount();
  setupThemeToggle();
  setupNavbarScroll();
  setupSearchInputListener();
});

function setupSearchInputListener() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeSearch();
      }
    });
  }
}

// --- CARD TEMPLATE BUILDER ---
function createCardHTML(spot) {
  const lang = localStorage.getItem('safar_language') || 'en';
  const isFav = savedFavorites.includes(spot.id);

  // Localized button labels
  const detailsText = lang === 'mr' ? 'माहिती' : (lang === 'hi' ? 'विवरण' : 'Details');
  const mapsText = lang === 'mr' ? 'नकाशे' : (lang === 'hi' ? 'मैप्स' : 'Maps');
  const websiteText = lang === 'mr' ? 'संकेतस्थळ' : (lang === 'hi' ? 'वेबसाइट' : 'Website');
  const callText = lang === 'mr' ? 'कॉल करा' : (lang === 'hi' ? 'कॉल करें' : 'Call');
  const bookText = lang === 'mr' ? 'बुक करा' : (lang === 'hi' ? 'बुक करें' : 'Book');
  const reviewsText = lang === 'mr' ? 'पुनरावलोकने' : (lang === 'hi' ? 'समीक्षाएं' : 'reviews');
  const contactText = lang === 'mr' ? 'संपर्क:' : (lang === 'hi' ? 'संपर्क:' : 'Contact:');

  // Localized budget badge
  const budgetLabel = spot.budgetTier === 'budget' 
    ? (lang === 'mr' ? '💰 बजेट' : (lang === 'hi' ? '💰 बजट' : '💰 Budget'))
    : spot.budgetTier === 'luxury'
    ? (lang === 'mr' ? '👑 लक्झरी' : (lang === 'hi' ? '👑 लग्जरी' : '👑 Luxury'))
    : (lang === 'mr' ? '💵 मध्यम' : (lang === 'hi' ? '💵 मध्यम' : '💵 Mid-Range'));

  const budgetBadge = spot.budgetTier === 'budget' 
    ? `<span style="color:#34D399; font-size:0.75rem; font-weight:700; background:rgba(16,185,129,0.15); padding:2px 8px; border-radius:10px; border:1px solid rgba(16,185,129,0.3);">${budgetLabel}</span>`
    : spot.budgetTier === 'luxury'
    ? `<span style="color:#C084FC; font-size:0.75rem; font-weight:700; background:rgba(168,85,247,0.15); padding:2px 8px; border-radius:10px; border:1px solid rgba(168,85,247,0.3);">${budgetLabel}</span>`
    : `<span style="color:var(--accent-gold); font-size:0.75rem; font-weight:700; background:rgba(245,158,11,0.15); padding:2px 8px; border-radius:10px; border:1px solid rgba(245,158,11,0.3);">${budgetLabel}</span>`;

  // Localized spot content fallback
  const spotName = (lang === 'mr' && spot.name_mr) ? spot.name_mr : ((lang === 'hi' && spot.name_hi) ? spot.name_hi : spot.name);
  const spotDesc = (lang === 'mr' && spot.desc_mr) ? spot.desc_mr : ((lang === 'hi' && spot.desc_hi) ? spot.desc_hi : spot.desc);
  const spotBadge = (lang === 'mr' && spot.badge_mr) ? spot.badge_mr : ((lang === 'hi' && spot.badge_hi) ? spot.badge_hi : spot.badge);
  const spotCategoryLabel = (lang === 'mr' && spot.categoryLabel_mr) ? spot.categoryLabel_mr : ((lang === 'hi' && spot.categoryLabel_hi) ? spot.categoryLabel_hi : spot.categoryLabel);

  return `
    <div class="glass-card destination-card animate-fade-in">
      <div class="card-img-wrapper">
        <img src="${spot.image}" alt="${spotName}" class="card-img" onerror="this.src='images/na.jpg'">
        <span class="card-badge"><i class="fa-solid fa-tag"></i> ${spotBadge}</span>
        <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite('${spot.id}', event)" title="Save to Favorites">
          <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>

      <div class="card-content">
        <div class="card-meta">
          <span class="category-pill">${spotCategoryLabel}</span>
          ${budgetBadge}
          <span class="rating-badge"><i class="fa-solid fa-star text-gold"></i> ${spot.rating} (${spot.reviews} ${reviewsText})</span>
        </div>

        <h3 class="card-title">${spotName}</h3>
        <p class="card-address"><i class="fa-solid fa-location-dot"></i> ${spot.address}</p>
        ${spot.phone ? `<p style="font-size:0.83rem; color:var(--accent-gold); margin-bottom:8px; font-weight:600;"><i class="fa-solid fa-phone"></i> ${contactText} <a href="tel:${spot.phone}" style="color:var(--accent-gold);">${spot.phone}</a> ${spot.tariff ? `&nbsp;•&nbsp; <span style="color:#10B981;"><i class="fa-solid fa-tag"></i> ${spot.tariff}</span>` : ''}</p>` : ''}
        <p class="card-desc">${spotDesc}</p>

        <div class="card-footer-actions" style="flex-wrap:wrap; gap:8px;">
          <button class="btn btn-outline btn-sm" onclick="openSpotDetails('${spot.id}')">
            <i class="fa-solid fa-circle-info"></i> ${detailsText}
          </button>
          <a href="${spot.mapUrl}" target="_blank" class="btn btn-primary btn-sm" title="Open Google Maps Navigation">
            <i class="fa-solid fa-diamond-turn-right"></i> ${mapsText}
          </a>
          ${spot.websiteUrl ? `
            <a href="${spot.websiteUrl}" target="_blank" class="btn btn-outline btn-sm" style="color:#60A5FA; border-color:#60A5FA;" title="Visit Official Website">
              <i class="fa-solid fa-globe"></i> ${websiteText}
            </a>
          ` : ''}
          ${spot.phone ? `
            <button class="btn btn-outline btn-sm" style="color:var(--accent-gold); border-color:var(--accent-gold);" onclick="confirmPhoneCall('${spotName.replace(/'/g, "\\'")}', '${spot.phone}', '${spot.websiteUrl || ''}')" title="Call Contact Desk">
              <i class="fa-solid fa-phone"></i> ${callText}
            </button>
          ` : ''}
          ${spot.category === 'hotel' ? `
            <button class="btn btn-primary btn-sm" onclick="openBookingModal('${spotName.replace(/'/g, "\\'")}')" title="Book Room / Reserve">
              <i class="fa-solid fa-bed"></i> ${bookText}
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

// --- RENDER DEDICATED SECTIONS ---
function renderDedicatedSectionGrids() {
  const templesGrid = document.getElementById('temples-grid');
  if (templesGrid) {
    const spots = NASHIK_SPOTS.filter(s => s.category === 'spiritual');
    templesGrid.innerHTML = spots.map(createCardHTML).join('');
  }

  const foodGrid = document.getElementById('food-grid');
  if (foodGrid) {
    const spots = NASHIK_SPOTS.filter(s => s.category === 'food');
    foodGrid.innerHTML = spots.map(createCardHTML).join('');
  }

  const stayGrid = document.getElementById('stay-grid');
  if (stayGrid) {
    const spots = NASHIK_SPOTS.filter(s => s.category === 'hotel');
    stayGrid.innerHTML = spots.map(createCardHTML).join('');
  }

  const treksGrid = document.getElementById('treks-grid');
  if (treksGrid) {
    const spots = NASHIK_SPOTS.filter(s => s.category === 'nature');
    treksGrid.innerHTML = spots.map(createCardHTML).join('');
  }

  const touristGrid = document.getElementById('tourist-grid');
  if (touristGrid) {
    const spots = NASHIK_SPOTS.filter(s => s.category === 'winery' || s.category === 'heritage');
    touristGrid.innerHTML = spots.map(createCardHTML).join('');
  }
}

// --- RENDER DESTINATIONS GRID (SEARCH & FILTER) ---
function renderDestinationsGrid() {
  const grid = document.getElementById('destinations-grid');
  if (!grid) return;

  const filtered = NASHIK_SPOTS.filter(spot => {
    const matchCategory = (
      currentCategory === 'all' || 
      spot.category === currentCategory ||
      (currentCategory === 'favorites' && savedFavorites.includes(spot.id))
    );
    const kw = currentSearchKeyword.toLowerCase();
    const matchSearch = !kw || 
      spot.name.toLowerCase().includes(kw) || 
      spot.desc.toLowerCase().includes(kw) || 
      spot.address.toLowerCase().includes(kw) ||
      spot.badge.toLowerCase().includes(kw);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;" class="glass-card">
        <i class="fa-solid fa-${currentCategory === 'favorites' ? 'heart-crack' : 'compass'}" style="font-size: 3rem; color: var(--accent-primary); margin-bottom: 15px;"></i>
        <h3>${currentCategory === 'favorites' ? 'No saved spots yet' : 'No spots found matching your search'}</h3>
        <p style="color: var(--text-secondary); margin-top: 5px;">${currentCategory === 'favorites' ? 'Click the heart icon on any spot card to save your favorite destinations!' : 'Try searching for "Grape Embassy", "Sadhana", "Trimbak", "Sula", or "Misal"'}</p>
        <button class="btn btn-primary" onclick="filterCategory('all', document.querySelector('[data-category=all]'))" style="margin-top: 20px;">
          <i class="fa-solid fa-rotate-left"></i> Reset & View All Spots
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createCardHTML).join('');
}

// --- FILTER & SEARCH HANDLERS ---
function filterCategory(category, buttonEl) {
  currentCategory = category;
  currentSearchKeyword = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const clearBtn = document.getElementById('clear-search');
  if (clearBtn) clearBtn.style.display = 'none';
  const searchStatus = document.getElementById('search-status');
  if (searchStatus) searchStatus.style.display = 'none';

  document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
  if (buttonEl) buttonEl.classList.add('active');
  renderDestinationsGrid();
}

function filterByTag(category) {
  currentCategory = category;
  currentSearchKeyword = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const clearBtn = document.getElementById('clear-search');
  if (clearBtn) clearBtn.style.display = 'none';
  const searchStatus = document.getElementById('search-status');
  if (searchStatus) searchStatus.style.display = 'none';

  const tabBtn = document.querySelector(`[data-category="${category}"]`);
  filterCategory(category, tabBtn);
  const exploreEl = document.getElementById('explore');
  if (exploreEl) exploreEl.scrollIntoView({ behavior: 'smooth' });
}

function filterByBudget(tier, buttonEl) {
  currentBudgetTier = tier;
  document.querySelectorAll('.budget-tab').forEach(tab => tab.classList.remove('active'));
  if (buttonEl) buttonEl.classList.add('active');
  renderDestinationsGrid();
}

function handleSearchInput(val) {
  currentSearchKeyword = val.trim();
  const clearBtn = document.getElementById('clear-search');
  const searchStatus = document.getElementById('search-status');
  const searchKeywordEl = document.getElementById('search-keyword');

  if (currentSearchKeyword) {
    if (clearBtn) clearBtn.style.display = 'block';
    if (searchStatus) {
      searchStatus.style.display = 'flex';
      if (searchKeywordEl) searchKeywordEl.textContent = currentSearchKeyword;
    }
  } else {
    if (clearBtn) clearBtn.style.display = 'none';
    if (searchStatus) searchStatus.style.display = 'none';
  }

  renderDestinationsGrid();
}

function executeSearch() {
  const val = document.getElementById('search-input').value;
  handleSearchInput(val);
  document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
}

function clearSearch() {
  currentSearchKeyword = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const clearBtn = document.getElementById('clear-search');
  if (clearBtn) clearBtn.style.display = 'none';
  const searchStatus = document.getElementById('search-status');
  if (searchStatus) searchStatus.style.display = 'none';
  renderDestinationsGrid();
}

// --- FAVORITES MANAGEMENT ---
function toggleFavorite(spotId, event) {
  if (event) event.stopPropagation();
  if (savedFavorites.includes(spotId)) {
    savedFavorites = savedFavorites.filter(id => id !== spotId);
  } else {
    savedFavorites.push(spotId);
  }
  localStorage.setItem('nashik_favs', JSON.stringify(savedFavorites));
  updateFavoritesCount();
  renderDestinationsGrid();
}

function updateFavoritesCount() {
  const countEl = document.getElementById('fav-count');
  if (countEl) countEl.textContent = savedFavorites.length;
}

// --- LEAFLET INTERACTIVE MAP SYSTEM ---
let streetLayer = null;
let satelliteLayer = null;
let currentLayerType = 'street';

function initLeafletMap() {
  const mapContainer = document.getElementById('nashik-leaflet-map');
  if (!mapContainer || typeof L === 'undefined') return;

  // Remove existing map instance if re-initializing
  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }

  // Initialize Leaflet map with full scroll, touch & zoom interaction
  leafletMap = L.map('nashik-leaflet-map', {
    center: [19.9975, 73.7898],
    zoom: 11,
    scrollWheelZoom: true,
    smoothWheelZoom: true,
    touchZoom: true,
    doubleClickZoom: true,
    boxZoom: true,
    keyboard: true,
    dragging: true,
    zoomControl: false,
    bounceAtZoomLimits: false
  });

  // Explicitly enable handlers so drag-panning up & down after zoom-in never freezes
  leafletMap.dragging.enable();
  leafletMap.touchZoom.enable();
  leafletMap.doubleClickZoom.enable();
  leafletMap.scrollWheelZoom.enable();
  leafletMap.boxZoom.enable();
  leafletMap.keyboard.enable();

  leafletMap.on('zoomend', () => {
    if (leafletMap) {
      leafletMap.invalidateSize();
      leafletMap.dragging.enable();
    }
  });

  // Street Tile Layer (OpenStreetMap)
  streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap & Safar Nashik'
  });

  // Satellite Tile Layer (Esri World Imagery)
  satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, USGS, NOAA'
  });

  // Default to Street Layer
  streetLayer.addTo(leafletMap);

  // Render Map Markers
  renderMapMarkers('all');

  // Trigger resize refresh so tiles display instantly without blank spaces
  setTimeout(() => {
    if (leafletMap) leafletMap.invalidateSize();
  }, 350);

  window.addEventListener('resize', () => {
    if (leafletMap) leafletMap.invalidateSize();
  });
}

function renderMapMarkers(category) {
  if (!leafletMap) return;

  // Clear existing markers
  mapMarkers.forEach(m => leafletMap.removeLayer(m));
  mapMarkers = [];

  NASHIK_SPOTS.forEach(spot => {
    if (category !== 'all' && spot.category !== category) return;
    if (!spot.lat || !spot.lng) return;

    const marker = L.marker([spot.lat, spot.lng]).addTo(leafletMap);
    
    const popupContent = `
      <div style="font-family: 'Plus Jakarta Sans', sans-serif; max-width:230px; padding:2px;">
        <img src="${spot.image}" style="width:100%; height:110px; object-fit:cover; border-radius:8px; margin-bottom:8px;" onerror="this.src='images/na.jpg'">
        <strong style="font-size:0.95rem; color:#0F172A; display:block; line-height:1.2; margin-bottom:2px;">${spot.name}</strong>
        <span style="font-size:0.75rem; color:#64748B; display:block; margin-bottom:6px;">${spot.categoryLabel || spot.category}</span>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <a href="${spot.mapUrl}" target="_blank" style="background:#F59E0B; color:#fff; text-decoration:none; padding:5px 10px; border-radius:6px; font-size:0.78rem; font-weight:700; flex:1; text-align:center;"><i class="fa-solid fa-diamond-turn-right"></i> Maps</a>
          <button onclick="openSpotDetails('${spot.id}')" style="background:#0F172A; color:#fff; border:none; padding:5px 10px; border-radius:6px; font-size:0.78rem; font-weight:600; cursor:pointer; flex:1;"><i class="fa-solid fa-circle-info"></i> Info</button>
        </div>
      </div>
    `;

    marker.bindPopup(popupContent);
    mapMarkers.push(marker);
  });
}

function filterMapMarkers(cat, btnEl) {
  renderMapMarkers(cat);
  document.querySelectorAll('.map-filter-buttons button').forEach(b => b.classList.remove('active'));
  if (btnEl) {
    btnEl.classList.add('active');
  } else if (window.event && window.event.target) {
    window.event.target.classList.add('active');
  }
}

function zoomInMap() {
  if (leafletMap) leafletMap.zoomIn();
}

function zoomOutMap() {
  if (leafletMap) leafletMap.zoomOut();
}

function panMap(direction) {
  if (!leafletMap) return;
  const distance = 180;
  if (direction === 'up') leafletMap.panBy([0, -distance]);
  if (direction === 'down') leafletMap.panBy([0, distance]);
  if (direction === 'left') leafletMap.panBy([-distance, 0]);
  if (direction === 'right') leafletMap.panBy([distance, 0]);
}

function fitAllMapMarkers() {
  if (!leafletMap || !mapMarkers.length) return;
  const group = new L.featureGroup(mapMarkers);
  leafletMap.fitBounds(group.getBounds().pad(0.15));
}

function setMapLayerType(type, btnEl) {
  if (!leafletMap) return;
  if (type === 'satellite') {
    if (leafletMap.hasLayer(streetLayer)) leafletMap.removeLayer(streetLayer);
    satelliteLayer.addTo(leafletMap);
    currentLayerType = 'satellite';
  } else {
    if (leafletMap.hasLayer(satelliteLayer)) leafletMap.removeLayer(satelliteLayer);
    streetLayer.addTo(leafletMap);
    currentLayerType = 'street';
  }
  document.querySelectorAll('.map-layer-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

// --- MODAL DETAILED VIEW ---
let activeAudioSpot = null;

function openSpotDetails(spotId) {
  const spot = NASHIK_SPOTS.find(s => s.id === spotId);
  if (!spot) return;

  const lang = localStorage.getItem('safar_language') || 'en';
  const reviewsText = lang === 'mr' ? 'पुनरावलोकने' : (lang === 'hi' ? 'समीक्षाएं' : 'reviews');
  const contactText = lang === 'mr' ? 'संपर्क डेस्क:' : (lang === 'hi' ? 'संपर्क डेस्क:' : 'Contact Desk:');
  const tariffText = lang === 'mr' ? 'दर:' : (lang === 'hi' ? 'शुल्क:' : 'Tariff:');

  const spotName = (lang === 'mr' && spot.name_mr) ? spot.name_mr : ((lang === 'hi' && spot.name_hi) ? spot.name_hi : spot.name);
  const spotDesc = (lang === 'mr' && spot.desc_mr) ? spot.desc_mr : ((lang === 'hi' && spot.desc_hi) ? spot.desc_hi : spot.desc);
  const spotBadge = (lang === 'mr' && spot.badge_mr) ? spot.badge_mr : ((lang === 'hi' && spot.badge_hi) ? spot.badge_hi : spot.badge);

  activeAudioSpot = spot;
  document.getElementById('modal-img').src = spot.image;
  document.getElementById('modal-category-badge').textContent = spotBadge;
  document.getElementById('modal-title').textContent = spotName;

  let addrHtml = `<i class="fa-solid fa-location-dot"></i> ${spot.address}`;
  if (spot.phone) {
    addrHtml += `<br><span style="color:var(--accent-gold); display:inline-block; margin-top:6px; font-weight:600;"><i class="fa-solid fa-phone"></i> ${contactText} <a href="tel:${spot.phone}" style="color:var(--accent-gold); text-decoration:underline;">${spot.phone}</a></span>`;
  }
  if (spot.tariff) {
    addrHtml += ` &nbsp;•&nbsp; <span style="color:#10B981; font-weight:600;"><i class="fa-solid fa-tag"></i> ${tariffText} ${spot.tariff}</span>`;
  }

  document.getElementById('modal-address').innerHTML = addrHtml;
  document.getElementById('modal-desc').textContent = spotDesc;
  document.getElementById('modal-hours').textContent = spot.hours;
  document.getElementById('modal-rating').textContent = `${spot.rating} / 5.0 (${spot.reviews} ${reviewsText})`;
  document.getElementById('modal-gmaps-link').href = spot.mapUrl;

  const webLink = document.getElementById('modal-website-link');
  if (webLink) {
    if (spot.websiteUrl) {
      webLink.href = spot.websiteUrl;
      webLink.style.display = 'inline-flex';
    } else {
      webLink.style.display = 'none';
    }
  }

  // Interactive Spot Photo Gallery Showcase
  const galleryThumbContainer = document.getElementById('modal-gallery-thumbnails');
  if (galleryThumbContainer) {
    const photos = (spot.gallery && spot.gallery.length) ? spot.gallery : [
      spot.image,
      'images/trimbak.jpg',
      'images/sula.jpg',
      'images/gateway.jpg'
    ];
    galleryThumbContainer.innerHTML = photos.map((imgSrc, idx) => `
      <img src="${imgSrc}" class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="switchModalMainImage('${imgSrc}', this)" onerror="this.src='images/na.jpg'" title="View Related Photo ${idx+1}">
    `).join('');
  }

  const modal = document.getElementById('detail-modal');
  if (modal) modal.classList.add('active');
}

function switchModalMainImage(imgSrc, thumbEl) {
  const mainImg = document.getElementById('modal-img');
  if (mainImg) {
    mainImg.style.opacity = '0.3';
    setTimeout(() => {
      mainImg.src = imgSrc;
      mainImg.style.opacity = '1';
    }, 150);
  }
  if (thumbEl) {
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
  window.speechSynthesis.cancel();
}

function playModalAudio() {
  if (!activeAudioSpot) return;
  playAudioNarration(activeAudioSpot.name, activeAudioSpot.desc);
}

// --- AUDIO GUIDE SYNTHESIZER ---
function playAudioNarration(title, text) {
  if (!('speechSynthesis' in window)) {
    alert('Audio Speech Synthesis is not supported in your browser.');
    return;
  }

  window.speechSynthesis.cancel(); // Stop any active speech

  const utterance = new SpeechSynthesisUtterance(`${title}. ${text}`);
  utterance.rate = 0.95;
  utterance.pitch = 1.0;
  
  // Try to find an English voice
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-US') || v.lang.includes('en'));
  if (englishVoice) utterance.voice = englishVoice;

  window.speechSynthesis.speak(utterance);
}

// --- AI TRAVEL ASSISTANT ---
function getAiGreetingByLang() {
  const prefs = JSON.parse(localStorage.getItem('safar_preferences') || '{}');
  const lang = prefs.lang || 'English';

  if (lang === 'Marathi') {
    return 'नमस्कार! 🙏 सफार नाशिक AI ट्रॅव्हल असिस्टंटमध्ये तुमचे स्वागत आहे! <strong>त्र्यंबकेश्वर मंदिर</strong>, <strong>सुला व्हाइनयार्ड्स</strong>, <strong>पांडवलेणी</strong>, <strong>हॉटेल्स</strong>, <strong>सह्याद्री ट्रेक्स</strong> किंवा <strong>मिसळ स्पॉट्स</strong> बद्दल काहीही विचारू शकता.';
  } else if (lang === 'Hindi') {
    return 'नमस्ते! 🙏 सफार नासिक AI ट्रैवल गाइड में आपका स्वागत है। आप <strong>त्र्यंबकेश्वर मंदिर</strong>, <strong>सुला वाइनयार्ड्स</strong>, <strong>पांडवलेनी</strong>, <strong>होटल्स</strong>, <strong>सहाद्री ट्रैक्स</strong> या <strong>मिसल जॉइंट्स</strong> के बारे में कुछ भी पूछ सकते हैं!';
  } else {
    return 'Namaste! 🙏 Welcome to Safar Nashik Smart AI Assistant. Ask me anything about <strong>Trimbakeshwar Temple</strong>, <strong>Sula Vineyards</strong>, <strong>Pandavleni Caves</strong>, <strong>Hotels & Tariffs</strong>, <strong>Sahyadri Treks</strong>, <strong>Famous Misal Spots</strong>, or transport helplines!';
  }
}

function openAiModal(initialPrompt) {
  let modal = document.getElementById('ai-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'ai-modal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-card" style="max-width:700px;">
        <button class="modal-close" onclick="closeModal('ai-modal')">&times;</button>
        <div style="padding:20px 24px 16px 24px; background:linear-gradient(135deg, rgba(245,158,11,0.2), rgba(15,23,42,0.95)); border-bottom:1px solid var(--border-color); display:flex; align-items:center; gap:14px;">
          <div style="width:46px; height:46px; background:var(--accent-gold); color:#0F172A; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.4rem; box-shadow:0 4px 16px rgba(245,158,11,0.4);">
            <i class="fa-solid fa-robot"></i>
          </div>
          <div>
            <h3 style="margin:0; font-size:1.25rem; font-family:var(--font-primary);">Nashik Smart AI Assistant</h3>
            <span style="font-size:0.8rem; color:#10B981; font-weight:600;"><i class="fa-solid fa-circle"></i> Active & Ready 24/7</span>
          </div>
        </div>
        <div style="padding:20px;">
          <div class="ai-prompts" style="margin-bottom:16px; display:flex; gap:8px; flex-wrap:wrap;">
            <button class="prompt-btn" onclick="sendModalQuickPrompt('Plan a 1-day spiritual tour of Nashik and Trimbakeshwar')"><i class="fa-solid fa-gopuram"></i> 1-Day Spiritual Tour</button>
            <button class="prompt-btn" onclick="sendModalQuickPrompt('What are the top wine tasting spots and vineyard tours in Nashik?')"><i class="fa-solid fa-wine-glass"></i> Sula Vineyard Guide</button>
            <button class="prompt-btn" onclick="sendModalQuickPrompt('Where can I get the best authentic Chulivarchi Misal Pav in Nashik?')"><i class="fa-solid fa-bowl-food"></i> Misal Trail Guide</button>
            <button class="prompt-btn" onclick="sendModalQuickPrompt('How to reach Nashik by train, flight, or bus?')"><i class="fa-solid fa-bus"></i> Transport & Transit</button>
            <button class="prompt-btn" onclick="sendModalQuickPrompt('What are the best hotels and resorts in Nashik?')"><i class="fa-solid fa-hotel"></i> Hotels & Stay</button>
          </div>
          <div class="ai-chat-messages" id="modal-ai-chat-messages" style="height:320px; overflow-y:auto; padding:14px; background:rgba(0,0,0,0.25); border-radius:var(--border-radius-md); border:1px solid var(--border-color); margin-bottom:16px;">
            <div class="chat-message bot">
              <div class="msg-bubble" id="ai-modal-greeting">
                ${getAiGreetingByLang()}
              </div>
            </div>
          </div>
          <div class="ai-chat-input-wrapper" style="display:flex; gap:10px;">
            <input type="text" id="modal-ai-chat-input" class="form-control" placeholder="Ask anything about visiting Nashik..." onkeydown="if(event.key==='Enter') sendModalChatMessage()">
            <button class="btn btn-primary" onclick="sendModalChatMessage()">
              <i class="fa-solid fa-paper-plane"></i> Ask AI
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  } else {
    const greetingEl = document.getElementById('ai-modal-greeting');
    if (greetingEl) greetingEl.innerHTML = getAiGreetingByLang();
  }

  modal.classList.add('active');
  const inputEl = document.getElementById('modal-ai-chat-input');
  if (inputEl) {
    if (initialPrompt) {
      inputEl.value = initialPrompt;
      sendModalChatMessage();
    } else {
      inputEl.focus();
    }
  }
}

function sendModalQuickPrompt(text) {
  const inputEl = document.getElementById('modal-ai-chat-input');
  if (inputEl) {
    inputEl.value = text;
    sendModalChatMessage();
  }
}

function sendModalChatMessage() {
  const inputEl = document.getElementById('modal-ai-chat-input');
  const chatContainer = document.getElementById('modal-ai-chat-messages');
  if (!inputEl || !chatContainer) return;

  const text = inputEl.value.trim();
  if (!text) return;

  const userMsgDiv = document.createElement('div');
  userMsgDiv.className = 'chat-message user';
  userMsgDiv.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div>`;
  chatContainer.appendChild(userMsgDiv);

  inputEl.value = '';
  chatContainer.scrollTop = chatContainer.scrollHeight;

  const botMsgDiv = document.createElement('div');
  botMsgDiv.className = 'chat-message bot';
  botMsgDiv.innerHTML = `<div class="msg-bubble"><i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing Nashik travel guide...</div>`;
  chatContainer.appendChild(botMsgDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  setTimeout(() => {
    const aiResponse = generateNashikAiResponse(text);
    botMsgDiv.innerHTML = `<div class="msg-bubble">${aiResponse}</div>`;
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }, 500);
}

function sendQuickPrompt(promptText) {
  const inputEl = document.getElementById('ai-chat-input');
  if (inputEl) {
    inputEl.value = promptText;
    sendChatMessage();
  } else {
    openAiModal();
    sendModalQuickPrompt(promptText);
  }
}

function sendChatMessage() {
  const inputEl = document.getElementById('ai-chat-input');
  const chatContainer = document.getElementById('ai-chat-messages');
  if (!inputEl || !chatContainer) {
    openAiModal();
    return;
  }

  const text = inputEl.value.trim();
  if (!text) return;

  // Append User Message
  const userMsgDiv = document.createElement('div');
  userMsgDiv.className = 'chat-message user';
  userMsgDiv.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div>`;
  chatContainer.appendChild(userMsgDiv);

  inputEl.value = '';
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // Simulate AI Thinking
  const botMsgDiv = document.createElement('div');
  botMsgDiv.className = 'chat-message bot';
  botMsgDiv.innerHTML = `<div class="msg-bubble"><i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing Nashik travel guide...</div>`;
  chatContainer.appendChild(botMsgDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  setTimeout(() => {
    const aiResponse = generateNashikAiResponse(text);
    botMsgDiv.innerHTML = `<div class="msg-bubble">${aiResponse}</div>`;
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }, 500);
}

function generateNashikAiResponse(query) {
  const q = query.toLowerCase().trim();
  const lang = localStorage.getItem('safar_language') || 'en';

  if (lang === 'mr') {
    return generateNashikAiResponseMarathi(query, q);
  } else if (lang === 'hi') {
    return generateNashikAiResponseHindi(query, q);
  }

  // 1. Dynamic Spot Match from NASHIK_SPOTS (ENGLISH)
  if (typeof NASHIK_SPOTS !== 'undefined' && Array.isArray(NASHIK_SPOTS)) {
    const matchedSpot = NASHIK_SPOTS.find(spot => 
      q.includes(spot.name.toLowerCase()) || 
      (spot.id && q.includes(spot.id.toLowerCase()))
    );
    if (matchedSpot) {
      return `<strong>📍 ${escapeHtml(matchedSpot.name)}</strong><br>
      • <strong>Category:</strong> ${escapeHtml(matchedSpot.categoryLabel || matchedSpot.category)} (${escapeHtml(matchedSpot.badge || '')})<br>
      • <strong>Visitor Rating:</strong> ⭐ ${matchedSpot.rating} / 5.0 (${matchedSpot.reviews ? matchedSpot.reviews.toLocaleString() : 1000}+ reviews)<br>
      • <strong>Address:</strong> ${escapeHtml(matchedSpot.address)}<br>
      • <strong>Visiting Hours:</strong> ${escapeHtml(matchedSpot.hours)}<br>
      • <strong>Details:</strong> ${escapeHtml(matchedSpot.desc)}<br>
      <div style="margin-top:10px;">
        <a href="${matchedSpot.mapUrl}" target="_blank" class="btn btn-primary btn-sm"><i class="fa-solid fa-location-dot"></i> Open Google Maps Directions</a>
      </div>`;
    }
  }

  // 1b. Specific Tourist Question Intents (Fees, Rules, Accessibility, Spiciness, Nightlife, Safety, Timings)
  if (q.includes('price') || q.includes('cost') || q.includes('fee') || q.includes('ticket') || q.includes('charge') || q.includes('rate') || q.includes('entry') || q.includes('budget') || q.includes('cheap') || q.includes('free')) {
    if (q.includes('sula') || q.includes('wine')) {
      return `<strong>🍷 Sula Vineyards — Fee & Pricing Details:</strong><br>
      • <strong>Vineyard Tour & Tasting Pass:</strong> ~₹400 – ₹500 per person (includes 45-min guided tour of barrel rooms & tasting 5–6 wine variants).<br>
      • <strong>Rooftop Dining (Little Italy / Rasoda):</strong> ₹800 – ₹1,500 for two.<br>
      • <strong>Resort Room (The Source at Sula):</strong> ₹9,000 – ₹18,000 / Night.`;
    }
    if (q.includes('pandavleni') || q.includes('cave')) {
      return `<strong>🗿 Pandavleni Caves — Entry Fee:</strong><br>
      • <strong>Ticket Price:</strong> Nominal entrance fee of ₹25 per person (Free for children below 15 years).<br>
      • <strong>Parking:</strong> Free street parking near base.`;
    }
    if (q.includes('trimbak')) {
      return `<strong>🚩 Trimbakeshwar Temple — Entry & VIP Passes:</strong><br>
      • <strong>General Line Darshan:</strong> Free of charge.<br>
      • <strong>VIP Express Pass:</strong> ₹200 per person available at official temple trust counters.<br>
      • <strong>Pooja / Abhisheka Fees:</strong> Performed by registered priests (varies from ₹500 to ₹2,500 depending on rituals).`;
    }
    return `<strong>💰 Nashik Travel Budget & Ticket Prices Overview:</strong><br>
    • <strong>Temples & Ghats (Trimbak, Ramkund, Kalaram):</strong> Free General Entry (VIP Trimbak Darshan: ₹200).<br>
    • <strong>Pandavleni Caves:</strong> Entry ₹25.<br>
    • <strong>Sula Wine Tasting & Tour:</strong> ~₹400 per person.<br>
    • <strong>Famous Misal Pav:</strong> ₹80 – ₹150 per thali.<br>
    • <strong>Hotels & Lodges:</strong> Budget ₹500–₹1,500/night; Luxury 5-Star ₹7,500–₹14,000/night.<br>
    • <strong>Local City Bus (Citilinc):</strong> ₹15 – ₹40 across city routes.`;
  }

  if (q.includes('stair') || q.includes('step') || q.includes('climb') || q.includes('senior') || q.includes('elderly') || q.includes('wheelchair') || q.includes('handicap') || q.includes('kid') || q.includes('family')) {
    if (q.includes('harihar')) {
      return `<strong>⚠️ Harihar Fort — Steep Staircase & Accessibility Warning:</strong><br>
      • <strong>Climbing Steps:</strong> Features world-famous <strong>80-degree near-vertical rock-cut stairs</strong>.<br>
      • <strong>Senior Citizens & Young Kids:</strong> <strong>NOT recommended</strong> due to steep height exposure and narrow handholds.<br>
      • <strong>Fitness Required:</strong> High. Sturdy shoes required.`;
    }
    if (q.includes('pandavleni')) {
      return `<strong>🗿 Pandavleni Caves — Stairs & Climb Info:</strong><br>
      • <strong>Stairs Count:</strong> Approx <strong>200 to 250 stone steps</strong> up Trivashmi Hill (~15-20 mins hike).<br>
      • <strong>Senior Citizens & Kids:</strong> Doable for moderately active seniors; resting benches available along the path. Not wheelchair accessible.`;
    }
    if (q.includes('trimbak') || q.includes('muktidham') || q.includes('ramkund')) {
      return `<strong>♿ Senior Citizen & Family Accessibility:</strong><br>
      • <strong>Muktidham Temple:</strong> 100% Flat Rajasthani marble flooring — Highly recommended for seniors & wheelchair users.<br>
      • <strong>Trimbakeshwar Temple:</strong> Flat stone paved corridors. Wheelchairs available at gate counters.<br>
      • <strong>Ramkund Ghats:</strong> Easy walking along Godavari banks with gentle steps down to water.`;
    }
  }

  if (q.includes('dress') || q.includes('cloth') || q.includes('wear') || q.includes('rule') || q.includes('camera') || q.includes('photo') || q.includes('locker') || q.includes('shoe')) {
    return `<strong>👕 Dress Code & Photography Rules in Nashik:</strong><br>
    • <strong>Trimbakeshwar Temple:</strong> Traditional dress compulsory for inner sanctum touch darshan (Dhoti/Kurta for Men; Saree/Salwar for Women). Mobile phones, cameras & leather items not allowed inside (Lockers available at gate).<br>
    • <strong>Kalaram Mandir & Muktidham:</strong> Modest casual clothing allowed. Photography permitted in outer courtyard; restricted inside inner sanctum.<br>
    • <strong>Sula Vineyards & Resorts:</strong> Casual, smart-casual or party wear allowed. Camera/mobile photography fully encouraged!`;
  }

  if (q.includes('night') || q.includes('evening') || q.includes('late') || q.includes('dark')) {
    return `<strong>🌙 Top Night & Evening Activities in Nashik:</strong><br>
    1. <strong>7:00 PM Godavari Aarti at Ramkund:</strong> Floating oil lamps & Vedic mantras on riverbanks.<br>
    2. <strong>Sula Vineyards Rooftop Lounge (Till 11:00 PM):</strong> Wine tasting, Italian dining & illuminated vineyard ambiance.<br>
    3. <strong>Muktidham Temple Lighting (Till 8:00 PM):</strong> Pure white marble illuminated by warm golden lights.<br>
    4. <strong>College Road & City Centre Mall:</strong> Lively evening hangout for youth, cafes & street food.`;
  }

  if (q.includes('spicy') || q.includes('mild') || q.includes('jain') || q.includes('veg')) {
    return `<strong>🌶️ Nashik Food & Misal Spiciness Guide:</strong><br>
    • <strong>Mild / Family Friendly (Less Spicy):</strong><br>
      - <em>Sadhana Chulivarchi Misal:</em> Served with papad, jaggery & buffalo buttermilk to balance spice. (Medium/mild gravy on request).<br>
      - <em>Vihar Misal (Gangapur Rd):</em> Delicious, well-balanced mild flavor.<br>
    • <strong>Authentic Extra Spicy (Kala Masala):</strong><br>
      - <em>Ambika Hotel Misal (Panchavati):</em> Fiery pitch-black gravy (Kala Masala).<br>
    • <strong>100% Pure Veg & Jain Options:</strong> Available at <em>Shree Rajbhog Thali</em> and <em>Panchavati Yatri Thali</em>.`;
  }

  if (q.includes('safe') || q.includes('safety') || q.includes('female') || q.includes('woman') || q.includes('solo')) {
    return `<strong>🛡️ Tourist Safety in Nashik:</strong><br>
    • Nashik is officially rated as <strong>one of the safest cities in Maharashtra</strong> for families, women, and solo travelers.<br>
    • <strong>24/7 Transport:</strong> Uber, Ola, Citilinc city electric buses, and registered autos operate safely across city zones.<br>
    • <strong>Emergency Contacts:</strong> Police: <strong>112</strong> | Tourist Police Desk: <strong>+91 253 230 5200</strong>.`;
  }

  // 2. Nationwide City Distance & Travel Knowledge (Mumbai, Pune, Shirdi, Delhi, Surat, Hyderabad, Bangalore, Nagpur, Goa, etc.)
  if (q.includes('mumbai')) {
    return `<strong>🚗 Travel Guide: Mumbai ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 165 km | <strong>Travel Time:</strong> 3 to 3.5 Hours.<br>
    • <strong>By Road:</strong> Via NH160 (Mumbai-Nashik Expressway / Kasara Ghat) or Samruddhi Mahamarg.<br>
    • <strong>By Train:</strong> 25+ daily trains from Mumbai CSMT / Dadar / Thane to Nashik Road (NK). <em>Popular trains: Panchavati Express (12109), Rajya Rani Express, Deccan Queen (3.5 hrs).</em><br>
    • <strong>By Air:</strong> Connecting flights or 24/7 direct highway cabs.`;
  }

  if (q.includes('pune')) {
    return `<strong>🚌 Travel Guide: Pune ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 210 km | <strong>Travel Time:</strong> 4.5 Hours.<br>
    • <strong>By Road:</strong> Via NH60 (Pune-Nashik Highway via Narayangaon & Sangamner).<br>
    • <strong>By Bus:</strong> MSRTC Shivneri AC Volvo & electric buses depart every 30 minutes from Shivajinagar & Swargate (Pune).<br>
    • <strong>By Train:</strong> Daily express trains (Pune-Nizamuddin Express / Maharashtra Express).`;
  }

  if (q.includes('shirdi')) {
    return `<strong>🚩 Travel Guide: Shirdi ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 85 km | <strong>Travel Time:</strong> 1.5 Hours.<br>
    • <strong>By Road:</strong> Via SH7 / Samruddhi Expressway.<br>
    • <strong>Ideal Combination Pilgrimage:</strong> Trimbakeshwar 12th Jyotirlinga (Nashik) + Shirdi Sai Baba Temple. Direct MSRTC & taxi services run 24/7.`;
  }

  if (q.includes('delhi') || q.includes('ncr')) {
    return `<strong>✈️ Travel Guide: New Delhi ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 1,250 km.<br>
    • <strong>By Air:</strong> Direct non-stop flight from New Delhi (DEL) to Nashik Ozar Airport (ISK) (~2 hrs 15 mins).<br>
    • <strong>By Train:</strong> Rajdhani & Superfast Express trains from New Delhi / Hazrat Nizamuddin to Nashik Road (NK) (18-20 hrs).`;
  }

  if (q.includes('hyderabad')) {
    return `<strong>✈️ Travel Guide: Hyderabad ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 620 km.<br>
    • <strong>By Air:</strong> Direct non-stop flight from Rajiv Gandhi Intl Airport (HYD) to Nashik Ozar Airport (ISK) (~1 hr 30 mins).<br>
    • <strong>By Road:</strong> 11-12 hrs via NH65 & NH160.`;
  }

  if (q.includes('bangalore') || q.includes('bengaluru')) {
    return `<strong>✈️ Travel Guide: Bengaluru ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 1,000 km.<br>
    • <strong>By Air:</strong> Direct flights or connecting via Mumbai/Pune to Nashik Ozar Airport (ISK).<br>
    • <strong>By Train:</strong> Karnataka Express & Udyan Express via Central Railway to Nashik Road (NK).`;
  }

  if (q.includes('surat') || q.includes('gujarat') || q.includes('ahmedabad') || q.includes('vadodara')) {
    return `<strong>🚗 Travel Guide: Gujarat (Surat / Ahmedabad) ➔ Nashik</strong><br>
    • <strong>Surat to Nashik:</strong> 230 km (4 hrs via NH848 / Saputara Ghat). Direct Tapti Ganga & Surat-Nashik trains.<br>
    • <strong>Ahmedabad to Nashik:</strong> 475 km (8 hrs via NH48) or direct non-stop flight to Nashik Ozar Airport (ISK).<br>
    • <strong>Vadodara to Nashik:</strong> 360 km (6.5 hrs via NH48).`;
  }

  if (q.includes('nagpur') || q.includes('vidarbha') || q.includes('aurangabad') || q.includes('sambhajinagar')) {
    return `<strong>🛣️ Travel Guide: Nagpur / Chhatrapati Sambhajinagar ➔ Nashik</strong><br>
    • <strong>Nagpur to Nashik:</strong> 550 km | 6.5 Hours via the Samruddhi Mahamarg Super Expressway (HBTSM).<br>
    • <strong>Aurangabad (Chhatrapati Sambhajinagar) to Nashik:</strong> 180 km | 3 Hours via Samruddhi Mahamarg / NH753F (Direct route to Ajanta & Ellora caves).`;
  }

  if (q.includes('goa')) {
    return `<strong>🌴 Travel Guide: Goa ➔ Nashik</strong><br>
    • <strong>Distance:</strong> 650 km | 11 Hours via NH48.<br>
    • <strong>By Air:</strong> Connecting flights to Nashik Ozar Airport (ISK) or express train via Panvel.`;
  }

  if (q.includes('how far') || q.includes('distance between') || q.includes('km') || q.includes('matrix') || q.includes('calculator')) {
    return `<strong>🗺️ Nashik Inter-Spot & City Distance Matrix:</strong><br>
    • <strong>From Nashik CBS / City Center to:</strong><br>
      - <em>Trimbakeshwar Temple:</em> 30 km (45 mins)<br>
      - <em>Sula Vineyards:</em> 14 km (25 mins)<br>
      - <em>Pandavleni Caves:</em> 9 km (15 mins)<br>
      - <em>Anjaneri Hill (Hanuman Birthplace):</em> 20 km (30 mins)<br>
      - <em>Harihar Fort Base (Nirguidpada):</em> 40 km (60 mins)<br>
      - <em>Kalsubai Peak Base (Bari):</em> 60 km (90 mins)<br>
      - <em>Ozar Airport (ISK):</em> 15 km (25 mins)<br>
      - <em>Nashik Road Railway Station (NK):</em> 9 km (18 mins)<br>
      - <em>Someshwar Temple & Falls:</em> 7 km (12 mins)<br>
      - <em>Muktidham Temple:</em> 9 km (15 mins)<br>
      - <em>Ramkund & Panchavati:</em> 3 km (8 mins)<br>
      - <em>Shirdi Sai Baba Temple:</em> 85 km (90 mins)<br>
      - <em>Bhandardara Lake & Dam:</em> 70 km (90 mins)<br>
      - <em>Saputara Hill Station (Gujarat Border):</em> 75 km (90 mins)`;
  }

  // 3. General Transport & Transit Overview
  if (q.includes('transport') || q.includes('transit') || q.includes('airport') || q.includes('flight') || q.includes('train') || q.includes('station') || q.includes('bus') || q.includes('reach') || q.includes('distance') || q.includes('cab') || q.includes('uber') || q.includes('ola') || q.includes('citilinc') || q.includes('auto')) {
    return `<strong>🚆 How to Reach & Transport Guide for Nashik:</strong><br>
    • <strong>By Air:</strong> Ozar Airport (ISK) — 15 km from Nashik. Direct flights to Mumbai, Pune, Delhi, Ahmedabad, and Hyderabad.<br>
    • <strong>By Train:</strong> Nashik Road Railway Station (NK) — 9 km from city center. Central Railway connected 24/7 with express trains from Mumbai CSMT/Lokmanya Tilak & Pune.<br>
    • <strong>By Bus:</strong> Central Bus Stand (CBS) & Thakkar Bazaar MSRTC Terminals for Shivneri Volvo & electric buses.<br>
    • <strong>Key Distances from Major Cities:</strong><br>
      - <em>Mumbai:</em> 165 km (3.5 hrs via Samruddhi Mahamarg / NH160)<br>
      - <em>Pune:</em> 210 km (4.5 hrs via NH60)<br>
      - <em>Shirdi:</em> 85 km (1.5 hrs via SH7)<br>
      - <em>Surat:</em> 230 km (4 hrs via NH848)<br>
      - <em>New Delhi:</em> 1,250 km (2.15 hrs flight / 19 hrs train)<br>
      - <em>Hyderabad:</em> 620 km (1.5 hrs direct flight)<br>
    • <strong>Local City Commute:</strong> 24/7 Uber & Ola cabs, Citilinc electric city buses, and local auto stands.`;
  }

  // 3. Hotels, Stays, Tariffs & Accommodation
  if (q.includes('hotel') || q.includes('stay') || q.includes('resort') || q.includes('taj') || q.includes('gateway') || q.includes('radisson') || q.includes('express inn') || q.includes('panchavati yatri') || q.includes('dharamshala') || q.includes('tariff') || q.includes('price') || q.includes('room') || q.includes('booking')) {
    return `<strong>🏨 Nashik Hotels, Resorts & Accommodation Guide:</strong><br>
    • <strong>Luxury 5-Star Resorts:</strong><br>
      - <em>The Gateway Hotel Ambad (Taj):</em> 11-acre luxury resort with spa & pool. Tariff: ₹7,500 – ₹14,000 / Night.<br>
      - <em>Radisson Blu Resort & Spa:</em> 5-Star wellness resort facing mountain peaks. Tariff: ₹8,000 – ₹16,000 / Night.<br>
      - <em>The Source at Sula:</em> Vineyard resort surrounded by grape vines. Tariff: ₹9,000 – ₹18,000 / Night.<br>
    • <strong>4-Star & Mid-Range Stays:</strong><br>
      - <em>Express Inn Nashik:</em> Highway luxury hotel at Pathardi Phata. Tariff: ₹4,200 – ₹8,500 / Night.<br>
      - <em>Soma Regenta Vineyard Resort:</em> Infinity pool facing Gangapur backwaters. Tariff: ₹6,500 – ₹12,000 / Night.<br>
    • <strong>Budget & Family Stays:</strong><br>
      - <em>Swiss Traffalgaar & Panchavati Yatri:</em> City center stays near bus stand. Tariff: ₹1,200 – ₹3,500 / Night.<br>
      - <em>Trimbakeshwar Dharamshalas & MTDC:</em> Pilgrim rooms near temple. Tariff: ₹400 – ₹1,200 / Night.`;
  }

  // 4. Wineries, Wine Tasting & Sula
  if (q.includes('sula') || q.includes('wine') || q.includes('winery') || q.includes('tasting') || q.includes('vineyard') || q.includes('york') || q.includes('soma') || q.includes('grover')) {
    return `<strong>🍷 Nashik Wine Capital & Vineyard Guide:</strong><br>
    • <strong>Sula Vineyards (Govardhan Shivar):</strong> India’s premier winery. Guided 45-min vineyard tours, barrel room wine tasting (6 wine variants for ~₹400), Little Italy & Rasoda rooftop dining.<br>
    • <strong>York Winery:</strong> Adjacent to Sula on Gangapur Dam backwaters. Famous for craft Shiraz and sunset tasting deck.<br>
    • <strong>Soma Vine Village:</strong> Luxury villas, infinity pool, grape stomping events & wine tasting.<br>
    • <strong>Grover Zampa & Vallonne Vineyards:</strong> Boutique French-style estate wineries in Sanjegaon.<br>
    • <strong>Best Visiting Hours:</strong> 11:30 AM to 7:00 PM (Best sunset views at 5:30 PM).`;
  }

  // 5. Misal Trail & Food
  if (q.includes('misal') || q.includes('food') || q.includes('eat') || q.includes('restaurant') || q.includes('grape embassy') || q.includes('sadhana') || q.includes('ambika') || q.includes('chivda') || q.includes('dish') || q.includes('lunch') || q.includes('dinner') || q.includes('breakfast')) {
    return `<strong>🌶️ Legendary Nashik Misal & Culinary Guide:</strong><br>
    1. <strong>Grape Embassy Misal:</strong> Dine under lush hanging grape arbors with spicy tarri misal & fresh grape juice.<br>
    2. <strong>Sadhana Chulivarchi Misal:</strong> Slow-cooked on traditional clay stoves, served with roasted papad, jaggery & buffalo buttermilk.<br>
    3. <strong>Ambika Hotel Misal:</strong> World-famous pitch-black spicy gravy (Kala Masala Misal) in Panchavati since 1970.<br>
    4. <strong>Mamachya Gallitil Misal:</strong> Historic 1950s street-style misal in Old Nashik lanes.<br>
    5. <strong>Shree Krishna Vijay & Vihar Misal:</strong> Panchavati Karanja student & traveler favorite.<br>
    6. <strong>Iconic Snacks to Buy:</strong> Kondaji Chivda (MG Road) & Modak / Puran Poli from Panchavati sweet shops.`;
  }

  // 6. Treks, Forts & Sahyadri Adventures
  if (q.includes('trek') || q.includes('fort') || q.includes('kalsubai') || q.includes('harihar') || q.includes('sandhan') || q.includes('anjaneri') || q.includes('brahmagiri') || q.includes('height') || q.includes('climb') || q.includes('mountain') || q.includes('adventure')) {
    return `<strong>🏔️ Top Sahyadri Treks & Forts around Nashik:</strong><br>
    1. <strong>Harihar Fort (3,676 Ft / 1,120 m):</strong> World-famous 80° vertical rock-cut stone staircases. 40 km from Nashik.<br>
    2. <strong>Kalsubai Peak (5,400 Ft / 1,646 m):</strong> Highest Peak in Maharashtra with steel ladder climbs. 60 km from Nashik.<br>
    3. <strong>Anjaneri Hill (4,265 Ft / 1,300 m):</strong> Sacred birthplace of Lord Hanuman with cave temples & heart lake.<br>
    4. <strong>Sandhan Valley (200 Ft Canyon):</strong> Thrilling 200 ft rock-cut canyon gorge rappelling near Bhandardara.<br>
    5. <strong>Brahmagiri Hill (4,248 Ft):</strong> Source of River Godavari starting above Trimbakeshwar Temple.<br>
    6. <strong>AMK Forts (Alang-Madan-Kulang):</strong> Toughest Sahyadri rock climbing trio.<br>
    7. <strong>Tringalwadi & Ramshej Forts:</strong> Scenic monsoon treks with ancient Maratha history.`;
  }

  // 7. Spiritual, Temples, Panchavati & Trimbakeshwar
  if (q.includes('spiritual') || q.includes('temple') || q.includes('trimbak') || q.includes('jyotirlinga') || q.includes('1-day') || q.includes('panchavati') || q.includes('kalaram') || q.includes('ramkund') || q.includes('muktidham') || q.includes('dress code') || q.includes('godavari') || q.includes('darshan') || q.includes('aarti')) {
    return `<strong>🚩 Nashik Spiritual & Temple Guide:</strong><br>
    • <strong>Trimbakeshwar Jyotirlinga (30 km):</strong> One of the 12 sacred Shiva Jyotirlingas in India. Timings: 5:30 AM – 9:00 PM. <em>Dress Code: Traditional attire (Dhoti/Kurta required for inner sanctum touch darshan).</em><br>
    • <strong>Panchavati & Ramkund:</strong> Holy Godavari dip site where Lord Rama stayed during exile. Daily Evening Godavari Aarti at 7:00 PM.<br>
    • <strong>Kalaram Mandir:</strong> Ancient 1788 black-stone temple of Lord Rama.<br>
    • <strong>Muktidham Temple:</strong> Pure white Rajasthani marble complex housing replicas of all 12 Jyotirlingas.<br>
    • <strong>Someshwar Temple:</strong> Serene Shiva temple with Dudhsagar waterfall views.`;
  }

  // 8. Best Season & Weather
  if (q.includes('season') || q.includes('weather') || q.includes('best time') || q.includes('monsoon') || q.includes('winter') || q.includes('summer') || q.includes('month') || q.includes('when')) {
    return `<strong>🌤️ Best Season & Weather to Visit Nashik:</strong><br>
    • <strong>Winter (October to February) — BEST OVERALL:</strong> Pleasant temperatures (12°C to 28°C). Ideal for Sula vineyard grape harvest, wine tasting, and temple visits.<br>
    • <strong>Monsoon (July to September) — BEST FOR TREKS:</strong> Lush greenery, misty hills, overflowing Someshwar & Vihigaon waterfalls. Perfect for Harihar & Kalsubai treks.<br>
    • <strong>Summer (March to June):</strong> Warm (24°C to 38°C). Good for early morning temple darshan and air-conditioned vineyard stays.`;
  }

  // 9. Shopping & Souvenirs
  if (q.includes('shop') || q.includes('shopping') || q.includes('buy') || q.includes('souvenir') || q.includes('saree') || q.includes('paithani') || q.includes('market') || q.includes('chivda')) {
    return `<strong>🛍️ Nashik Shopping & Souvenirs Guide:</strong><br>
    • <strong>Kondaji Chivda:</strong> Authentic Nashik spicy beaten-rice snack (available on MG Road).<br>
    • <strong>Fresh Grapes & Raisins:</strong> Export quality Thompson seedless grapes directly from vineyard stalls.<br>
    • <strong>Yeola Paithani Silk Sarees:</strong> World-famous handwoven gold Zari peacock Paithani sarees (Saraf Bazar & City stores).<br>
    • <strong>Sula Wine Bottles:</strong> Take home estate-bottled Cabernet Sauvignon & Chenin Blanc from winery boutiques.`;
  }

  // 10. Emergency, Helplines & Safety
  if (q.includes('police') || q.includes('emergency') || q.includes('help') || q.includes('ambulance') || q.includes('hospital') || q.includes('safe') || q.includes('safety') || q.includes('helpline')) {
    return `<strong>🛡️ Emergency 24/7 Helplines in Nashik:</strong><br>
    • <strong>Police Helpline:</strong> 112 / 100<br>
    • <strong>Ambulance Helpline:</strong> 108<br>
    • <strong>MSRTC Bus Helpline:</strong> 1800 22 1250<br>
    • <strong>Nashik Tourist Desk:</strong> +91 253 230 5200<br>
    • <strong>Nashik Road Railway Station:</strong> 139<br>
    <em>Nashik is widely recognized as one of the safest tourist cities in Maharashtra for families & solo travelers.</em>`;
  }

  // 11. Multi-Day Itineraries
  if (q.includes('2-day') || q.includes('3-day') || q.includes('itinerary') || q.includes('plan') || q.includes('schedule') || q.includes('weekend')) {
    return `<strong>🗺️ 2-Day Complete Nashik Weekend Itinerary:</strong><br>
    • <strong>DAY 1 (Spiritual & Cultural):</strong><br>
      - 7:00 AM: Darshan at Trimbakeshwar Jyotirlinga.<br>
      - 11:30 AM: Explore Panchavati, Kalaram Temple & Sita Gufa.<br>
      - 1:30 PM: Lunch at Sadhana Chulivarchi Misal.<br>
      - 4:00 PM: Pandavleni Buddhist Caves sunset hike.<br>
      - 7:00 PM: Evening Godavari Aarti at Ramkund Ghats.<br>
    • <strong>DAY 2 (Wineries & Heritage):</strong><br>
      - 10:30 AM: Someshwar Shiva Temple & Waterfall.<br>
      - 12:00 PM: Sula Vineyards tour & barrel room wine tasting.<br>
      - 3:00 PM: Italian lunch at Sula rooftop lounge / York Winery.<br>
      - 6:00 PM: Muktidham Temple visit & shopping at MG Road for Kondaji Chivda.`;
  }

  // Fallback default response
  return `Namaste! 🙏 I am your Nashik Smart AI Assistant. Ask me anything about:<br>
  • <strong>Spiritual:</strong> Trimbakeshwar Jyotirlinga, Panchavati, Ramkund, Kalaram Temple & Muktidham.<br>
  • <strong>Wineries:</strong> Sula Vineyards, York Winery, Soma Village tours & tasting fees.<br>
  • <strong>Culinary:</strong> Grape Embassy, Sadhana Chulivarchi Misal & Kondaji Chivda.<br>
  • <strong>Treks:</strong> Harihar Fort 80° stair trek, Kalsubai Peak, Anjaneri & Sandhan Valley.<br>
  • <strong>Hotels & Transport:</strong> Taj Gateway, Express Inn, Ozar Airport & Railway Station.`;
}

function generateNashikAiResponseMarathi(query, q) {
  if (typeof NASHIK_SPOTS !== 'undefined' && Array.isArray(NASHIK_SPOTS)) {
    const matchedSpot = NASHIK_SPOTS.find(spot => 
      q.includes(spot.name.toLowerCase()) || 
      (spot.id && q.includes(spot.id.toLowerCase()))
    );
    if (matchedSpot) {
      return `<strong>📍 ${escapeHtml(matchedSpot.name)} (नाशिक पर्यटन मार्गदर्शक)</strong><br>
      • <strong>श्रेणी:</strong> ${escapeHtml(matchedSpot.categoryLabel || matchedSpot.category)} (${escapeHtml(matchedSpot.badge || '')})<br>
      • <strong>पर्यटक रेटिंग:</strong> ⭐ ${matchedSpot.rating} / 5.0 (${matchedSpot.reviews ? matchedSpot.reviews.toLocaleString() : 1000}+ पुनरावलोकने)<br>
      • <strong>पत्ता:</strong> ${escapeHtml(matchedSpot.address)}<br>
      • <strong>दर्शनाची वेळ:</strong> ${escapeHtml(matchedSpot.hours)}<br>
      • <strong>माहिती:</strong> ${escapeHtml(matchedSpot.desc)}<br>
      <div style="margin-top:10px;">
        <a href="${matchedSpot.mapUrl}" target="_blank" class="btn btn-primary btn-sm"><i class="fa-solid fa-location-dot"></i> गुगल मॅप्सवर दिशा पहा</a>
      </div>`;
    }
  }

  if (q.includes('price') || q.includes('cost') || q.includes('fee') || q.includes('ticket') || q.includes('charge') || q.includes('rate') || q.includes('entry') || q.includes('budget') || q.includes('cheap') || q.includes('free') || q.includes('तिकीट') || q.includes('दर') || q.includes('पैसे')) {
    if (q.includes('sula') || q.includes('wine')) {
      return `<strong>🍷 सुला वाइनयार्ड्स — तिकीट आणि शुल्क:</strong><br>
      • <strong>वाइनयार्ड टूर आणि टेस्टींग पास:</strong> ~₹४०० – ₹५०० प्रति व्यक्ती (४५ मिनिटांची वाइन बॅरेल रूम टूर आणि ५-६ वाइन प्रकार चाखणे समाविष्ट).<br>
      • <strong>रूफटॉप डायनिंग:</strong> ₹८०० – ₹१,५०० दोन व्यक्तींसाठी.<br>
      • <strong>रिसोर्ट रूम (द सोर्स अॅट सुला):</strong> ₹९,००० – ₹१८,००० / रात्र.`;
    }
    if (q.includes('trimbak')) {
      return `<strong>🚩 त्र्यंबकेश्वर मंदिर — दर्शन तिकीट आणि पास:</strong><br>
      • <strong>सर्वसामान्य रांग दर्शन:</strong> मोफत.<br>
      • <strong>व्हीआयपी एक्स्प्रेस पास:</strong> ₹२०० प्रति व्यक्ती (मंदिर ट्रस्टच्या काउंटरवर उपलब्ध).`;
    }
    return `<strong>💰 नाशिक प्रवास बजेट आणि तिकीट दर:</strong><br>
    • <strong>मंदिरे व घाट (त्र्यंबकेश्वर, रामकुंड, काळाराम):</strong> मोफत (व्हीआयपी त्र्यंबक दर्शन: ₹२००).<br>
    • <strong>पांडवलेणी बौद्ध गुहा:</strong> तिकीट दर ₹२५.<br>
    • <strong>सुला वाइन टेस्टींग:</strong> ~₹४०० प्रति व्यक्ती.<br>
    • <strong>प्रसिद्ध मिसळ पाव:</strong> ₹८० – ₹१५० प्रति थाळी.<br>
    • <strong>हॉटेल्स व निवास:</strong> बजेट स्टेश ₹५००–₹१,५००/रात्र; लक्झरी ५-स्टार ₹७,५००–₹१४,०००/रात्र.`;
  }

  if (q.includes('misal') || q.includes('food') || q.includes('eat') || q.includes('मिसळ') || q.includes('जेवण')) {
    return `<strong>🌶️ नाशिक मिसळ आणि खाद्यसंस्कृती मार्गदर्शक:</strong><br>
    • <strong>साधना चुलीवरची मिसळ (आनंदवल्ली):</strong> मातीच्या चुलीवर तयार केलेली मिसळ, पापड, गूळ व म्हशीच्या ताकासह सर्व्ह केली जाते.<br>
    • <strong>अंबिका हॉटेल मिसळ (पंचवटी):</strong> अस्सल काळा मसाल्याची खमंग व तिखट मिसळ.<br>
    • <strong>ग्रेप एम्बेसी मिसळ:</strong> द्राक्षाच्या बागेतील निसर्गरम्य वातावरणात मिसळचा आस्वाद.`;
  }

  if (q.includes('mumbai') || q.includes('pune') || q.includes('shirdi') || q.includes('मुंबई') || q.includes('पुणे') || q.includes('शिर्डी')) {
    return `<strong>🚗 नाशिक प्रवास मार्ग व अंतर:</strong><br>
    • <strong>मुंबई ➔ नाशिक:</strong> १६५ किमी (३ ते ३.५ तास) | महामार्ग NH160 किंवा पंचवटी एक्स्प्रेस रेल्वे.<br>
    • <strong>पुणे ➔ नाशिक:</strong> २१० किमी (४.५ तास) | दर ३० मिनिटांनी पुणे-नाशिक शिवनेरी एसी बस.<br>
    • <strong>शिर्डी ➔ नाशिक:</strong> ८५ किमी (१.५ तास) | समृद्धी महामार्ग किंवा थेट एसटी बस.`;
  }

  return `<strong>🙏 सफार नाशिक AI असिस्टंट (मराठी):</strong><br>
  नमस्कार! मी तुमचा नाशिक AI मार्गदर्शक आहे. तुम्ही मला <strong>त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर</strong>, <strong>सुला वाइनयार्ड्स</strong>, <strong>पांडवलेणी</strong>, <strong>प्रसिद्ध चुलिवरची मिसळ</strong>, <strong>हॉटेल्स</strong> आणि <strong>सह्याद्री ट्रेक्स</strong> बद्दल काहीही विचारू शकता!`;
}

function generateNashikAiResponseHindi(query, q) {
  if (typeof NASHIK_SPOTS !== 'undefined' && Array.isArray(NASHIK_SPOTS)) {
    const matchedSpot = NASHIK_SPOTS.find(spot => 
      q.includes(spot.name.toLowerCase()) || 
      (spot.id && q.includes(spot.id.toLowerCase()))
    );
    if (matchedSpot) {
      return `<strong>📍 ${escapeHtml(matchedSpot.name)} (नासिक गाइड)</strong><br>
      • <strong>श्रेणी:</strong> ${escapeHtml(matchedSpot.categoryLabel || matchedSpot.category)} (${escapeHtml(matchedSpot.badge || '')})<br>
      • <strong>पर्यटक रेटिंग:</strong> ⭐ ${matchedSpot.rating} / 5.0 (${matchedSpot.reviews ? matchedSpot.reviews.toLocaleString() : 1000}+ समीक्षाएं)<br>
      • <strong>पता:</strong> ${escapeHtml(matchedSpot.address)}<br>
      • <strong>दर्शन समय:</strong> ${escapeHtml(matchedSpot.hours)}<br>
      • <strong>विवरण:</strong> ${escapeHtml(matchedSpot.desc)}<br>
      <div style="margin-top:10px;">
        <a href="${matchedSpot.mapUrl}" target="_blank" class="btn btn-primary btn-sm"><i class="fa-solid fa-location-dot"></i> गूगल मैप्स दिशा-निर्देश देखें</a>
      </div>`;
    }
  }

  if (q.includes('price') || q.includes('cost') || q.includes('fee') || q.includes('ticket') || q.includes('charge') || q.includes('rate') || q.includes('entry') || q.includes('budget') || q.includes('cheap') || q.includes('free') || q.includes('टिकट') || q.includes('दर') || q.includes('शुल्क')) {
    if (q.includes('sula') || q.includes('wine')) {
      return `<strong>🍷 सुला वाइनयार्ड्स — टिकट और शुल्क:</strong><br>
      • <strong>वाइनयार्ड टूर और टेस्टिंग पास:</strong> ~₹400 – ₹500 प्रति व्यक्ति (45 मिनट वाइन बैरल टूर और 5-6 वाइन चखना शामिल)।<br>
      • <strong>रूफटॉप डाइनिंग:</strong> ₹800 – ₹1,500 दो लोगों के लिए।<br>
      • <strong>रिसॉर्ट रूम (द सोर्स एट सुला):</strong> ₹9,000 – ₹18,000 / रात।`;
    }
    if (q.includes('trimbak')) {
      return `<strong>🚩 त्र्यंबकेश्वर मंदिर — दर्शन टिकट और पास:</strong><br>
      • <strong>सामान्य पंक्ति दर्शन:</strong> निःशुल्क।<br>
      • <strong>वीआईपी एक्सप्रेस पास:</strong> ₹200 प्रति व्यक्ति (मंदिर काउंटर पर उपलब्ध)।`;
    }
    return `<strong>💰 नासिक यात्रा बजट और टिकट दरें:</strong><br>
    • <strong>मंदिर और घाट (त्र्यंबकेश्वर, रामकुंड, कालाराम):</strong> निःशुल्क (वीआईपी त्र्यंबक दर्शन: ₹200)।<br>
    • <strong>पांडवलेनी गुफाएं:</strong> टिकट शुल्क ₹25।<br>
    • <strong>सुला वाइन टेस्टिंग:</strong> ~₹400 प्रति व्यक्ति।<br>
    • <strong>प्रसिद्ध मिसल पाव:</strong> ₹80 – ₹150 प्रति थाली।<br>
    • <strong>होटल और स्टे:</strong> बजट ₹500–₹1,500/रात; लक्जरी 5-स्टार ₹7,500–₹14,000/रात।`;
  }

  if (q.includes('misal') || q.includes('food') || q.includes('eat') || q.includes('मिसल') || q.includes('खाना')) {
    return `<strong>🌶️ नासिक मिसल और व्यंजन गाइड:</strong><br>
    • <strong>साधना चुलिवरची मिसल:</strong> मिट्टी के चूल्हे पर बनी मिसल, पापड़, गुड़ और छाछ के साथ परोसी जाती है।<br>
    • <strong>अंबिका होटल मिसल:</strong> प्रामाणिक काला मसाला वाली स्वादिष्ट और मसालेदार मिसल।<br>
    • <strong>ग्रेप एम्बेसी मिसल:</strong> अंगूर के बगीचों के सुंदर वातावरण में मिसल का आनंद लें।`;
  }

  if (q.includes('mumbai') || q.includes('pune') || q.includes('shirdi') || q.includes('मुंबई') || q.includes('पुणे') || q.includes('शिर्डी')) {
    return `<strong>🚗 नासिक यात्रा मार्ग और दूरी:</strong><br>
    • <strong>मुंबई ➔ नासिक:</strong> 165 किमी (3 से 3.5 घंटे) | हाईवे NH160 या पंचवटी एक्सप्रेस ट्रेन।<br>
    • <strong>पुणे ➔ नासिक:</strong> 210 किमी (4.5 घंटे) | हर 30 मिनट में पुणे-नासिक शिवनेरी एसी बस।<br>
    • <strong>शिर्डी ➔ नासिक:</strong> 85 किमी (1.5 घंटे) | समृद्धि महामार्ग या डायरेक्ट एसटी बस।`;
  }

  return `<strong>🙏 सफार नासिक AI ट्रैवल गाइड (हिंदी):</strong><br>
  नमस्ते! मैं आपका नासिक AI गाइड हूँ। आप मुझसे <strong>त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर</strong>, <strong>सुला वाइनयार्ड्स</strong>, <strong>पांडवलेनी गुफाएं</strong>, <strong>प्रसिद्ध चुलिवरची मिसल</strong>, <strong>होटल</strong> और <strong>सह्याद्री ट्रेक्स</strong> के बारे में कुछ भी पूछ सकते हैं!`;
}

// --- UTILS & NAVIGATION ---
function toggleMobileNav() {
  const overlay = document.getElementById('mobile-nav-overlay');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (overlay && drawer) {
    overlay.classList.toggle('active');
    drawer.classList.toggle('active');
  }
}

function openBookingModal(serviceName) {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;

  const tourSelect = document.getElementById('booking-tour-select');
  if (tourSelect && serviceName) {
    let found = false;
    for (let opt of tourSelect.options) {
      if (opt.text.toLowerCase().includes(serviceName.toLowerCase())) {
        opt.selected = true;
        found = true;
        break;
      }
    }
    if (!found) {
      const newOpt = new Option(`Reservation: ${serviceName}`, serviceName, true, true);
      tourSelect.add(newOpt);
    }
  }

  modal.classList.add('active');
}

function confirmPhoneCall(spotName, phoneNumber, websiteUrl) {
  const lang = localStorage.getItem('safar_language') || 'en';
  const modal = document.getElementById('call-confirm-modal');
  if (!modal) {
    const confirmText = lang === 'mr'
      ? `तुम्हाला खरोखर ${spotName} ला ${phoneNumber} वर कॉल करायचा आहे का?`
      : (lang === 'hi'
        ? `क्या आप वाकई ${spotName} को ${phoneNumber} पर कॉल करना चाहते हैं?`
        : `Are you sure you want to call ${spotName} at ${phoneNumber}?`);
    if (confirm(confirmText)) {
      window.location.href = `tel:${phoneNumber.replace(/\s+/g, '')}`;
    }
    return;
  }

  const nameEl = document.getElementById('call-confirm-name');
  const numEl = document.getElementById('call-confirm-number');
  const dialBtn = document.getElementById('call-confirm-dial-btn');
  const webBtn = document.getElementById('call-confirm-web-btn');

  if (nameEl) nameEl.textContent = spotName;
  if (numEl) numEl.innerHTML = `<i class="fa-solid fa-phone"></i> ${phoneNumber}`;
  if (dialBtn) dialBtn.href = `tel:${phoneNumber.replace(/\s+/g, '')}`;

  if (webBtn) {
    if (websiteUrl) {
      webBtn.href = websiteUrl;
      webBtn.style.display = 'inline-flex';
    } else {
      webBtn.style.display = 'none';
    }
  }

  modal.classList.add('active');
}

function submitTripPlan(e) {
  e.preventDefault();
  const lang = localStorage.getItem('safar_language') || 'en';
  const name = document.getElementById('booking-name')?.value || 'Guest';
  const phone = document.getElementById('booking-phone')?.value || '';
  const service = document.getElementById('booking-tour-select')?.value || 'Nashik Tour';
  const travelDate = document.getElementById('booking-date')?.value || 'Upcoming Date';

  const message = `Namaste Safar Nashik! I would like to confirm reservation/inquiry for:\n• Service/Stay: ${service}\n• Travel Date: ${travelDate}\n• Name: ${name}\n• Contact: ${phone}`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=919822012345&text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank');
  
  const alertText = lang === 'mr'
    ? `धन्यवाद ${name}! तुमचे "${service}" चे आरक्षण सबमिट झाले आहे. आमचे नाशिक पर्यटन मदत केंद्र लवकरच तुमच्याशी व्हॉट्सअॅपवर (${phone}) संपर्क करेल.`
    : (lang === 'hi'
      ? `धन्यवाद ${name}! "${service}" के लिए आपका आरक्षण भेज दिया गया है। हमारी टीम जल्द ही आपसे व्हाट्सएप (${phone}) पर संपर्क करेगी।`
      : `Thank you ${name}! Your reservation inquiry for "${service}" on ${travelDate} has been sent. Our local travel helpdesk will connect with you via WhatsApp (${phone}).`);

  alert(alertText);
  closeModal('booking-modal');
}

function setupThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    toggleBtn.innerHTML = `<i class="fa-solid fa-${newTheme === 'dark' ? 'moon' : 'sun'}"></i>`;
  });
}

function setupNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress-bar');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-item[href^="#"]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      if (navbar) navbar.classList.add('scrolled');
    } else {
      if (navbar) navbar.classList.remove('scrolled');
    }

    if (progressBar) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + '%';
    }

    if (sections.length && navItems.length) {
      let current = '';
      const scrollPosition = window.scrollY + 200;

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          current = '#' + section.getAttribute('id');
        }
      });

      if (current) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === current) {
            item.classList.add('active');
          }
        });
      }
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function focusSearchInput() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      searchInput.focus();
      searchInput.style.boxShadow = '0 0 25px rgba(245, 158, 11, 0.6)';
      setTimeout(() => { searchInput.style.boxShadow = 'none'; }, 1500);
    }, 450);
  } else {
    window.location.href = 'index.html#search-input';
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToBottom() {
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function switchRoutePreset(type, btnEl) {
  const cards = document.querySelectorAll('.route-stop-card');
  cards.forEach(card => {
    const routeData = card.getAttribute('data-route') || '';
    if (type === 'all' || routeData.includes(type)) {
      card.style.display = 'grid';
    } else {
      card.style.display = 'none';
    }
  });

  const filterBtns = document.querySelectorAll('.route-section .filter-tab');
  filterBtns.forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function toggleRouteSectionVisibility() {
  const timeline = document.querySelector('.road-timeline-container');
  const btn = document.getElementById('route-toggle-btn');
  if (!timeline || !btn) return;

  if (timeline.style.display === 'none') {
    timeline.style.display = 'block';
    btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Hide / Show Route View';
  } else {
    timeline.style.display = 'none';
    btn.innerHTML = '<i class="fa-solid fa-route"></i> Expand Full 10-Stop Winding Road Route';
  }
}

// --- GLOBAL CLICK RIPPLE MICRO-ANIMATION ---
document.addEventListener('click', (e) => {
  const target = e.target.closest('.btn, .icon-btn, .glass-card, .nav-item, .tag-chip, .filter-tab, .modal-close');
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const circle = document.createElement('span');
  const diameter = Math.max(rect.width, rect.height);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${e.clientX - rect.left - radius}px`;
  circle.style.top = `${e.clientY - rect.top - radius}px`;
  circle.classList.add('click-ripple-effect');

  const compPos = window.getComputedStyle(target).position;
  if (compPos === 'static') target.style.position = 'relative';

  target.appendChild(circle);

  setTimeout(() => circle.remove(), 600);
});

/* ==========================================================================
   AUTHENTICATION & SESSION MANAGEMENT
   ========================================================================== */
function renderUserNavbarWidget() {
  const userStr = localStorage.getItem('safar_nashik_user');
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;

  const oldBadge = document.getElementById('user-nav-profile');
  if (oldBadge) oldBadge.remove();

  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      const badge = document.createElement('div');
      badge.className = 'user-nav-badge';
      badge.id = 'user-nav-profile';
      badge.innerHTML = `
        <div class="user-avatar-circle" onclick="openSettingsModal()" style="cursor:pointer;" title="Open Settings">${user.avatar || 'U'}</div>
        <span onclick="openSettingsModal()" style="max-width:90px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; cursor:pointer;" title="Open Settings">${user.name ? user.name.split(' ')[0] : 'User'}</span>
        <button class="logout-nav-btn" onclick="logoutUser()" title="Log Out">
          <i class="fa-solid fa-right-from-bracket"></i>
        </button>
      `;
      navActions.insertBefore(badge, navActions.firstChild);
    } catch (e) {
      console.error("Error parsing user session", e);
    }
  } else {
    const loginBtn = document.createElement('a');
    loginBtn.href = 'login.html';
    loginBtn.className = 'btn btn-outline btn-sm';
    loginBtn.id = 'user-nav-profile';
    loginBtn.style.cssText = 'color:var(--accent-gold); border-color:var(--accent-gold); padding:6px 14px;';
    loginBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Sign In';
    navActions.insertBefore(loginBtn, navActions.firstChild);
  }
}

function checkUserSessionGuard() {
  const path = window.location.pathname;
  const isLoginPage = path.endsWith('login.html');
  const userStr = localStorage.getItem('safar_nashik_user');

  if (!userStr && !isLoginPage) {
    window.location.href = 'login.html';
  }
}

function logoutUser() {
  localStorage.removeItem('safar_nashik_user');
  window.location.href = 'login.html?logout=true';
}

/* ==========================================================================
   SETTINGS MODAL & PREFERENCES MANAGEMENT
   ========================================================================== */
function ensureSettingsModalInDOM() {
  if (document.getElementById('settings-modal')) return;

  const modalHTML = `
  <div class="modal-overlay" id="settings-modal">
    <div class="modal-card" style="max-width: 520px;">
      <button class="modal-close" onclick="closeModal('settings-modal')">&times;</button>
      <div class="modal-header-img-wrapper" style="height: auto; padding: 22px 24px 16px 24px; background: linear-gradient(135deg, rgba(245,158,11,0.18), rgba(15,23,42,0.85)); text-align: left; border-bottom: 1px solid var(--border-color);">
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:42px; height:42px; border-radius:12px; background:rgba(245,158,11,0.2); border:1px solid rgba(245,158,11,0.4); display:flex; align-items:center; justify-content:center; font-size:1.25rem; color:var(--accent-gold);">
            <i class="fa-solid fa-gear"></i>
          </div>
          <div>
            <h2 style="font-size:1.3rem; margin:0; color:var(--text-primary);">Application Settings</h2>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">Customize your Safar Nashik preferences & account</p>
          </div>
        </div>
      </div>

      <div class="modal-body" style="padding: 22px; max-height: 72vh; overflow-y: auto;">
        
        <!-- SECTION 1: USER ACCOUNT PROFILE -->
        <div class="settings-group" style="margin-bottom:20px; background:rgba(255,255,255,0.04); padding:14px; border-radius:14px; border:1px solid var(--border-color);">
          <h4 style="font-size:0.82rem; color:var(--accent-gold); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            <i class="fa-solid fa-user"></i> Account Profile
          </h4>
          <div style="display:flex; align-items:center; gap:12px;">
            <div id="settings-user-avatar" class="user-avatar-circle" style="width:46px; height:46px; font-size:1.2rem;">U</div>
            <div style="flex:1;">
              <h3 id="settings-user-name" style="font-size:1.05rem; margin:0; color:var(--text-primary);">Explorer</h3>
              <p id="settings-user-email" style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">tourist@safarnashik.com</p>
              <span id="settings-user-method" class="badge-pill" style="font-size:0.7rem; padding:2px 8px; margin-top:4px; display:inline-block; background:rgba(16,185,129,0.15); color:#10B981;">Signed In</span>
            </div>
          </div>
        </div>

        <!-- SECTION 2: APPEARANCE & THEME -->
        <div class="settings-group" style="margin-bottom:20px;">
          <h4 style="font-size:0.82rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            <i class="fa-solid fa-palette"></i> Appearance & Theme
          </h4>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:rgba(0,0,0,0.2); border-radius:12px; border:1px solid var(--border-color);">
            <div>
              <strong style="font-size:0.9rem; color:var(--text-primary); display:block;">Display Mode</strong>
              <span style="font-size:0.78rem; color:var(--text-secondary);">Toggle between Dark & Light themes</span>
            </div>
            <button type="button" class="btn btn-outline btn-sm" onclick="toggleGlobalThemeFromSettings()" id="settings-theme-toggle-btn">
              <i class="fa-solid fa-moon"></i> Switch Theme
            </button>
          </div>
        </div>

        <!-- SECTION 3: AI GUIDE PREFERENCES -->
        <div class="settings-group" style="margin-bottom:20px;">
          <h4 style="font-size:0.82rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            <i class="fa-solid fa-robot"></i> AI Guide Preferences
          </h4>
          <div class="form-group" style="margin-bottom:12px;">
            <label style="font-size:0.82rem; color:var(--text-secondary);">Preferred Travel Guide Language</label>
            <select id="settings-ai-lang" class="form-control" onchange="saveSettingsPreferences()" style="padding:10px;">
              <option value="English">English (Default)</option>
              <option value="Marathi">Marathi (मराठी)</option>
              <option value="Hindi">Hindi (हिंदी)</option>
            </select>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:rgba(0,0,0,0.2); border-radius:12px; border:1px solid var(--border-color);">
            <div>
              <strong style="font-size:0.9rem; color:var(--text-primary); display:block;">Speech Voice Assistant</strong>
              <span style="font-size:0.78rem; color:var(--text-secondary);">Enable voice responses in AI Travel Guide</span>
            </div>
            <input type="checkbox" id="settings-voice-toggle" onchange="saveSettingsPreferences()" style="width:20px; height:20px; accent-color:var(--accent-gold); cursor:pointer;">
          </div>
        </div>

        <!-- SECTION 4: NOTIFICATIONS & ALERTS -->
        <div class="settings-group" style="margin-bottom:20px;">
          <h4 style="font-size:0.82rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            <i class="fa-solid fa-bell"></i> Travel Notifications & Weather Alerts
          </h4>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:rgba(0,0,0,0.2); border-radius:12px; border:1px solid var(--border-color);">
            <div>
              <strong style="font-size:0.9rem; color:var(--text-primary); display:block;">Kumbh & Temple Festival Alerts</strong>
              <span style="font-size:0.78rem; color:var(--text-secondary);">Live updates for Trimbakeshwar VIP passes & weather</span>
            </div>
            <input type="checkbox" id="settings-notif-toggle" checked onchange="saveSettingsPreferences()" style="width:20px; height:20px; accent-color:var(--accent-gold); cursor:pointer;">
          </div>
        </div>

        <!-- SECTION 5: DATA RESET & LOGOUT -->
        <div class="settings-group" style="padding-top:14px; border-top:1px solid var(--border-color);">
          <h4 style="font-size:0.82rem; color:#EF4444; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            <i class="fa-solid fa-triangle-exclamation"></i> Session & Data Control
          </h4>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <button type="button" class="btn btn-outline w-100" onclick="clearSavedFavoritesData()" style="color:var(--accent-gold); border-color:rgba(245,158,11,0.4); text-align:center;">
              <i class="fa-solid fa-trash-can"></i> Clear Saved Favorite Spots (<span id="settings-fav-count">0</span>)
            </button>
            <button type="button" class="btn w-100" onclick="logoutUser()" style="background:#EF4444; color:#FFFFFF; border-color:#EF4444; font-weight:700; padding:12px; font-size:0.95rem;">
              <i class="fa-solid fa-right-from-bracket"></i> Log Out of Safar Nashik
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openSettingsModal() {
  ensureSettingsModalInDOM();

  const userStr = localStorage.getItem('safar_nashik_user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      document.getElementById('settings-user-name').innerText = user.name || 'Explorer';
      document.getElementById('settings-user-email').innerText = user.email || 'tourist@safarnashik.com';
      document.getElementById('settings-user-avatar').innerText = user.avatar || 'U';
      document.getElementById('settings-user-method').innerText = `Signed In via ${user.method || 'Session'}`;
    } catch (e) {
      console.error("Error reading settings user profile", e);
    }
  }

  // Update favorites count
  const favorites = JSON.parse(localStorage.getItem('safar_favorites') || '[]');
  const favCountEl = document.getElementById('settings-fav-count');
  if (favCountEl) favCountEl.innerText = favorites.length;

  // Load saved preferences
  const prefsStr = localStorage.getItem('safar_preferences');
  if (prefsStr) {
    try {
      const prefs = JSON.parse(prefsStr);
      if (prefs.lang) document.getElementById('settings-ai-lang').value = prefs.lang;
      if (prefs.voice !== undefined) document.getElementById('settings-voice-toggle').checked = prefs.voice;
      if (prefs.notif !== undefined) document.getElementById('settings-notif-toggle').checked = prefs.notif;
    } catch (e) {}
  }

  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.add('active');
}

function toggleGlobalThemeFromSettings() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('safar_theme', newTheme);
  updateThemeToggleIcon(newTheme);
}

/* ==========================================================================
   INTERNATIONALIZATION (i18n) & DYNAMIC LANGUAGE TRANSLATIONS
   ========================================================================== */
const TRANSLATIONS = {
  en: {
    nav_home: '<i class="fa-solid fa-house"></i> Home',
    nav_transit: '<i class="fa-solid fa-bus"></i> Transit Guide',
    nav_route: '<i class="fa-solid fa-route"></i> Sightseeing Route',
    nav_temples: '<i class="fa-solid fa-gopuram"></i> Temples',
    nav_misal: '<i class="fa-solid fa-fire-burner"></i> Misal Trail',
    nav_hotels: '<i class="fa-solid fa-hotel"></i> Hotels',
    nav_treks: '<i class="fa-solid fa-mountain"></i> Treks',
    nav_wineries: '<i class="fa-solid fa-wine-glass"></i> Wineries',
    nav_map: '<i class="fa-solid fa-map-location-dot"></i> Map',
    nav_ai: '<i class="fa-solid fa-robot"></i> AI Guide',
    nav_plan_trip: 'Plan Trip',
    hero_badge: '<i class="fa-solid fa-wine-glass-empty"></i> Wine Capital & Spiritual Hub of Maharashtra',
    hero_title: 'Discover Sacred Nashik',
    hero_subtitle: 'Home to the 12th Jyotirlinga Trimbakeshwar, Panchavati & Ramkund Ghats, Sula Vineyards, 1st BCE Pandavleni Caves, Hanuman Birthplace Anjaneri, and legendary Chulivarchi Misal.',
    hero_search_placeholder: 'Search Grape Embassy, Sadhana, Ambika, Sula, Trimbak...',
    hero_search_btn: 'Search Spots',
    cat_subtitle_badge: '<i class="fa-solid fa-layer-group text-gold"></i> TOURIST PREFERENCE PORTAL',
    cat_title: 'Select What You Want To Explore',
    cat_subtitle: 'Click any category below to jump directly to dedicated curated sections with detailed information, direct directions, maps, website links & phone helplines.',
    cat_temples_title: 'Temples & Pilgrimage',
    cat_temples_desc: '12th Jyotirlinga Trimbakeshwar, Panchavati, Ramkund Bathing Ghats & Kalaram Temple.',
    cat_food_title: 'Misal & Culinary Trail',
    cat_food_desc: 'Grape Embassy Misal, Sadhana Chulivarchi, Ambika Kala Masala & local food joints.',
    cat_hotels_title: 'Hotels, Resorts & Stay',
    cat_hotels_desc: 'Taj Gateway 5-Star, Radisson Blu, Express Inn, Marriott & Pilgrimage family stays.',
    cat_treks_title: 'Forts & Sahyadri Treks',
    cat_treks_desc: 'Harihar 80° Rock Stairs, Kalsubai (Highest Peak), Sandhan Valley Gorge & Anjaneri.',
    cat_wineries_title: 'Wineries & Heritage',
    cat_wineries_desc: 'Sula Vineyards, 1st BCE Pandavleni Caves, Asia Coin Museum & Zonkers Park.',
    cat_transit_title: 'Transit & Helplines',
    cat_transit_desc: 'Ozar Airport (ISK), Railway Junction (NK), CBS MSRTC & Citilinc Cabs.',
    route_subtitle: '<i class="fa-solid fa-route"></i> SEQUENTIAL SIGHTSEEING TRAIL',
    route_title: 'Nashik All Spots Sequential Route',
    route_desc: 'Follow our 100% sequential road trip route connecting all top-rated temples, wineries, misal joints, lakes, forts & heritage caves across Nashik in geographical travel order!',
    route_tab_all: '<i class="fa-solid fa-car"></i> Full Sequential Route (10 Stops)',
    route_tab_spiritual: '<i class="fa-solid fa-gopuram"></i> Spiritual Pilgrimage Route',
    route_tab_winery: '<i class="fa-solid fa-wine-glass"></i> Wine & Lake Trail',
    explore_subtitle: '<i class="fa-solid fa-compass"></i> ALL DESTINATIONS & SEARCH',
    explore_title: 'Explore All Nashik Spots',
    explore_tab_all: '<i class="fa-solid fa-border-all"></i> All Spots (30+)',
    explore_tab_spiritual: '<i class="fa-solid fa-gopuram"></i> Spiritual & Temples',
    explore_tab_winery: '<i class="fa-solid fa-wine-glass"></i> Wineries',
    explore_tab_heritage: '<i class="fa-solid fa-landmark"></i> Caves & Heritage',
    explore_tab_nature: '<i class="fa-solid fa-mountain"></i> Treks & Forts',
    explore_tab_food: '<i class="fa-solid fa-utensils"></i> Misal & Food',
    explore_tab_hotel: '<i class="fa-solid fa-hotel"></i> Hotels & Stay',
    explore_tab_transit: '<i class="fa-solid fa-bus"></i> Transit Hubs',
    map_subtitle: '<i class="fa-solid fa-map"></i> INTERACTIVE MAP',
    map_title: 'Explore Nashik Landmarks on Map',
    map_desc: 'Click on any marker to view details, get direct 1-click Google Maps directions, or listen to the audio guide narration.',
    plan_modal_title: '<i class="fa-solid fa-calendar-check text-gold"></i> Plan Your Nashik Trip',
    plan_modal_desc: 'Select your dates and spots to generate a custom itinerary or book local guide assistance.',
    lbl_full_name: 'Full Name',
    lbl_mobile_number: 'Mobile Number / WhatsApp',
    lbl_travel_dates: 'Travel Dates',
    lbl_service_select: 'Reservation / Tour Service',
    btn_submit_plan: '<i class="fa-solid fa-paper-plane"></i> Confirm & Connect via WhatsApp',
    call_modal_title: 'Call Confirmation',
    call_modal_desc: 'You are about to contact the verified helpdesk:',
    btn_proceed_call: '<i class="fa-solid fa-phone"></i> Proceed to Call Phone',
    btn_cancel: 'Cancel',
    footer_copy: '© 2026 Safar Nashik Tourist Guide. Built for Nashik City Tourism.'
  },
  mr: {
    nav_home: '<i class="fa-solid fa-house"></i> मुख्य पृष्ठ',
    nav_transit: '<i class="fa-solid fa-bus"></i> वाहतूक मार्गदर्शक',
    nav_route: '<i class="fa-solid fa-route"></i> प्रेक्षणीय मार्ग',
    nav_temples: '<i class="fa-solid fa-gopuram"></i> मंदिरे',
    nav_misal: '<i class="fa-solid fa-fire-burner"></i> मिसळ मार्ग',
    nav_hotels: '<i class="fa-solid fa-hotel"></i> हॉटेल्स',
    nav_treks: '<i class="fa-solid fa-mountain"></i> किल्ले व ट्रेक्स',
    nav_wineries: '<i class="fa-solid fa-wine-glass"></i> वाईनयार्ड्स',
    nav_map: '<i class="fa-solid fa-map-location-dot"></i> नकाशा',
    nav_ai: '<i class="fa-solid fa-robot"></i> AI मार्गदर्शक',
    nav_plan_trip: 'सहल आखा',
    hero_badge: '<i class="fa-solid fa-wine-glass-empty"></i> महाराष्ट्राची वाईन राजधानी आणि धार्मिक केंद्र',
    hero_title: 'पवित्र नाशिकचा शोध घ्या',
    hero_subtitle: '१२ वे ज्योतिर्लिंग त्र्यंबकेश्वर, पंचवटी व रामकुंड, सुला वाइनयार्ड्स, १ ले शतक पूर्व पांडवलेणी, हनुमान जन्मस्थान अंजनेरी आणि प्रसिद्ध चुलिवरची मिसळ.',
    hero_search_placeholder: 'ग्रेप एम्बेसी, साधना, अंबिका, सुला, त्र्यंबक शोधा...',
    hero_search_btn: 'ठिकाणे शोधा',
    cat_subtitle_badge: '<i class="fa-solid fa-layer-group text-gold"></i> पर्यटन श्रेणी दालन',
    cat_title: 'तुम्हाला काय एक्सप्लोर करायचे ते निवडा',
    cat_subtitle: 'माहिती, नकाशे, संकेतस्थळ लिंक्स आणि हेल्पलाइनसह थेट समर्पित विभागांवर जाण्यासाठी खालील कोणत्याही श्रेणीवर क्लिक करा.',
    cat_temples_title: 'मंदिरे व तीर्थक्षेत्रे',
    cat_temples_desc: '१२ वे ज्योतिर्लिंग त्र्यंबकेश्वर, पंचवटी, रामकुंड स्नान घाट आणि काळाराम मंदिर.',
    cat_food_title: 'मिसळ व खाद्यसंस्कृती',
    cat_food_desc: 'ग्रेप एम्बेसी मिसळ, साधना चुलीवरची, अंबिका काळा मसाला आणि स्थानिक मिसळ जंक्शन.',
    cat_hotels_title: 'हॉटेल्स व निवास',
    cat_hotels_desc: 'ताज गेटवे ५-स्टार, रॅडिसन ब्लू, एक्सप्रेस इन, मॅरियट व भाविकांसाठी निवासाची सोय.',
    cat_treks_title: 'किल्ले व सह्याद्री ट्रेक्स',
    cat_treks_desc: 'हरीहर किल्ला ८०° पायऱ्या, कळसूबाई शिखर, सांधण व्हॅली आणि अंजनेरी पर्वत.',
    cat_wineries_title: 'वाईनयार्ड्स व वारसा',
    cat_wineries_desc: 'सुला वाइनयार्ड्स, १ ले शतक पूर्व पांडवलेणी बौद्ध गुहा, कॉईन म्युझियम व झॉंकर्स पार्क.',
    cat_transit_title: 'वाहतूक व हेल्पलाइन',
    cat_transit_desc: 'ओझर विमानतळ (ISK), नाशिक रोड रेल्वे जंक्शन (NK), सीबीएस एसटी डेपो व सिटीलिंक बस.',
    route_subtitle: '<i class="fa-solid fa-route"></i> अनुक्रमिक पर्यटन मार्ग',
    route_title: 'नाशिकच्या सर्व ठिकाणांचा सलग मार्ग',
    route_desc: 'नाशिकमधील सर्व मुख्य मंदिरे, वाईनयार्ड्स, मिसळ जंक्शन्स आणि किल्ल्यांना भौगोलिक क्रमाने जोडणाऱ्या टूरचा आनंद घ्या!',
    route_tab_all: '<i class="fa-solid fa-car"></i> संपूर्ण १०-ठिकाणांचा मार्ग',
    route_tab_spiritual: '<i class="fa-solid fa-gopuram"></i> धार्मिक तीर्थयात्रा मार्ग',
    route_tab_winery: '<i class="fa-solid fa-wine-glass"></i> वाईन आणि लेक मार्ग',
    explore_subtitle: '<i class="fa-solid fa-compass"></i> सर्व ठिकाणे व शोध',
    explore_title: 'नाशिकची सर्व ठिकाणे एक्सप्लोर करा',
    explore_tab_all: '<i class="fa-solid fa-border-all"></i> सर्व ठिकाणे (३०+)',
    explore_tab_spiritual: '<i class="fa-solid fa-gopuram"></i> धार्मिक व मंदिरे',
    explore_tab_winery: '<i class="fa-solid fa-wine-glass"></i> वाईनयार्ड्स',
    explore_tab_heritage: '<i class="fa-solid fa-landmark"></i> गुहा व वारसा',
    explore_tab_nature: '<i class="fa-solid fa-mountain"></i> ट्रेक्स व किल्ले',
    explore_tab_food: '<i class="fa-solid fa-utensils"></i> मिसळ व खाद्य',
    explore_tab_hotel: '<i class="fa-solid fa-hotel"></i> हॉटेल्स व निवास',
    explore_tab_transit: '<i class="fa-solid fa-bus"></i> वाहतूक केंद्र',
    map_subtitle: '<i class="fa-solid fa-map"></i> इंटरॅक्टिव्ह नकाशा',
    map_title: 'नकाशावर नाशिकची प्रमुख ठिकाणे पहा',
    map_desc: 'माहिती आणि गुगल मॅप्स मार्गासाठी कोणत्याही मार्करवर क्लिक करा.',
    plan_modal_title: '<i class="fa-solid fa-calendar-check text-gold"></i> नाशिक सहलीचे नियोजन करा',
    plan_modal_desc: 'तारीख व ठिकाणे निवडून नाशिक सहलीचे नियोजन करा किंवा मदत केंद्राशी संपर्क साधा.',
    lbl_full_name: 'पूर्ण नाव',
    lbl_mobile_number: 'मोबाइल नंबर / व्हॉट्सअॅप',
    lbl_travel_dates: 'प्रवासाची तारीख',
    lbl_service_select: 'आरक्षण / टूर सेवा',
    btn_submit_plan: '<i class="fa-solid fa-paper-plane"></i> व्हॉट्सअॅपवर संपर्क करा',
    call_modal_title: 'फोन कॉलची पुष्टी करा',
    call_modal_desc: 'तुम्ही सत्यापित नाशिक मदत केंद्राशी संपर्क साधत आहात:',
    btn_proceed_call: '<i class="fa-solid fa-phone"></i> फोन कॉल करा',
    btn_cancel: 'रद्द करा',
    footer_copy: '© २०२६ सफार नाशिक पर्यटन मार्गदर्शक. नाशिक पर्यटन विभागासाठी तयार केले.'
  },
  hi: {
    nav_home: '<i class="fa-solid fa-house"></i> मुख्य पृष्ठ',
    nav_transit: '<i class="fa-solid fa-bus"></i> परिवहन गाइड',
    nav_route: '<i class="fa-solid fa-route"></i> दर्शनीय मार्ग',
    nav_temples: '<i class="fa-solid fa-gopuram"></i> मंदिर',
    nav_misal: '<i class="fa-solid fa-fire-burner"></i> मिसल ट्रेल',
    nav_hotels: '<i class="fa-solid fa-hotel"></i> होटल',
    nav_treks: '<i class="fa-solid fa-mountain"></i> किले व ट्रेक',
    nav_wineries: '<i class="fa-solid fa-wine-glass"></i> वाइनयार्ड्स',
    nav_map: '<i class="fa-solid fa-map-location-dot"></i> मानचित्र',
    nav_ai: '<i class="fa-solid fa-robot"></i> AI गाइड',
    nav_plan_trip: 'यात्रा योजना',
    hero_badge: '<i class="fa-solid fa-wine-glass-empty"></i> महाराष्ट्र की वाइन राजधानी और आध्यात्मिक केंद्र',
    hero_title: 'पवित्र नासिक की खोज करें',
    hero_subtitle: '12वां ज्योतिर्लिंग त्र्यंबकेश्वर, पंचवटी व रामकुंड, सुला वाइनयार्ड्स, 1st BCE पांडवलेनी गुफाएं, हनुमान जन्मस्थान अंजनेरी और प्रसिद्ध चुलिवरची मिसल।',
    hero_search_placeholder: 'ग्रेप एम्बेसी, साधना, अंबिका, सुला, त्र्यंबक खोजें...',
    hero_search_btn: 'स्थान खोजें',
    cat_subtitle_badge: '<i class="fa-solid fa-layer-group text-gold"></i> पर्यटन श्रेणी पोर्टल',
    cat_title: 'चुनें कि आप क्या एक्सप्लोर करना चाहते हैं',
    cat_subtitle: 'विस्तृत जानकारी, दिशा-निर्देश, नक्शे और हेल्पलाइन के साथ सीधे समर्पित अनुभागों पर जाने के लिए किसी भी श्रेणी पर क्लिक करें।',
    cat_temples_title: 'मंदिर एवं तीर्थस्थल',
    cat_temples_desc: '12वां ज्योतिर्लिंग त्र्यंबकेश्वर, पंचवटी, रामकुंड घाट और कालाराम मंदिर।',
    cat_food_title: 'मिसल एवं व्यंजन ट्रेल',
    cat_food_desc: 'ग्रेप एम्बेसी मिसल, साधना चुलिवरची, अंबिका काला मसाला और स्थानीय भोजन केंद्र।',
    cat_hotels_title: 'होटल, रिसॉर्ट और स्टे',
    cat_hotels_desc: 'ताज गेटवे 5-स्टार, रेडिसन ब्लू, एक्सप्रेस इन, मैरियट और तीर्थयात्री स्टे।',
    cat_treks_title: 'किले और सह्याद्री ट्रेक',
    cat_treks_desc: 'हरिहर किला 80° सीढ़ियां, कलसूबाई (सर्वोच्च शिखर), सांधण वैली और अंजनेरी पर्वत।',
    cat_wineries_title: 'वाइनयार्ड्स और विरासत',
    cat_wineries_desc: 'सुला वाइनयार्ड्स, 1st BCE पांडवलेनी गुफाएं, एशिया कॉइन म्यूजियम व जॉंकर्स पार्क।',
    cat_transit_title: 'परिवहन और हेल्पलाइन',
    cat_transit_desc: 'ओझर एयरपोर्ट (ISK), नासिक रोड रेलवे जंक्शन (NK), CBS बस स्टैंड व सिटीलिंक बसें।',
    route_subtitle: '<i class="fa-solid fa-route"></i> अनुक्रमिक पर्यटन मार्ग',
    route_title: 'नासिक के सभी स्थानों का क्रमिक मार्ग',
    route_desc: 'नासिक के सभी प्रमुख मंदिरों, वाइनरी, मिसल जोड़ों, झीलों और किलों को भौगोलिक क्रम में जोड़ने वाले मार्ग का आनंद लें!',
    route_tab_all: '<i class="fa-solid fa-car"></i> पूरा 10-स्टॉप मार्ग',
    route_tab_spiritual: '<i class="fa-solid fa-gopuram"></i> आध्यात्मिक तीर्थयात्रा मार्ग',
    route_tab_winery: '<i class="fa-solid fa-wine-glass"></i> वाइन और लेक ट्रेल',
    explore_subtitle: '<i class="fa-solid fa-compass"></i> सभी स्थान व खोज',
    explore_title: 'नासिक के सभी स्थान एक्सप्लोर करें',
    explore_tab_all: '<i class="fa-solid fa-border-all"></i> सभी स्थान (30+)',
    explore_tab_spiritual: '<i class="fa-solid fa-gopuram"></i> मंदिर एवं तीर्थस्थल',
    explore_tab_winery: '<i class="fa-solid fa-wine-glass"></i> वाइनयार्ड्स',
    explore_tab_heritage: '<i class="fa-solid fa-landmark"></i> गुफाएं व विरासत',
    explore_tab_nature: '<i class="fa-solid fa-mountain"></i> ट्रेक व किले',
    explore_tab_food: '<i class="fa-solid fa-utensils"></i> मिसल एवं भोजन',
    explore_tab_hotel: '<i class="fa-solid fa-hotel"></i> होटल एवं स्टे',
    explore_tab_transit: '<i class="fa-solid fa-bus"></i> परिवहन केंद्र',
    map_subtitle: '<i class="fa-solid fa-map"></i> इंटरैक्टिव मानचित्र',
    map_title: 'मानचित्र पर नासिक के प्रमुख स्थल देखें',
    map_desc: 'विवरण और गूगल मैप्स दिशा-निर्देशों के लिए किसी भी मार्कर पर क्लिक करें।',
    plan_modal_title: '<i class="fa-solid fa-calendar-check text-gold"></i> नासिक यात्रा की योजना बनाएं',
    plan_modal_desc: 'तारीख और स्थान चुनकर अपनी यात्रा की योजना बनाएं या सहायता डेस्क से संपर्क करें।',
    lbl_full_name: 'पूरा नाम',
    lbl_mobile_number: 'मोबाइल नंबर / व्हाट्सएप',
    lbl_travel_dates: 'यात्रा की तारीख',
    lbl_service_select: 'आरक्षण / टूर सेवा',
    btn_submit_plan: '<i class="fa-solid fa-paper-plane"></i> व्हाट्सएप पर संपर्क करें',
    call_modal_title: 'फोन कॉल की पुष्टि करें',
    call_modal_desc: 'आप सत्यापित नासिक सहायता डेस्क से संपर्क करने जा रहे हैं:',
    btn_proceed_call: '<i class="fa-solid fa-phone"></i> फोन कॉल करें',
    btn_cancel: 'रद्द करें',
    footer_copy: '© 2026 सफार नासिक पर्यटन गाइड। नासिक पर्यटन के लिए निर्मित।'
  }
};

// Unified Global Language Service Provider
function setGlobalLanguage(langCode, shouldNavigate = false) {
  let code = (langCode || 'en').toLowerCase();
  if (code === 'marathi' || code === 'mr') code = 'mr';
  else if (code === 'hindi' || code === 'hi') code = 'hi';
  else code = 'en';

  let langPref = code === 'mr' ? 'Marathi' : (code === 'hi' ? 'Hindi' : 'English');

  // 1. Update global language state & persistent storage
  localStorage.setItem('safar_language', code);
  localStorage.setItem('safar_language_chosen', 'true');

  const prefsStr = localStorage.getItem('safar_preferences') || '{}';
  let prefs;
  try { prefs = JSON.parse(prefsStr); } catch(e) { prefs = {}; }
  prefs.lang = langPref;
  if (prefs.voice === undefined) prefs.voice = true;
  if (prefs.notif === undefined) prefs.notif = true;
  localStorage.setItem('safar_preferences', JSON.stringify(prefs));

  // 2. Sync UI controls (Navbar & Settings selectors)
  const navSel = document.getElementById('lang-selector-nav');
  if (navSel) navSel.value = code;

  const setSel = document.getElementById('settings-ai-lang');
  if (setSel) setSel.value = langPref;

  // 3. Sync AI assistant modal greeting if present
  const aiGreetingEl = document.getElementById('ai-modal-greeting');
  if (aiGreetingEl && typeof getAiGreetingByLang === 'function') {
    aiGreetingEl.innerHTML = getAiGreetingByLang();
  }

  // 4. Update i18n / translation provider immediately
  applyLanguageTranslations(code);

  // 5. Navigate to Home page if requested
  if (shouldNavigate) {
    window.location.href = 'index.html';
  }
}

// Alias for backward compatibility
function changeWebsiteLanguage(langCode) {
  setGlobalLanguage(langCode, false);
}

function applyLanguageTranslations(langCode) {
  const lang = TRANSLATIONS[langCode] ? langCode : 'en';
  const dict = TRANSLATIONS[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  // Re-render spot cards dynamically in the selected language
  if (typeof renderDestinationsGrid === 'function') renderDestinationsGrid();
  if (typeof renderDedicatedSectionGrids === 'function') renderDedicatedSectionGrids();
}

function saveSettingsPreferences() {
  const lang = document.getElementById('settings-ai-lang')?.value || 'English';
  const voice = document.getElementById('settings-voice-toggle')?.checked || false;
  const notif = document.getElementById('settings-notif-toggle')?.checked || true;

  const prefs = { lang, voice, notif };
  localStorage.setItem('safar_preferences', JSON.stringify(prefs));

  // Delegate directly to shared language service provider
  setGlobalLanguage(lang, false);
}

function clearSavedFavoritesData() {
  localStorage.removeItem('safar_favorites');
  const favCountEl = document.getElementById('settings-fav-count');
  if (favCountEl) favCountEl.innerText = '0';
  const mainFavCount = document.getElementById('fav-count');
  if (mainFavCount) mainFavCount.innerText = '0';

  alert('Your saved favorite spots list has been cleared successfully.');
}

document.addEventListener('DOMContentLoaded', () => {
  initGlobalThemeController();
  checkUserSessionGuard();
  renderUserNavbarWidget();

  // Apply language selected from global storage state
  const savedLang = localStorage.getItem('safar_language') || 'en';
  setGlobalLanguage(savedLang, false);
});



