'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Calendar, Filter } from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

interface AnalyticsData {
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

const mockAnalyticsData: AnalyticsData = {
  revenue: {
    current: 125000,
    previous: 98000,
    change: 27000,
    changePercent: 27.55
  },
  expenses: {
    current: 45000,
    previous: 52000,
    change: -7000,
    changePercent: -13.46
  },
  profit: {
    current: 80000,
    previous: 46000,
    change: 34000,
    changePercent: 73.91
  },
  yield: {
    current: 45.5,
    previous: 38.2,
    change: 7.3,
    changePercent: 19.11
  },
  monthlyData: [
    { month: 'Jan', revenue: 25000, expenses: 12000, profit: 13000, yield: 35 },
    { month: 'Feb', revenue: 30000, expenses: 15000, profit: 15000, yield: 40 },
    { month: 'Mar', revenue: 35000, expenses: 18000, profit: 17000, yield: 42 },
    { month: 'Apr', revenue: 40000, expenses: 20000, profit: 20000, yield: 45 },
    { month: 'May', revenue: 45000, expenses: 22000, profit: 23000, yield: 48 },
    { month: 'Jun', revenue: 50000, expenses: 25000, profit: 25000, yield: 50 }
  ],
  topCrops: [
    { name: 'Wheat', revenue: 45000, yield: 45, profitability: 85 },
    { name: 'Rice', revenue: 35000, yield: 38, profitability: 78 },
    { name: 'Tomato', revenue: 25000, yield: 15, profitability: 92 },
    { name: 'Onion', revenue: 20000, yield: 20, profitability: 88 }
  ],
  farmPerformance: [
    { farm: 'Kumar Farm', revenue: 75000, yield: 45, efficiency: 92 },
    { farm: 'Sharma Farm', revenue: 50000, yield: 38, efficiency: 85 }
  ]
};

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedFarm, setSelectedFarm] = useState('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData(mockAnalyticsData);
      setLoading(false);
    }, 1000);
  }, [selectedPeriod, selectedFarm]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
              <p className="text-gray-600 mt-2">
                Track your farm's performance and make data-driven decisions
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                className="input"
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
              >
                <option value="3months">Last 3 months</option>
                <option value="6months">Last 6 months</option>
                <option value="1year">Last year</option>
                <option value="all">All time</option>
              </select>
              <select
                className="input"
                value={selectedFarm}
                onChange={(e) => setSelectedFarm(e.target.value)}
              >
                <option value="all">All farms</option>
                <option value="kumar">Kumar Farm</option>
                <option value="sharma">Sharma Farm</option>
              </select>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Revenue */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              ₹{data.revenue.current.toLocaleString()}
            </div>
            <div className="flex items-center text-sm">
              {data.revenue.change >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
              )}
              <span className={data.revenue.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                {data.revenue.change >= 0 ? '+' : ''}{data.revenue.changePercent.toFixed(1)}%
              </span>
              <span className="text-gray-500 ml-2">vs previous period</span>
            </div>
          </div>

          {/* Expenses */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Total Expenses</h3>
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              ₹{data.expenses.current.toLocaleString()}
            </div>
            <div className="flex items-center text-sm">
              {data.expenses.change >= 0 ? (
                <TrendingUp className="w-4 h-4 text-red-600 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-600 mr-1" />
              )}
              <span className={data.expenses.change >= 0 ? 'text-red-600' : 'text-green-600'}>
                {data.expenses.change >= 0 ? '+' : ''}{data.expenses.changePercent.toFixed(1)}%
              </span>
              <span className="text-gray-500 ml-2">vs previous period</span>
            </div>
          </div>

          {/* Profit */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Net Profit</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              ₹{data.profit.current.toLocaleString()}
            </div>
            <div className="flex items-center text-sm">
              {data.profit.change >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
              )}
              <span className={data.profit.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                {data.profit.change >= 0 ? '+' : ''}{data.profit.changePercent.toFixed(1)}%
              </span>
              <span className="text-gray-500 ml-2">vs previous period</span>
            </div>
          </div>

          {/* Yield */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Average Yield</h3>
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-2">
              {data.yield.current} quintals
            </div>
            <div className="flex items-center text-sm">
              {data.yield.change >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
              )}
              <span className={data.yield.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                {data.yield.change >= 0 ? '+' : ''}{data.yield.changePercent.toFixed(1)}%
              </span>
              <span className="text-gray-500 ml-2">vs previous period</span>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Performance */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Performance</h3>
            <div className="space-y-4">
              {data.monthlyData.map((month, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-900">{month.month}</div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm text-gray-900">₹{month.revenue.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">Revenue</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">₹{month.expenses.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">Expenses</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">₹{month.profit.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">Profit</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">{month.yield}q</div>
                      <div className="text-xs text-gray-500">Yield</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Crops */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Crops</h3>
            <div className="space-y-4">
              {data.topCrops.map((crop, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-primary-600">{index + 1}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{crop.name}</div>
                      <div className="text-sm text-gray-500">{crop.yield} quintals</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">₹{crop.revenue.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">{crop.profitability}% profit</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Farm Performance */}
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Farm Performance Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Farm</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Revenue</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Yield</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Efficiency</th>
                </tr>
              </thead>
              <tbody>
                {data.farmPerformance.map((farm, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-900">{farm.farm}</td>
                    <td className="py-3 px-4 text-right text-gray-900">₹{farm.revenue.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right text-gray-900">{farm.yield} quintals</td>
                    <td className="py-3 px-4 text-right">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        {farm.efficiency}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex space-x-4">
          <button className="btn btn-primary">
            Export Report
          </button>
          <button className="btn btn-outline">
            Set Goals
          </button>
          <button className="btn btn-outline">
            Compare with Peers
          </button>
        </div>
      </main>
    </div>
  );
}



