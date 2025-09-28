// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  role: 'FARMER' | 'EXPERT' | 'ADMIN';
  language: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Farm types
export interface Farm {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  size: number;
  soilProfile?: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

// Plot types
export interface Plot {
  id: string;
  name: string;
  area: number;
  cropHistory: Array<{
    crop: string;
    season: string;
    yield: number;
  }>;
  createdAt: Date;
  updatedAt: Date;
  farmId: string;
}

// Soil Report types
export interface SoilReport {
  id: string;
  date: Date;
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  notes?: string;
  source: 'LAB' | 'SATELLITE' | 'IOT' | 'MANUAL';
  createdAt: Date;
  updatedAt: Date;
  plotId: string;
  farmId: string;
}

// Disease Case types
export interface DiseaseCase {
  id: string;
  imageUrl: string;
  predictedLabel: string;
  confidence: number;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  treatments: Array<{
    type: 'organic' | 'chemical';
    name: string;
    description: string;
    effectiveness: 'low' | 'medium' | 'high';
  }>;
  reviewedBy?: string;
  createdAt: Date;
  updatedAt: Date;
  plotId: string;
  userId: string;
}

// Weather types
export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  visibility: number;
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    condition: string;
    precipitation: number;
  }>;
}

// Market Price types
export interface MarketPrice {
  id: string;
  crop: string;
  mandi: string;
  price: number;
  unit: string;
  change: number;
  changePercent: number;
  date: string;
  location: string;
  coordinates: { lat: number; lng: number };
}

// Alert types
export interface Alert {
  id: string;
  type: 'weather' | 'disease' | 'pest' | 'irrigation' | 'market' | 'system';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  farmName?: string;
  cropName?: string;
  actionRequired: boolean;
}

// Farm Data types for dashboard
export interface FarmData {
  id: string;
  name: string;
  location: string;
  size: number;
  totalPlots: number;
  activeCrops: number;
  thisMonthYield: number;
  lastMonthYield: number;
  soilHealth: 'excellent' | 'good' | 'fair' | 'poor';
  irrigationStatus: 'optimal' | 'needs_water' | 'overwatered';
  nextHarvest: string;
}

// Activity types
export interface Activity {
  id: string;
  type: 'disease_check' | 'soil_analysis' | 'harvest' | 'alert' | 'irrigation' | 'market_update';
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'warning' | 'success';
  farmName?: string;
  cropName?: string;
}

// Community Post types
export interface CommunityPost {
  id: string;
  author: {
    name: string;
    role: 'FARMER' | 'EXPERT';
    avatar: string;
    verified: boolean;
  };
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  tags: string[];
  isLiked: boolean;
}

// Analytics types
export interface AnalyticsData {
  revenue: {
    current: number;
    previous: number;
    change: number;
    changePercent: number;
  };
  expenses: {
    current: number;
    previous: number;
    change: number;
    changePercent: number;
  };
  profit: {
    current: number;
    previous: number;
    change: number;
    changePercent: number;
  };
  yield: {
    current: number;
    previous: number;
    change: number;
    changePercent: number;
  };
  monthlyData: Array<{
    month: string;
    revenue: number;
    expenses: number;
    profit: number;
    yield: number;
  }>;
  topCrops: Array<{
    name: string;
    revenue: number;
    yield: number;
    profitability: number;
  }>;
  farmPerformance: Array<{
    farm: string;
    revenue: number;
    yield: number;
    efficiency: number;
  }>;
}

// Soil Analysis Result types
export interface SoilAnalysisResult {
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  organicMatter: number;
  recommendations: {
    fertilizers: Array<{
      name: string;
      amount: string;
      timing: string;
      method: string;
    }>;
    crops: Array<{
      name: string;
      suitability: 'excellent' | 'good' | 'fair' | 'poor';
      expectedYield: string;
      profitability: 'high' | 'medium' | 'low';
    }>;
    improvements: string[];
  };
  healthScore: number;
  lastUpdated: string;
}

// Disease Result types
export interface DiseaseResult {
  disease: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  treatments: Array<{
    type: 'organic' | 'chemical';
    name: string;
    description: string;
    effectiveness: 'low' | 'medium' | 'high';
  }>;
  prevention: string[];
  images: string[];
}



