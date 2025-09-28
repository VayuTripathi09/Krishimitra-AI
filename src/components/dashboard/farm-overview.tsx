'use client';

import { useState, useEffect } from 'react';
import { MapPin, TrendingUp, TrendingDown, Calendar, Droplets, Sun } from 'lucide-react';
import { FarmData } from '@/types';

const mockFarmData: FarmData[] = [
  {
    id: '1',
    name: 'Kumar Farm',
    location: 'Delhi, India',
    size: 5.5,
    totalPlots: 3,
    activeCrops: 2,
    thisMonthYield: 45,
    lastMonthYield: 38,
    soilHealth: 'good',
    irrigationStatus: 'optimal',
    nextHarvest: '2024-03-15',
  },
  {
    id: '2',
    name: 'Sharma Farm',
    location: 'Mumbai, India',
    size: 3.2,
    totalPlots: 2,
    activeCrops: 1,
    thisMonthYield: 28,
    lastMonthYield: 32,
    soilHealth: 'excellent',
    irrigationStatus: 'needs_water',
    nextHarvest: '2024-02-28',
  },
];

const getSoilHealthColor = (health: string) => {
  switch (health) {
    case 'excellent': return 'text-green-600 bg-green-50';
    case 'good': return 'text-blue-600 bg-blue-50';
    case 'fair': return 'text-yellow-600 bg-yellow-50';
    case 'poor': return 'text-red-600 bg-red-50';
    default: return 'text-gray-600 bg-gray-50';
  }
};

const getIrrigationStatusColor = (status: string) => {
  switch (status) {
    case 'optimal': return 'text-green-600 bg-green-50';
    case 'needs_water': return 'text-yellow-600 bg-yellow-50';
    case 'overwatered': return 'text-red-600 bg-red-50';
    default: return 'text-gray-600 bg-gray-50';
  }
};

export function FarmOverview() {
  const [farms, setFarms] = useState<FarmData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFarms(mockFarmData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Farm Overview</h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          View all farms
        </button>
      </div>

      <div className="space-y-6">
        {farms.map((farm: FarmData) => (
          <div key={farm.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            {/* Farm Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{farm.name}</h3>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <MapPin className="w-4 h-4 mr-1" />
                  {farm.location} • {farm.size} acres
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{farm.thisMonthYield}</div>
                <div className="text-sm text-gray-500">quintals this month</div>
              </div>
            </div>

            {/* Farm Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">{farm.totalPlots}</div>
                <div className="text-sm text-gray-500">Total Plots</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">{farm.activeCrops}</div>
                <div className="text-sm text-gray-500">Active Crops</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">{farm.lastMonthYield}</div>
                <div className="text-sm text-gray-500">Last Month</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {farm.thisMonthYield > farm.lastMonthYield ? (
                    <span className="text-green-600 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      +{((farm.thisMonthYield - farm.lastMonthYield) / farm.lastMonthYield * 100).toFixed(1)}%
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 mr-1" />
                      -{((farm.lastMonthYield - farm.thisMonthYield) / farm.lastMonthYield * 100).toFixed(1)}%
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">vs Last Month</div>
              </div>
            </div>

            {/* Farm Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSoilHealthColor(farm.soilHealth)}`}>
                  Soil: {farm.soilHealth}
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getIrrigationStatusColor(farm.irrigationStatus)}`}>
                  Irrigation: {farm.irrigationStatus.replace('_', ' ')}
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="w-4 h-4 mr-1" />
                Next harvest: {new Date(farm.nextHarvest).toLocaleDateString()}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-100">
              <button className="flex items-center px-3 py-1 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors">
                <Droplets className="w-4 h-4 mr-1" />
                Check Irrigation
              </button>
              <button className="flex items-center px-3 py-1 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors">
                <Sun className="w-4 h-4 mr-1" />
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Farm Button */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <button className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-primary-600 hover:border-primary-300 transition-colors">
          <span className="text-lg mr-2">+</span>
          Add New Farm
        </button>
      </div>
    </div>
  );
}
