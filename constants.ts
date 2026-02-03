import { BusinessInfo, MenuItem, Review, ReviewSentiment } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Darwin's Theory",
  address: "426 G St",
  city: "Anchorage",
  state: "AK",
  zip: "99501",
  phone: "(907) 277-5322",
  yearsInBusiness: 11,
  priceRange: "$",
  neighborhood: "Downtown Anchorage"
};

export const OPENING_HOURS = [
  { day: "Monday", hours: "10:00 am - 2:30 am" },
  { day: "Tuesday", hours: "10:00 am - 2:30 am" },
  { day: "Wednesday", hours: "10:00 am - 2:30 am" },
  { day: "Thursday", hours: "10:00 am - 2:30 am" },
  { day: "Friday", hours: "10:00 am - 2:30 am" },
  { day: "Saturday", hours: "10:00 am - 2:30 am" },
  { day: "Sunday", hours: "10:00 am - 2:30 am" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: "Pabst Blue Ribbon",
    price: "$4.25",
    category: "Beer",
    description: "The classic American lager. Best served ice cold.",
    image: "https://picsum.photos/seed/pbr/400/300"
  },
  {
    id: '2',
    name: "Kendall-Jackson Chardonnay",
    price: "$6.75",
    category: "Wine",
    description: "Tropical flavors such as pineapple, mango, and papaya.",
    image: "https://picsum.photos/seed/wine1/400/300"
  },
  {
    id: '3',
    name: "Sutter Home Chardonnay",
    price: "$4.75",
    category: "Wine",
    description: "Rich and creamy with apple and pear notes.",
    image: "https://picsum.photos/seed/wine2/400/300"
  },
  {
    id: '4',
    name: "Columbia Crest Chardonnay",
    price: "$6.75",
    category: "Wine",
    description: "Balanced acidity with a smooth finish.",
    image: "https://picsum.photos/seed/wine3/400/300"
  },
  {
    id: '5',
    name: "Fresh Popcorn",
    price: "Free",
    category: "Snacks",
    description: "Our famous free popcorn, always fresh and salty.",
    image: "https://picsum.photos/seed/popcorn/400/300"
  },
  {
    id: '6',
    name: "Old Fashioned",
    price: "$12.00",
    category: "Cocktails",
    description: "Bourbon, bitters, and sugar with an orange twist.",
    image: "https://picsum.photos/seed/oldfashioned/400/300"
  },
  {
    id: '7',
    name: "Margarita",
    price: "$10.00",
    category: "Cocktails",
    description: "Tequila, lime juice, and Cointreau served with a salted rim.",
    image: "https://picsum.photos/seed/margarita/400/300"
  },
  {
    id: '8',
    name: "Jameson Irish Whiskey",
    price: "$8.00",
    category: "Spirits",
    description: "Smooth and balanced whiskey with spicy, nutty and vanilla notes.",
    image: "https://picsum.photos/seed/jameson/400/300"
  },
  {
    id: '9',
    name: "Pretzels",
    price: "$3.00",
    category: "Snacks",
    description: "Crunchy salted pretzels, perfect with a cold beer.",
    image: "https://picsum.photos/seed/pretzels/400/300"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "azroyalsfan",
    location: "Phoenix, Arizona",
    date: "09/12/2025",
    title: "My Favorite Dive Bar!",
    content: "Always an eclectic and unpredictable crowd! Rainier in a bottle clinches the deal! Always a good time! Free popcorn and a good pizza place next door.",
    sentiment: ReviewSentiment.POSITIVE,
    source: "TripAdvisor"
  },
  {
    id: 'r2',
    author: "Indi A",
    location: "Anchorage, Alaska",
    date: "02/02/2025",
    title: "Just a Regular Bar",
    content: "Bit of a rough and ready bar. Service was okay. Not great. But fun place to hang out downtown for a drink. The free popcorn is a bonus.",
    sentiment: ReviewSentiment.NEUTRAL,
    source: "TripAdvisor"
  },
  {
    id: 'r3',
    author: "Relax777213",
    location: "",
    date: "04/21/2024",
    title: "Best bar in Anchorage. PERIOD.",
    content: "This is a local hangout. Very friendly and welcoming. Free popcorn and very reasonable prices for drinks. Don't come here to eat lunch. Come here to relax and enjoy a quiet respite. The people will answer anything you ask, and the answers are honest.",
    sentiment: ReviewSentiment.POSITIVE,
    source: "TripAdvisor"
  },
  {
    id: 'r4',
    author: "Damien O",
    location: "",
    date: "06/25/2024",
    title: "Service Issue",
    content: "Asked for Jameson Irish whiskey. We were served tequila coloured with caramel. I have been a customer here for nearly 20 years. I won’t be back.",
    sentiment: ReviewSentiment.NEGATIVE,
    source: "TripAdvisor"
  },
  {
    id: 'r5',
    author: "Ivan K",
    location: "Austin, Texas",
    date: "12/06/2024",
    title: "Absurd",
    content: "I am absolutely confused. I don't know if it is a good place or not. I wanted to pay with two different cards and they kicked me out.",
    sentiment: ReviewSentiment.NEGATIVE,
    source: "TripAdvisor"
  }
];

export const FEATURES = [
  "11 Years in Business",
  "Locally Owned",
  "Popular with Locals & Tourists",
  "Free Popcorn",
  "Downtown Location"
];

export const PAYMENT_METHODS = [
  "Amex", "Cash", "Check", "Debit", "Diners Club", "Discover", "Master Card", "Visa"
];