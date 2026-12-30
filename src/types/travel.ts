export interface Attraction {
  name: string;
  description: string;
  lat: number;
  lng: number;
  category: string;
}

export interface Destination {
  slug: string;
  number: string;
  name: string;
  country: string;
  region: 'Asia' | 'Europe' | 'North America' | 'Middle East' | 'India';
  tagline: string;
  shortDescription: string;
  overview: string;
  duration: string;
  durationDays: number;
  startingPriceUsd: number;
  cardAccent: string;
  heroImage: string;
  gallery: { url: string; caption: string }[];
  coordinates: [number, number];
  bestTimeToVisit: {
    season: string;
    weather: string;
    temperature: string;
  };
  topAttractions: Attraction[];
  popularActivities: string[];
  localTransportation: {
    airport: string;
    gettingAround: string[];
  };
  accommodations: {
    tier: 'Boutique' | 'Resort' | 'Luxury';
    name: string;
    area: string;
    pricePerNightUsd: number;
  }[];
  foodAndCulture: {
    highlights: string[];
    mustTryDishes: string[];
  };
  budgetBreakdown: {
    flightsEstimateUsd: number;
    stayPerNightUsd: number;
    foodAndTransportPerDayUsd: number;
    activitiesEstimateUsd: number;
  };
  experienceTags: string[];
  climateType: 'tropical' | 'temperate' | 'alpine' | 'desert' | 'misty-hills';
}

export interface ExperienceCategory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  recommendedDestinations: string[];
  highlights: string[];
  typicalDuration: string;
  startingPriceUsd: number;
}

export interface PackingItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'Essentials' | 'Documents' | 'Electronics' | 'Apparel' | 'Weather';
  climates: ('all' | 'tropical' | 'temperate' | 'alpine' | 'desert' | 'misty-hills')[];
  essential?: boolean;
}

export interface GeneratedDay {
  dayNumber: number;
  title: string;
  morningActivity: string;
  afternoonAttraction: string;
  eveningExperience: string;
  distanceKm: number;
  transportMode: string;
  estimatedDayCostUsd: number;
  staySuggestion: string;
}

export interface GeneratedItinerary {
  id?: string;
  destinationSlug: string;
  destinationName: string;
  departureCity: string;
  startDate: string;
  endDate: string;
  travellers: number;
  budgetTier: 'Essential' | 'Comfort' | 'Luxury';
  accommodationType: 'Boutique Hotel' | 'Eco Resort' | 'Luxury Villa' | 'City Heritage Stay';
  travelStyle: 'Relaxed' | 'Balanced' | 'Explorer';
  preferences: string[];
  totalEstimatedCostUsd: number;
  days: GeneratedDay[];
}

export interface BookingEnquiryPayload {
  fullName: string;
  email: string;
  mobile: string;
  destinationSlug: string;
  destinationName: string;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  packageTier: 'Essential Escape' | 'Signature Curated' | 'Private Luxury';
  specialRequirements: string;
  estimatedTotalUsd: number;
}
