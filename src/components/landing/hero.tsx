'use client';

import Link from 'next/link';
import { ArrowRight, Play, Shield, Zap, Globe } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Trusted{' '}
                <span className="text-primary-600">Field Companion</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                AI-powered, local language farming guidance — from seed to sale. 
                Get personalized crop recommendations, disease diagnosis, and market insights.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-primary-600" />
                <span>Disease Detection</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Zap className="w-4 h-4 text-primary-600" />
                <span>AI Recommendations</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Globe className="w-4 h-4 text-primary-600" />
                <span>Multi-language</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/auth/register"
                className="btn btn-primary px-8 py-4 text-lg font-semibold rounded-lg flex items-center justify-center group"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="btn btn-outline px-8 py-4 text-lg font-semibold rounded-lg flex items-center justify-center group">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Trusted by farmers across India</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-2xl font-bold text-gray-400">10K+</div>
                <div className="text-2xl font-bold text-gray-400">Active Farmers</div>
                <div className="text-2xl font-bold text-gray-400">50+</div>
                <div className="text-2xl font-bold text-gray-400">Crop Types</div>
              </div>
            </div>
          </div>

          {/* Hero Image/Video */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-strong p-8">
              {/* Mock Dashboard */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Farm Dashboard</h3>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                
                {/* Weather Card */}
                <div className="bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Today's Weather</p>
                      <p className="text-2xl font-bold">28°C</p>
                      <p className="text-sm opacity-90">Partly Cloudy</p>
                    </div>
                    <div className="text-4xl">☀️</div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-primary-50 rounded-lg p-4 text-center">
                    <div className="w-8 h-8 bg-primary-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-sm">📸</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">Disease Check</p>
                  </div>
                  <div className="bg-earth-50 rounded-lg p-4 text-center">
                    <div className="w-8 h-8 bg-earth-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-sm">🌱</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">Soil Analysis</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700">Recent Activity</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">Wheat crop analyzed</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-gray-600">Soil test pending</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Weather alert received</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center animate-bounce-gentle">
              <span className="text-2xl">🚜</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-success-100 rounded-full flex items-center justify-center animate-bounce-gentle" style={{ animationDelay: '1s' }}>
              <span className="text-xl">🌾</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-5"></div>
      </div>
    </section>
  );
}



