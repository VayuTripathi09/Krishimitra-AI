'use client';

import { useState } from 'react';
import { Droplets, Upload, Loader2, CheckCircle, AlertCircle, MapPin, Calendar } from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

interface SoilAnalysisResult {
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

const mockSoilResults: SoilAnalysisResult = {
  pH: 6.5,
  nitrogen: 25.5,
  phosphorus: 12.3,
  potassium: 150.2,
  moisture: 18.5,
  organicMatter: 2.8,
  recommendations: {
    fertilizers: [
      {
        name: 'NPK 19:19:19',
        amount: '50 kg per acre',
        timing: 'Before planting',
        method: 'Broadcast and mix with soil'
      },
      {
        name: 'Urea',
        amount: '25 kg per acre',
        timing: '30 days after planting',
        method: 'Side dressing'
      }
    ],
    crops: [
      {
        name: 'Wheat',
        suitability: 'excellent',
        expectedYield: '45-50 quintals per acre',
        profitability: 'high'
      },
      {
        name: 'Rice',
        suitability: 'good',
        expectedYield: '35-40 quintals per acre',
        profitability: 'medium'
      },
      {
        name: 'Tomato',
        suitability: 'fair',
        expectedYield: '15-20 tons per acre',
        profitability: 'high'
      }
    ],
    improvements: [
      'Add organic compost to improve soil structure',
      'Consider crop rotation to maintain soil health',
      'Monitor pH levels regularly',
      'Implement cover cropping during off-season'
    ]
  },
  healthScore: 78,
  lastUpdated: '2024-01-15'
};

export default function SoilAnalysisPage() {
  const [soilData, setSoilData] = useState({
    pH: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    moisture: '',
    organicMatter: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<SoilAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSoilData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAnalyze = async () => {
    // Basic validation
    const requiredFields = ['pH', 'nitrogen', 'phosphorus', 'potassium'];
    const missingFields = requiredFields.filter(field => !soilData[field as keyof typeof soilData]);
    
    if (missingFields.length > 0) {
      setError(`Please fill in: ${missingFields.join(', ')}`);
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setResults(mockSoilResults);
    } catch (err) {
      setError('Failed to analyze soil data. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSuitabilityColor = (suitability: string) => {
    switch (suitability) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-blue-600 bg-blue-50';
      case 'fair': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getProfitabilityColor = (profitability: string) => {
    switch (profitability) {
      case 'high': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Soil Analysis</h1>
          <p className="text-gray-600 mt-2">
            Enter your soil test results to get personalized fertilizer recommendations and crop suggestions.
          </p>
        </div>

        {/* Soil Data Input */}
        <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Soil Test Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* pH Level */}
            <div>
              <label htmlFor="pH" className="label">
                pH Level
              </label>
              <input
                id="pH"
                name="pH"
                type="number"
                step="0.1"
                min="0"
                max="14"
                className="input"
                placeholder="6.5"
                value={soilData.pH}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">Optimal range: 6.0-7.5</p>
            </div>

            {/* Nitrogen */}
            <div>
              <label htmlFor="nitrogen" className="label">
                Nitrogen (N) - ppm
              </label>
              <input
                id="nitrogen"
                name="nitrogen"
                type="number"
                step="0.1"
                min="0"
                className="input"
                placeholder="25.5"
                value={soilData.nitrogen}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">Optimal range: 20-40 ppm</p>
            </div>

            {/* Phosphorus */}
            <div>
              <label htmlFor="phosphorus" className="label">
                Phosphorus (P) - ppm
              </label>
              <input
                id="phosphorus"
                name="phosphorus"
                type="number"
                step="0.1"
                min="0"
                className="input"
                placeholder="12.3"
                value={soilData.phosphorus}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">Optimal range: 10-20 ppm</p>
            </div>

            {/* Potassium */}
            <div>
              <label htmlFor="potassium" className="label">
                Potassium (K) - ppm
              </label>
              <input
                id="potassium"
                name="potassium"
                type="number"
                step="0.1"
                min="0"
                className="input"
                placeholder="150.2"
                value={soilData.potassium}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">Optimal range: 120-200 ppm</p>
            </div>

            {/* Moisture */}
            <div>
              <label htmlFor="moisture" className="label">
                Moisture Content - %
              </label>
              <input
                id="moisture"
                name="moisture"
                type="number"
                step="0.1"
                min="0"
                max="100"
                className="input"
                placeholder="18.5"
                value={soilData.moisture}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">Optimal range: 15-25%</p>
            </div>

            {/* Organic Matter */}
            <div>
              <label htmlFor="organicMatter" className="label">
                Organic Matter - %
              </label>
              <input
                id="organicMatter"
                name="organicMatter"
                type="number"
                step="0.1"
                min="0"
                max="100"
                className="input"
                placeholder="2.8"
                value={soilData.organicMatter}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">Optimal range: 2-5%</p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
              <span className="text-red-700">{error}</span>
            </div>
          )}

          {/* Analyze Button */}
          <div className="mt-6">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="btn btn-primary w-full py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing Soil Data...
                </>
              ) : (
                <>
                  <Droplets className="w-5 h-5 mr-2" />
                  Analyze Soil
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {results && (
          <div className="space-y-8">
            {/* Soil Health Score */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Soil Health Score</h2>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">Analysis Complete</span>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {results.healthScore}/100
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                  <div 
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 rounded-full transition-all duration-1000"
                    style={{ width: `${results.healthScore}%` }}
                  ></div>
                </div>
                <p className="text-gray-600">
                  {results.healthScore >= 80 ? 'Excellent soil health!' : 
                   results.healthScore >= 60 ? 'Good soil health with room for improvement' :
                   'Soil needs attention and improvement'}
                </p>
              </div>
            </div>

            {/* Fertilizer Recommendations */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fertilizer Recommendations</h3>
              <div className="space-y-4">
                {results.recommendations.fertilizers.map((fertilizer, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{fertilizer.name}</h4>
                      <span className="text-sm text-gray-500">{fertilizer.amount}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Timing:</span> {fertilizer.timing}
                      </div>
                      <div>
                        <span className="font-medium">Method:</span> {fertilizer.method}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Crop Recommendations */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Crops</h3>
              <div className="space-y-4">
                {results.recommendations.crops.map((crop, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{crop.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSuitabilityColor(crop.suitability)}`}>
                          {crop.suitability}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProfitabilityColor(crop.profitability)}`}>
                          {crop.profitability} profit
                        </span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <div className="mb-1">
                        <span className="font-medium">Expected Yield:</span> {crop.expectedYield}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Improvement Suggestions */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Improvement Suggestions</h3>
              <ul className="space-y-2">
                {results.recommendations.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="btn btn-primary">
                Save Analysis
              </button>
              <button className="btn btn-outline">
                Download Report
              </button>
              <button className="btn btn-outline">
                Share with Expert
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


