'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, MapPin, Calendar, Filter, Search, RefreshCw } from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

interface MarketPrice {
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

const mockMarketPrices: MarketPrice[] = [
  {
    id: '1',
    crop: 'Wheat',
    mandi: 'Delhi',
    price: 2200,
    unit: 'quintal',
    change: 100,
    changePercent: 4.76,
    date: '2024-01-15',
    location: 'Delhi, India',
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    id: '2',
    crop: 'Rice',
    mandi: 'Delhi',
    price: 2800,
    unit: 'quintal',
    change: -50,
    changePercent: -1.75,
    date: '2024-01-15',
    location: 'Delhi, India',
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    id: '3',
    crop: 'Tomato',
    mandi: 'Mumbai',
    price: 45,
    unit: 'kg',
    change: 5,
    changePercent: 12.5,
    date: '2024-01-15',
    location: 'Mumbai, India',
    coordinates: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: '4',
    crop: 'Onion',
    mandi: 'Mumbai',
    price: 35,
    unit: 'kg',
    change: -2,
    changePercent: -5.41,
    date: '2024-01-15',
    location: 'Mumbai, India',
    coordinates: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: '5',
    crop: 'Cotton',
    mandi: 'Ahmedabad',
    price: 6500,
    unit: 'quintal',
    change: 200,
    changePercent: 3.17,
    date: '2024-01-15',
    location: 'Ahmedabad, India',
    coordinates: { lat: 23.0225, lng: 72.5714 }
  },
  {
    id: '6',
    crop: 'Sugarcane',
    mandi: 'Pune',
    price: 320,
    unit: 'quintal',
    change: 0,
    changePercent: 0,
    date: '2024-01-15',
    location: 'Pune, India',
    coordinates: { lat: 18.5204, lng: 73.8567 }
  },
  {
    id: '7',
    crop: 'Potato',
    mandi: 'Kolkata',
    price: 25,
    unit: 'kg',
    change: 3,
    changePercent: 13.64,
    date: '2024-01-15',
    location: 'Kolkata, India',
    coordinates: { lat: 22.5726, lng: 88.3639 }
  },
  {
    id: '8',
    crop: 'Maize',
    mandi: 'Hyderabad',
    price: 1800,
    unit: 'quintal',
    change: -25,
    changePercent: -1.37,
    date: '2024-01-15',
    location: 'Hyderabad, India',
    coordinates: { lat: 17.3850, lng: 78.4867 }
  }
];

const crops = ['All Crops', 'Wheat', 'Rice', 'Tomato', 'Onion', 'Cotton', 'Sugarcane', 'Potato', 'Maize'];
const mandis = ['All Mandis', 'Delhi', 'Mumbai', 'Ahmedabad', 'Pune', 'Kolkata', 'Hyderabad'];

export default function MarketPricesPage() {
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCrop, setSelectedCrop] = useState('All Crops');
  const [selectedMandi, setSelectedMandi] = useState('All Mandis');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'price' | 'change' | 'name'>('name');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPrices(mockMarketPrices);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredPrices = prices.filter(price => {
    const matchesCrop = selectedCrop === 'All Crops' || price.crop === selectedCrop;
    const matchesMandi = selectedMandi === 'All Mandis' || price.mandi === selectedMandi;
    const matchesSearch = price.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         price.mandi.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCrop && matchesMandi && matchesSearch;
  });

  const sortedPrices = [...filteredPrices].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return b.price - a.price;
      case 'change':
        return b.changePercent - a.changePercent;
      case 'name':
        return a.crop.localeCompare(b.crop);
      default:
        return 0;
    }
  });

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setPrices(mockMarketPrices);
      setLoading(false);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Market Prices</h1>
              <p className="text-gray-600 mt-2">
                Real-time crop prices across major mandis in India
              </p>
            </div>
            <button
              onClick={handleRefresh}
              className="btn btn-outline flex items-center"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search crops or mandis..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Crop Filter */}
            <select
              className="input"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
            >
              {crops.map(crop => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>

            {/* Mandi Filter */}
            <select
              className="input"
              value={selectedMandi}
              onChange={(e) => setSelectedMandi(e.target.value)}
            >
              {mandis.map(mandi => (
                <option key={mandi} value={mandi}>{mandi}</option>
              ))}
            </select>

            {/* Sort By */}
            <select
              className="input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'price' | 'change' | 'name')}
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="change">Sort by Change</option>
            </select>
          </div>
        </div>

        {/* Market Prices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedPrices.map((price) => (
            <div key={price.id} className="bg-white rounded-xl shadow-soft p-6 hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{price.crop}</h3>
                <div className="flex items-center space-x-1">
                  {price.change >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  )}
                  <span className={`text-sm font-medium ${
                    price.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {price.change >= 0 ? '+' : ''}{price.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="text-2xl font-bold text-gray-900">
                  ₹{price.price.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">per {price.unit}</div>
              </div>

              {/* Location */}
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{price.mandi}, {price.location}</span>
              </div>

              {/* Date */}
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{new Date(price.date).toLocaleDateString()}</span>
              </div>

              {/* Change Details */}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    {price.change >= 0 ? 'Increased by' : 'Decreased by'} ₹{Math.abs(price.change)}
                  </span>
                  <span className="text-gray-500">vs previous day</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 btn btn-primary py-2 text-sm">
                  Set Alert
                </button>
                <button className="flex-1 btn btn-outline py-2 text-sm">
                  View History
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Market Insights */}
        <div className="mt-8 bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">+5.2%</div>
              <div className="text-sm text-gray-600">Average Price Increase</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">12</div>
              <div className="text-sm text-gray-600">Active Mandis</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">8</div>
              <div className="text-sm text-gray-600">Crop Categories</div>
            </div>
          </div>
        </div>

        {/* Price Alerts Setup */}
        <div className="mt-8 bg-gradient-to-r from-primary-50 to-sky-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stay Updated with Price Alerts</h3>
          <p className="text-gray-600 mb-4">
            Get notified when crop prices reach your target levels. Never miss a profitable selling opportunity.
          </p>
          <button className="btn btn-primary">
            Set Up Price Alerts
          </button>
        </div>
      </main>
    </div>
  );
}



