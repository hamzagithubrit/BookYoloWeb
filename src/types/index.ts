// Airbnb Listing Types
export interface AirbnbListing {
  id: string;
  property_id: string;
  url: string;
  title: string;
  host_name: string;
  host_id: string;
  price: number;
  rating: number;
  review_count: number;
  location: string;
  property_type: string;
  room_type: string;
  accommodates: number;
  bedrooms: number;
  bathrooms: number;
  beds: number;
  amenities: string[];
  description: string;
  instant_bookable: boolean;
  superhost: boolean;
  response_rate: number;
  response_time: string;
  cancellation_policy: string;
  cleaning_fee: number;
  service_fee: number;
  total_price: number;
  minimum_nights: number;
  maximum_nights: number;
  availability_365: number;
  last_review: string;
  first_review: string;
  review_scores_rating: number;
  review_scores_accuracy: number;
  review_scores_cleanliness: number;
  review_scores_checkin: number;
  review_scores_communication: number;
  review_scores_location: number;
  review_scores_value: number;
  booking_ratio: number;
  created_at: string;
  updated_at: string;
}

// Review Types
export interface Review {
  id: string;
  listing_id: string;
  reviewer_id: string;
  reviewer_name: string;
  date: string;
  rating: number;
  comment: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  language: string;
  verified: boolean;
}

// Reality Score Types
export interface RealityScore {
  score: number; // 0-100
  label: string; // e.g., "Looks Legit", "Booking Nightmare"
  tagline: string;
  base_score: number; // 62-90 from Airbnb rating
  adjusted_score: number; // Final score after all adjustments
  confidence: number; // 0-1 confidence in the analysis
}

// Analysis Parameters
export interface AnalysisParameters {
  reviewBiasAuthenticity: {
    score: number;
    weight: number; // 50%
    factors: string[];
  };
  listingOversellExpectationGap: {
    score: number;
    weight: number; // 40%
    factors: string[];
  };
  hostBehavior: {
    score: number;
    weight: number; // 10%
    factors: string[];
  };
  bookingRatioAdjustment: {
    penalty: number;
    unweighted: boolean;
  };
}

// Analysis Results
export interface AnalysisResults {
  realityScore: RealityScore;
  parameters: AnalysisParameters;
  qualitativeNotes: string[];
  topRedFlags: string[];
  reviewVolumeComment: string;
  bookingRatioComment: string;
  debugData: any;
  scanDate: string;
  modelUsed: 'gpt-3.5-turbo' | 'gpt-4o';
}

// User Types
export interface User {
  id: string;
  email: string;
  plan: 'free' | 'deep-analysis';
  scan_count: number;
  scan_limit: number;
  created_at: string;
  updated_at: string;
}

// Scan History
export interface ScanHistory {
  id: string;
  user_id: string;
  listing_url: string;
  listing_id?: string;
  plan: 'free' | 'deep-analysis';
  results: any;
  metadata: any;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  error?: string;
}

export interface ScanRequest {
  url: string;
  userId?: string;
  plan: 'free' | 'deep-analysis';
}

export interface ScanResponse {
  success: boolean;
  plan: 'free' | 'deep-analysis';
  model: 'gpt-3.5-turbo' | 'gpt-4o';
  results: any;
  metadata: {
    scanDate: string;
    listingId: string;
    cached: boolean;
  };
  error?: string;
}

// Plan Types
export interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'yearly';
  features: string[];
  scan_limit: number;
  model: 'gpt-3.5-turbo' | 'gpt-4o';
}

// Form Types
export interface ScanFormData {
  url: string;
}

export interface UserFormData {
  email: string;
  plan: 'free' | 'deep-analysis';
} 