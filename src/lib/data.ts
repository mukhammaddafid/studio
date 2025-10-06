
export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  imageId: string;
  reviews: Review[];
};

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'PappaRich Kuala Lumpur',
    cuisine: 'Malaysian',
    location: '123 Jalan Ampang, Kuala Lumpur',
    rating: 4.5,
    imageId: 'restaurant-1',
    reviews: [
      { id: 'r1-1', author: 'Aisha B.', rating: 5, comment: 'Authentic flavors, feels like home!' },
      { id: 'r1-2', author: 'David L.', rating: 4, comment: 'Great service, but a bit crowded.' },
    ],
  },
  {
    id: '2',
    name: 'Al-Amar Lebanese Cuisine',
    cuisine: 'Middle Eastern',
    location: 'Pavilion KL, Bukit Bintang',
    rating: 4.8,
    imageId: 'restaurant-2',
    reviews: [
      { id: 'r2-1', author: 'Fatimah S.', rating: 5, comment: 'Best hummus in town!' },
    ],
  },
  {
    id: '3',
    name: 'The Daily Grind',
    cuisine: 'Western',
    location: 'Bangsar Village, Bangsar',
    rating: 4.2,
    imageId: 'restaurant-3',
    reviews: [
      { id: 'r3-1', author: 'John D.', rating: 4, comment: 'Juicy burgers, love the atmosphere.' },
    ],
  },
  {
    id: '4',
    name: 'Passage Thru India',
    cuisine: 'Indian',
    location: 'Jalan Tun Razak, Kuala Lumpur',
    rating: 4.6,
    imageId: 'restaurant-4',
    reviews: [
        { id: 'r4-1', author: 'Priya K.', rating: 5, comment: 'Amazing variety of dishes. The butter chicken is a must-try.'}
    ],
  },
  {
    id: '5',
    name: 'Super Saigon',
    cuisine: 'Vietnamese',
    location: 'TTDI, Kuala Lumpur',
    rating: 4.3,
    imageId: 'restaurant-5',
    reviews: [],
  },
  {
    id: '6',
    name: 'Positano Risto',
    cuisine: 'Italian',
    location: 'Publika, Solaris Dutamas',
    rating: 4.9,
    imageId: 'restaurant-6',
    reviews: [
        { id: 'r6-1', author: 'Michael C.', rating: 5, comment: 'Finally, halal Italian fine dining! The squid ink pasta was divine.'},
        { id: 'r6-2', author: 'Sarah W.', rating: 5, comment: 'Perfect for a date night. Great ambiance and food.'}
    ],
  },
];

export type Book = {
    id: number;
    title: string;
    author: string;
    category: 'Resep' | 'Travel' | 'Novel';
    imageId: string;
    summary: { id: string, en: string };
    authorCountry: { id: string, en: string };
}

export const recommendedBooks: Book[] = [
    { id: 1, title: 'Rendang Traveler', author: 'Reno Andam Suri', category: 'Resep', imageId: 'book-1', summary: {id: 'Menjelajahi filosofi dan ragam rendang di Minangkabau.', en: 'Exploring the philosophy and variety of rendang in Minangkabau.'}, authorCountry: {id: 'Indonesia', en: 'Indonesia'} },
    { id: 2, title: 'The Halal Foodie', author: 'Zabihah', category: 'Travel', imageId: 'book-2', summary: {id: 'Panduan global untuk menemukan makanan halal terbaik saat bepergian.', en: 'A global guide to finding the best halal food while traveling.'}, authorCountry: {id: 'Global', en: 'Global'} },
    { id: 3, title: 'Eat, Pray, Love', author: 'Elizabeth Gilbert', category: 'Novel', imageId: 'book-3', summary: {id: 'Perjalanan seorang wanita menemukan dirinya melalui makanan di Italia, spiritualitas di India, dan cinta di Bali.', en: 'A woman\'s journey to find herself through food in Italy, spirituality in India, and love in Bali.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 4, title: 'My Rendang Isn\'t Crispy', author: 'Zaleha Kadir Olpin', category: 'Resep', imageId: 'book-4', summary: {id: 'Kumpulan resep otentik Malaysia yang menghangatkan hati.', en: 'A collection of authentic, heartwarming Malaysian recipes.'}, authorCountry: {id: 'Malaysia', en: 'Malaysia'} },
    { id: 5, title: 'The World on a Plate', author: 'Mina Holland', category: 'Resep', imageId: 'book-5', summary: {id: 'Menelusuri peta kuliner dunia melalui 40 resep ikonik.', en: 'Tracing the world\'s culinary map through 40 iconic recipes.'}, authorCountry: {id: 'UK', en: 'UK'} },
    { id: 6, title: 'On the Road', author: 'Jack Kerouac', category: 'Novel', imageId: 'book-6', summary: {id: 'Novel ikonik tentang perjalanan lintas Amerika yang penuh petualangan.', en: 'An iconic novel about an adventurous cross-American journey.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 7, title: 'Halal Travel Guide to Japan', author: 'Halal Japan', category: 'Travel', imageId: 'book-7', summary: {id: 'Panduan lengkap untuk wisatawan Muslim di Jepang.', en: 'A complete guide for Muslim travelers in Japan.'}, authorCountry: {id: 'Jepang', en: 'Japan'} },
    { id: 8, title: 'Salt, Fat, Acid, Heat', author: 'Samin Nosrat', category: 'Resep', imageId: 'book-8', summary: {id: 'Menguasai elemen-elemen penting dalam memasak untuk hasil yang lezat.', en: 'Mastering the essential elements of cooking for delicious results.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 9, title: 'Into the Wild', author: 'Jon Krakauer', category: 'Novel', imageId: 'book-9', summary: {id: 'Kisah nyata seorang pemuda yang meninggalkan peradaban untuk hidup di alam liar Alaska.', en: 'The true story of a young man who leaves civilization to live in the Alaskan wilderness.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 10, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Novel', imageId: 'book-10', summary: {id: 'Perjalanan seorang gembala Andalusia untuk menemukan harta karun dan takdirnya.', en: 'The journey of an Andalusian shepherd to find his treasure and destiny.'}, authorCountry: {id: 'Brazil', en: 'Brazil'} },
    { id: 11, title: 'Flavours of Malaysia', author: 'Susheela Raghavan', category: 'Resep', imageId: 'book-11', summary: {id: 'Panduan komprehensif tentang masakan multi-budaya Malaysia.', en: 'A comprehensive guide to Malaysia\'s multi-cultural cuisine.'}, authorCountry: {id: 'Malaysia', en: 'Malaysia'} },
    { id: 12, title: 'Muslim-Friendly Travel Guide to Korea', author: 'Korea Tourism Org.', category: 'Travel', imageId: 'book-12', summary: {id: 'Jelajahi Korea dengan panduan ramah Muslim ini.', en: 'Explore Korea with this Muslim-friendly guide.'}, authorCountry: {id: 'Korea Selatan', en: 'South Korea'} },
    { id: 13, title: 'The Joy of Cooking', author: 'Irma S. Rombauer', category: 'Resep', imageId: 'book-13', summary: {id: 'Salah satu buku masak paling otoritatif yang pernah diterbitkan di Amerika.', en: 'One of the most authoritative cookbooks ever published in America.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 14, title: 'Vagabonding', author: 'Rolf Potts', category: 'Travel', imageId: 'book-14', summary: {id: 'Seni melakukan perjalanan jangka panjang di seluruh dunia.', en: 'The art of taking long-term journeys across the globe.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 15, title: 'The Motorcycle Diaries', author: 'Ernesto Che Guevara', category: 'Novel', imageId: 'book-15', summary: {id: 'Memoar perjalanan ikonik Che Guevara melintasi Amerika Selatan.', en: 'Che Guevara\'s iconic travel memoir across South America.'}, authorCountry: {id: 'Argentina', en: 'Argentina'} },
    { id: 16, title: 'Jerusalem: A Cookbook', author: 'Yotam Ottolenghi', category: 'Resep', imageId: 'book-16', summary: {id: 'Sebuah perayaan kuliner dari kota Jerusalem yang kaya rasa.', en: 'A culinary celebration of the flavor-rich city of Jerusalem.'}, authorCountry: {id: 'Israel/UK', en: 'Israel/UK'} },
    { id: 17, title: 'Europe on a Shoestring', author: 'Lonely Planet', category: 'Travel', imageId: 'book-17', summary: {id: 'Panduan klasik untuk backpacker yang ingin menjelajahi Eropa dengan anggaran terbatas.', en: 'The classic guide for backpackers looking to explore Europe on a budget.'}, authorCountry: {id: 'Australia', en: 'Australia'} },
    { id: 18, title: 'Life of Pi', author: 'Yann Martel', category: 'Novel', imageId: 'book-18', summary: {id: 'Kisah petualangan seorang anak laki-laki India yang terdampar di Samudra Pasifik bersama seekor harimau Bengal.', en: 'The adventure story of an Indian boy stranded in the Pacific Ocean with a Bengal tiger.'}, authorCountry: {id: 'Kanada', en: 'Canada'} },
    { id: 19, title: 'The Food Lab', author: 'J. Kenji López-Alt', category: 'Resep', imageId: 'book-19', summary: {id: 'Mengungkap ilmu memasak rumahan melalui ribuan eksperimen.', en: 'Uncovering the science of home cooking through thousands of experiments.'}, authorCountry: {id: 'USA', en: 'USA'} },
    { id: 20, title: 'Halal Travel Handbook', author: 'CrescentRating', category: 'Travel', imageId: 'book-20', summary: {id: 'Tips dan trik penting untuk merencanakan perjalanan halal yang sempurna.', en: 'Essential tips and tricks for planning the perfect halal trip.'}, authorCountry: {id: 'Singapura', en: 'Singapore'} },
];
