export enum ReviewSentiment {
  POSITIVE = 'POSITIVE',
  NEUTRAL = 'NEUTRAL',
  NEGATIVE = 'NEGATIVE'
}

export interface Review {
  id: string;
  author: string;
  location?: string;
  date: string;
  title: string;
  content: string;
  sentiment: ReviewSentiment;
  source: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: 'Beer' | 'Wine' | 'Snacks' | 'Cocktails' | 'Spirits' | 'Non-Alcoholic';
  description?: string;
  image?: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  yearsInBusiness: number;
  priceRange: string;
  neighborhood: string;
}