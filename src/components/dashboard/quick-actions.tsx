'use client';

import Link from 'next/link';
import { Camera, Droplets, TrendingUp, Users, FileText, BarChart3, Plus, MapPin } from 'lucide-react';

const actions = [
  {
    title: 'Disease Check',
    description: 'Upload crop images for AI diagnosis',
    href: '/disease-check',
    icon: Camera,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    hoverColor: 'hover:bg-red-100',
  },
  {
    title: 'Soil Analysis',
    description: 'Get soil health recommendations',
    href: '/soil-analysis',
    icon: Droplets,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    hoverColor: 'hover:bg-blue-100',
  },
  {
    title: 'Market Prices',
    description: 'Check current crop prices',
    href: '/market-prices',
    icon: TrendingUp,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    hoverColor: 'hover:bg-green-100',
  },
  {
    title: 'Community',
    description: 'Connect with other farmers',
    href: '/community',
    icon: Users,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    hoverColor: 'hover:bg-purple-100',
  },
  {
    title: 'Reports',
    description: 'View farm reports & analytics',
    href: '/reports',
    icon: FileText,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    hoverColor: 'hover:bg-orange-100',
  },
  {
    title: 'Add Farm',
    description: 'Register a new farm location',
    href: '/farms/new',
    icon: Plus,
    color: 'text-primary-600',
    bgColor: 'bg-primary-50',
    hoverColor: 'hover:bg-primary-100',
  },
];

export function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        <Link
          href="/actions"
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {actions.map((action, index) => (
          <Link
            key={index}
            href={action.href}
            className={`group relative bg-white rounded-lg p-4 border border-gray-200 hover:border-primary-200 transition-all duration-200 ${action.hoverColor}`}
          >
            <div className="text-center">
              <div className={`w-12 h-12 ${action.bgColor} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200`}>
                <action.icon className={`w-6 h-6 ${action.color}`} />
              </div>
              <h3 className="text-sm font-medium text-gray-900 mb-1 group-hover:text-primary-700">
                {action.title}
              </h3>
              <p className="text-xs text-gray-500 leading-tight">
                {action.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Farms */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Recent Farms</h3>
          <Link
            href="/farms"
            className="text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            Manage farms
          </Link>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">Kumar Farm</p>
              <p className="text-xs text-gray-500">Delhi, India • 5.5 acres</p>
            </div>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">Sharma Farm</p>
              <p className="text-xs text-gray-500">Mumbai, India • 3.2 acres</p>
            </div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
