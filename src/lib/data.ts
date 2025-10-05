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
