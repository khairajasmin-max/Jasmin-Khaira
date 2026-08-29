export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY';

export interface ActivityItem {
  id: string;
  time: string;
  title: string;
  description: string;
  location: string;
  category: 'sightseeing' | 'dining' | 'relaxation' | 'culture' | 'adventure' | 'transit';
  cost: number;
  completed?: boolean;
  notes?: string;
  image?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  date: string;
  theme: string;
  summary: string;
  activities: ActivityItem[];
}

export interface TripItinerary {
  id: string;
  title: string;
  subtitle: string;
  destination: string;
  country: string;
  durationDays: number;
  durationNights: number;
  heroImage: string;
  mapImage?: string;
  tags: string[];
  totalEstimatedCost: number;
  currency: CurrencyCode;
  season: string;
  issueNumber: string;
  curatorStatement: string;
  weather: {
    temp: string;
    condition: string;
    iconName: string;
  };
  days: ItineraryDay[];
  packingList: { id: string; item: string; packed: boolean; category: string }[];
  coordinates?: { lat: number; lng: number };
}

export interface DestinationCard {
  id: string;
  name: string;
  country: string;
  region: 'Europe' | 'Asia-Pacific' | 'Nordic' | 'Tropical' | 'Americas';
  tagline: string;
  description: string;
  image: string;
  rating: number;
  idealDays: string;
  estimatedDailyBudget: number;
  vibe: string[];
  bestSeason: string;
  curatorPick?: boolean;
}

export interface TravelStory {
  id: string;
  title: string;
  author: string;
  role: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  issueNo: string;
  destination: string;
}

export type ViewTab = 'explore' | 'destinations' | 'itinerary' | 'my-trips' | 'stories';
