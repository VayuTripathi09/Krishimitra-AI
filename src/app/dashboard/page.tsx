'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/app/providers';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { WeatherCard } from '@/components/dashboard/weather-card';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { FarmOverview } from '@/components/dashboard/farm-overview';
import { MarketPrices } from '@/components/dashboard/market-prices';
import { Alerts } from '@/components/dashboard/alerts';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [dashboardLoading, setDashboardLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    } else if (user) {
      // Simulate loading dashboard data
      setTimeout(() => setDashboardLoading(false), 1000);
    }
  }, [user, loading, router]);

  if (loading || dashboardLoading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user.user_metadata?.name || 'Farmer'}!
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening on your farm today.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <QuickActions />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weather Card */}
            <WeatherCard />
            
            {/* Farm Overview */}
            <FarmOverview />
            
            {/* Recent Activity */}
            <RecentActivity />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Alerts */}
            <Alerts />
            
            {/* Market Prices */}
            <MarketPrices />
          </div>
        </div>
      </main>
    </div>
  );
}



