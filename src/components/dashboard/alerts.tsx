'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, Droplets, Thermometer, Bug, TrendingUp, X, CheckCircle } from 'lucide-react';
import { Alert } from '@/types';

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'weather',
    severity: 'high',
    title: 'Heavy Rainfall Alert',
    description: 'Heavy rainfall expected in 2 days. Consider harvesting early crops and protecting sensitive plants.',
    timestamp: '1 hour ago',
    farmName: 'Kumar Farm',
    actionRequired: true,
  },
  {
    id: '2',
    type: 'disease',
    severity: 'medium',
    title: 'Wheat Rust Detected',
    description: 'Wheat rust detected in Field A with 87% confidence. Immediate treatment recommended.',
    timestamp: '3 hours ago',
    farmName: 'Kumar Farm',
    cropName: 'Wheat',
    actionRequired: true,
  },
  {
    id: '3',
    type: 'irrigation',
    severity: 'low',
    title: 'Irrigation Needed',
    description: 'Soil moisture levels are low in Field B. Consider scheduling irrigation.',
    timestamp: '6 hours ago',
    farmName: 'Sharma Farm',
    actionRequired: false,
  },
  {
    id: '4',
    type: 'pest',
    severity: 'medium',
    title: 'Pest Activity Detected',
    description: 'Increased pest activity detected in rice fields. Monitor closely and consider preventive measures.',
    timestamp: '1 day ago',
    farmName: 'Sharma Farm',
    cropName: 'Rice',
    actionRequired: true,
  },
  {
    id: '5',
    type: 'market',
    severity: 'low',
    title: 'Price Drop Alert',
    description: 'Wheat prices have dropped by 3% in local mandi. Consider holding or finding alternative markets.',
    timestamp: '2 days ago',
    actionRequired: false,
  },
];

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'weather':
      return <Thermometer className="w-5 h-5" />;
    case 'disease':
      return <AlertTriangle className="w-5 h-5" />;
    case 'pest':
      return <Bug className="w-5 h-5" />;
    case 'irrigation':
      return <Droplets className="w-5 h-5" />;
    case 'market':
      return <TrendingUp className="w-5 h-5" />;
    case 'system':
      return <AlertTriangle className="w-5 h-5" />;
    default:
      return <AlertTriangle className="w-5 h-5" />;
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'low':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'medium':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'high':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'critical':
      return 'text-red-600 bg-red-50 border-red-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

export function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAlerts(mockAlerts);
      setLoading(false);
    }, 1000);
  }, []);

  const dismissAlert = (alertId: string) => {
    setAlerts(alerts.filter((alert: Alert) => alert.id !== alertId));
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Alerts & Notifications</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {alerts.filter(alert => alert.actionRequired).length} require action
          </span>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View all
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">All Clear!</h3>
            <p className="text-gray-500">No alerts at the moment.</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`border rounded-lg p-4 ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-sm font-semibold">{alert.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                      {alert.actionRequired && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Action Required
                        </span>
                      )}
                    </div>
                    <p className="text-sm opacity-90 mb-2">{alert.description}</p>
                    {(alert.farmName || alert.cropName) && (
                      <div className="flex items-center space-x-2">
                        {alert.farmName && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white bg-opacity-50">
                            {alert.farmName}
                          </span>
                        )}
                        {alert.cropName && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white bg-opacity-50">
                            {alert.cropName}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="text-xs opacity-75 mt-2">{alert.timestamp}</div>
                  </div>
                </div>
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="flex-shrink-0 p-1 hover:bg-white hover:bg-opacity-50 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {alert.actionRequired && (
                <div className="mt-4 pt-4 border-t border-current border-opacity-20">
                  <div className="flex items-center space-x-2">
                    <button className="px-3 py-1 bg-white bg-opacity-50 text-sm font-medium rounded-lg hover:bg-opacity-75 transition-colors">
                      Take Action
                    </button>
                    <button className="px-3 py-1 text-sm font-medium rounded-lg hover:bg-white hover:bg-opacity-50 transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Alert Settings */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          Manage alert preferences
        </button>
      </div>
    </div>
  );
}
