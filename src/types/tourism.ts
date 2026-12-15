export type Language = 'en' | 'fr' | 'ar';

export type LocalizedText = Record<Language, string>;

export type DestinationId =
  | 'constantine'
  | 'algiers'
  | 'tlemcen'
  | 'oran'
  | 'ghardaia'
  | 'djanet';

export type DestinationCategory =
  | 'coastal'
  | 'historical'
  | 'nature'
  | 'cultural'
  | 'desert'
  | 'modern';

export type AttractionDomain = 'heritage' | 'modern' | 'nature';

export type AttractionCategory =
  | 'monument'
  | 'palace'
  | 'museum'
  | 'archaeological'
  | 'old_quarter'
  | 'modern_urban'
  | 'natural';

export type PriceStatus = 'verified' | 'indicative' | 'free' | 'unavailable';

export type InterestId =
  | 'historical_heritage'
  | 'traditional_culture'
  | 'modern_lifestyle'
  | 'nature_adventure'
  | 'local_food'
  | 'festivals_events'
  | 'shopping'
  | 'photography'
  | 'family_activities'
  | 'traditional_crafts';

export type GuideLanguage =
  | 'Arabic'
  | 'English'
  | 'French'
  | 'Tamazight'
  | 'Spanish'
  | 'German';

export type GuideSpecialization =
  | 'historical'
  | 'cultural'
  | 'food'
  | 'nature'
  | 'family';

export type AccommodationType =
  | 'hotel'
  | 'guesthouse'
  | 'traditional_house'
  | 'homestay'
  | 'apartment';

export type TransportType = 'public_tram' | 'taxi_vtc' | 'private_driver' | 'walking';

export type GroupType = 'solo' | 'friends' | 'family';

export interface ImageRecord {
  url: string;
  attribution: string;
  source: string;
  sourceUrl: string;
}

export interface Destination {
  id: DestinationId;
  name: LocalizedText;
  wilaya: LocalizedText;
  wilayaCode: string;
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  highlight: LocalizedText;
  categories: DestinationCategory[];
  isRichMvp: boolean;
  heroImage: ImageRecord;
  intro: LocalizedText;
  history: LocalizedText;
  culturalIdentity: LocalizedText;
  localTraditions: LocalizedText[];
  foodHighlights: LocalizedText[];
  bestTimeToVisit: LocalizedText;
  transportOverview: LocalizedText;
}

export interface Attraction {
  id: string;
  destinationId: DestinationId;
  name: LocalizedText;
  wilaya: string;
  domain: AttractionDomain;
  category: AttractionCategory;
  description: LocalizedText;
  location: LocalizedText;
  culturalSignificance: LocalizedText;
  priceStatus: PriceStatus;
  estimatedPriceDzd: number | null;
  priceNote: LocalizedText;
  openingHours: LocalizedText;
  image: ImageRecord;
  informationSource: string;
  tags: string[];
  mapCoords: {
    x: number;
    y: number;
    district: LocalizedText;
  };
  suitableInterests: InterestId[];
}

export interface GuideProfile {
  id: string;
  isSampleProfile: true;
  name: LocalizedText;
  city: LocalizedText;
  destinationId: DestinationId;
  languages: GuideLanguage[];
  specializations: GuideSpecialization[];
  experienceLabel: LocalizedText;
  indicativeDailyRateDzd: number;
  bio: LocalizedText;
  initials: string;
}

export interface Accommodation {
  id: string;
  destinationId: DestinationId;
  name: LocalizedText;
  type: AccommodationType;
  location: LocalizedText;
  indicativePriceDzd: number | null;
  priceNote: LocalizedText;
  description: LocalizedText;
  maxGuests: number;
  services: {
    wifi: boolean;
    breakfast: boolean;
    parking: boolean;
    familyFriendly: boolean;
  };
  image: ImageRecord;
  informationSource: string;
}

export interface Dish {
  id: string;
  name: LocalizedText;
  origin: LocalizedText;
  destinationIds: DestinationId[];
  description: LocalizedText;
  culturalBackground: LocalizedText;
  localSettingNote: LocalizedText;
  indicativeMealDzd: number;
  image: ImageRecord;
  informationSource: string;
}

export interface ArtisanExperience {
  id: string;
  name: LocalizedText;
  craftType: 'pottery' | 'weaving' | 'carpets' | 'copperware' | 'woodwork';
  destinationId: DestinationId;
  location: LocalizedText;
  description: LocalizedText;
  culturalSignificance: LocalizedText;
  indicativeWorkshopDzd: number | null;
  priceNote: LocalizedText;
  image: ImageRecord;
  informationSource: string;
}

export interface CulturalEvent {
  id: string;
  name: LocalizedText;
  destinationId: DestinationId;
  category: 'music' | 'heritage' | 'crafts' | 'desert_tradition';
  description: LocalizedText;
  timingNote: LocalizedText;
  location: LocalizedText;
  image: ImageRecord;
  informationSource: string;
}

export interface PlannerPreferences {
  destinationId: DestinationId;
  budgetDzd: number;
  days: number;
  travelers: number;
  groupType: GroupType;
  interests: InterestId[];
  experienceFocus: 'balanced' | AttractionDomain;
  wantGuide: boolean;
  guideLanguage: GuideLanguage;
  transport: TransportType;
  accommodationType: AccommodationType;
}

export type TimeSlot = 'morning' | 'lunch' | 'afternoon' | 'evening';

export interface ItinerarySlotItem {
  slot: TimeSlot;
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  reason: LocalizedText;
  estimatedCostDzd: number;
  attractionId?: string;
  kind: 'attraction' | 'food' | 'experience' | 'leisure';
}

export interface ItineraryDay {
  dayNumber: number;
  items: ItinerarySlotItem[];
}

export interface BudgetBreakdown {
  accommodationDzd: number;
  foodDzd: number;
  transportDzd: number;
  activitiesDzd: number;
  guideDzd: number;
  totalDzd: number;
  userBudgetDzd: number;
  remainingDzd: number;
  isWithinBudget: boolean;
}

export interface GeneratedItinerary {
  preferences: PlannerPreferences;
  days: ItineraryDay[];
  budget: BudgetBreakdown;
  suggestedGuide: GuideProfile | null;
  suggestedStay: Accommodation | null;
  transportAdvice: LocalizedText;
  aiSummary?: string;
  aiSource?: 'groq' | 'fallback';
  aiModel?: string;
}
