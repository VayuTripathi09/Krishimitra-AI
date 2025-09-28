'use client';

import { useState, useEffect } from 'react';
import { Camera, Droplets, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface Activity {
  id: string;
  type: 'disease_check' | 'soil_analysis' | 'harvest' | 'alert' | 'irrigation' | 'market_update';
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'warning' | 'success';
  farmName?: string;
  cropName?: string;
}

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'disease_check',
    title: 'Disease Check Completed',
    description: 'Wheat rust detected in Field A with 87% confidence',
    timestamp: '2 hours ago',
    status: 'warning',
    farmName: 'Kumar Farm',
    cropName: 'Wheat',
  },
  {
    id: '2',
    type: 'soil_analysis',
    title: 'Soil Analysis Updated',
    description: 'Soil pH: 6.5, Nitrogen levels optimal',
    timestamp: '4 hours ago',
    status: 'success',
    farmName: 'Kumar Farm',
  },
  {
    id: '3',
    type: 'harvest',
    title: 'Harvest Completed',
    description: 'Rice harvest completed - 42 quintals collected',
    timestamp: '1 day ago',
    status: 'completed',
    farmName: 'Sharma Farm',
    cropName: 'Rice',
  },
  {
    id: '4',
    type: 'alert',
    title: 'Weather Alert',
    description: 'Heavy rainfall expected in 2 days',
    timestamp: '1 day ago',
    status: 'warning',
  },
  {
    id: '5',
    type: 'irrigation',
    title: 'Irrigation Scheduled',
    description: 'Field B irrigation scheduled for tomorrow',
    timestamp: '2 days ago',
    status: 'pending',
    farmName: 'Kumar Farm',
  },
  {
    id: '6',
    type: 'market_update',
    title: 'Market Price Update',
    description: 'Wheat prices increased by 5% in local mandi',
    timestamp: '3 days ago',
    status: 'success',
  },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'disease_check':
      return <Camera className="w-5 h-5" />;
    case 'soil_analysis':
      return <Droplets className="w-5 h-5" />;
    case 'harvest':
      return <CheckCircle className="w-5 h-5" />;
    case 'alert':
      return <AlertTriangle className="w-5 h-5" />;
    case 'irrigation':
      return <Droplets className="w-5 h-5" />;
    case 'market_update':
      return <TrendingUp className="w-5 h-5" />;
    default:
      return <Clock className="w-5 h-5" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'text-green-600 bg-green-50';
    case 'pending':
      return 'text-yellow-600 bg-yellow-50';
    case 'warning':
      return 'text-red-600 bg-red-50';
    case 'success':
      return 'text-blue-600 bg-blue-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

export function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setActivities(mockActivities);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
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
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
            {/* Icon */}
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getStatusColor(activity.status)}`}>
              {getActivityIcon(activity.type)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{activity.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                  {(activity.farmName || activity.cropName) && (
                    <div className="flex items-center space-x-2 mt-2">
                      {activity.farmName && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {activity.farmName}
                        </span>
                      )}
                      {activity.cropName && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                          {activity.cropName}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="text-xs text-gray-500 ml-4 flex-shrink-0">
                  {activity.timestamp}
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
              {activity.status}
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium py-2">
          Load more activities
        </button>
      </div>
    </div>
  );
}



