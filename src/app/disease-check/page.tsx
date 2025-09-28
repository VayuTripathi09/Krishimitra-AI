'use client';

import { useState, useRef } from 'react';
import { Camera, Upload, Loader2, AlertCircle, CheckCircle, X } from 'lucide-react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

interface DiseaseResult {
  disease: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  treatments: Array<{
    type: 'organic' | 'chemical';
    name: string;
    description: string;
    effectiveness: 'low' | 'medium' | 'high';
  }>;
  prevention: string[];
  images: string[];
}

const mockDiseaseResults: DiseaseResult[] = [
  {
    disease: 'Wheat Rust',
    confidence: 87,
    severity: 'high',
    treatments: [
      {
        type: 'organic',
        name: 'Neem Oil Spray',
        description: 'Apply neem oil solution every 7 days',
        effectiveness: 'medium'
      },
      {
        type: 'chemical',
        name: 'Propiconazole',
        description: 'Apply 0.1% solution as per label instructions',
        effectiveness: 'high'
      }
    ],
    prevention: [
      'Plant resistant varieties',
      'Ensure proper spacing between plants',
      'Avoid overhead watering',
      'Rotate crops regularly'
    ],
    images: ['/images/wheat-rust-1.jpg', '/images/wheat-rust-2.jpg']
  }
];

export default function DiseaseCheckPage() {
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<DiseaseResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedImages(prev => [...prev, ...files].slice(0, 5)); // Max 5 images
    setError(null);
  };

  const handleRemoveImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (selectedImages.length === 0) {
      setError('Please select at least one image');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock result
      setResults(mockDiseaseResults[0]);
    } catch (err) {
      setError('Failed to analyze images. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'high': return 'text-orange-600 bg-orange-50';
      case 'critical': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getEffectivenessColor = (effectiveness: string) => {
    switch (effectiveness) {
      case 'low': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'high': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Disease Check</h1>
          <p className="text-gray-600 mt-2">
            Upload images of your crops to get AI-powered disease diagnosis and treatment recommendations.
          </p>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload Crop Images</h2>
          
          {/* Upload Area */}
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Click to upload or drag and drop
            </h3>
            <p className="text-gray-500 mb-4">
              Upload up to 5 images of your crop leaves, stems, or fruits
            </p>
            <button className="btn btn-primary">
              <Upload className="w-4 h-4 mr-2" />
              Choose Images
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageSelect}
              className="hidden"
            />
          </div>

          {/* Selected Images */}
          {selectedImages.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                Selected Images ({selectedImages.length}/5)
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {selectedImages.map((file, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Selected ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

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
              disabled={selectedImages.length === 0 || isAnalyzing}
              className="btn btn-primary w-full py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing Images...
                </>
              ) : (
                'Analyze for Diseases'
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {results && (
          <div className="bg-white rounded-xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Analysis Results</h2>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Analysis Complete</span>
              </div>
            </div>

            {/* Disease Detection */}
            <div className="mb-8">
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border border-red-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{results.disease}</h3>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(results.severity)}`}>
                      {results.severity.toUpperCase()}
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      {results.confidence}% confidence
                    </span>
                  </div>
                </div>
                <p className="text-gray-700">
                  Based on the uploaded images, our AI has detected {results.disease} with {results.confidence}% confidence. 
                  The severity level is {results.severity}.
                </p>
              </div>
            </div>

            {/* Treatment Recommendations */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Treatment Recommendations</h3>
              <div className="space-y-4">
                {results.treatments.map((treatment, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{treatment.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEffectivenessColor(treatment.effectiveness)}`}>
                          {treatment.effectiveness} effectiveness
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          treatment.type === 'organic' 
                            ? 'text-green-600 bg-green-50' 
                            : 'text-blue-600 bg-blue-50'
                        }`}>
                          {treatment.type}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{treatment.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Prevention Tips */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Prevention Tips</h3>
              <ul className="space-y-2">
                {results.prevention.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="btn btn-primary">
                Save Report
              </button>
              <button className="btn btn-outline">
                Share with Expert
              </button>
              <button className="btn btn-outline">
                View Similar Cases
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}



