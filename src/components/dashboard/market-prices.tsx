'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, MapPin, Calendar, ExternalLink } from 'lucide-react';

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
  },
];

export function MarketPrices() {
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCrop, setSelectedCrop] = useState<string>('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPrices(mockMarketPrices);
      setLoading(false);
    }, 1000);
  }, []);

  const crops = ['all', ...Array.from(new Set(prices.map(price => price.crop)))];

  const filteredPrices = selectedCrop === 'all' 
    ? prices 
    : prices.filter(price => price.crop === selectedCrop);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Market Prices</h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center">
          View all markets
          <ExternalLink className="w-4 h-4 ml-1" />
        </button>
      </div>

      {/* Crop Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {crops.map((crop) => (
            <button
              key={crop}
              onClick={() => setSelectedCrop(crop)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCrop === crop
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {crop === 'all' ? 'All Crops' : crop}
            </button>
          ))}
        </div>
      </div>

      {/* Market Prices List */}
      <div className="space-y-4">
        {filteredPrices.map((price) => (
          <div key={price.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-semibold text-gray-900">{price.crop}</h3>
                <span className="text-sm text-gray-500">({price.unit})</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">
                  ₹{price.price.toLocaleString()}
                </div>
                <div className="flex items-center text-sm">
                  {price.change >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                  )}
                  <span className={price.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {price.change >= 0 ? '+' : ''}{price.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{price.mandi}, {price.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(price.date).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Price Change Details */}
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">
                  {price.change >= 0 ? 'Increased by' : 'Decreased by'} ₹{Math.abs(price.change)}
                </span>
                <span className="text-gray-500">
                  vs previous day
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Market Insights */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Market Insights</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Wheat prices are trending upward due to increased demand</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span>Rice prices have dropped due to surplus supply</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span>Tomato prices are volatile due to weather conditions</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex space-x-3">
          <button className="flex-1 btn btn-primary py-2 text-sm">
            Set Price Alerts
          </button>
          <button className="flex-1 btn btn-outline py-2 text-sm">
            View Historical Data
          </button>
        </div>
      </div>
    </div>
  );
}



