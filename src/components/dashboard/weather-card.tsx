'use client';

import { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, Wind, Droplets, Thermometer, Eye } from 'lucide-react';

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  visibility: number;
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    condition: string;
    precipitation: number;
  }>;
}

const mockWeatherData: WeatherData = {
  temperature: 28,
  condition: 'Partly Cloudy',
  humidity: 65,
  windSpeed: 12,
  precipitation: 0,
  visibility: 10,
  forecast: [
    { day: 'Today', high: 32, low: 24, condition: 'Partly Cloudy', precipitation: 20 },
    { day: 'Tomorrow', high: 30, low: 22, condition: 'Sunny', precipitation: 0 },
    { day: 'Wed', high: 28, low: 20, condition: 'Rainy', precipitation: 80 },
    { day: 'Thu', high: 26, low: 18, condition: 'Cloudy', precipitation: 40 },
    { day: 'Fri', high: 29, low: 21, condition: 'Sunny', precipitation: 10 },
  ]
};

const getWeatherIcon = (condition: string) => {
  const conditionLower = condition.toLowerCase();
  if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
    return <Sun className="w-8 h-8 text-yellow-500" />;
  } else if (conditionLower.includes('cloudy') || conditionLower.includes('partly')) {
    return <Cloud className="w-8 h-8 text-gray-500" />;
  } else if (conditionLower.includes('rainy') || conditionLower.includes('rain')) {
    return <CloudRain className="w-8 h-8 text-blue-500" />;
  }
  return <Sun className="w-8 h-8 text-yellow-500" />;
};

export function WeatherCard() {
  const [weather, setWeather] = useState<WeatherData>(mockWeatherData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setWeather(mockWeatherData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Weather Forecast</h2>
        <div className="text-sm text-gray-500">Delhi, India</div>
      </div>

      {/* Current Weather */}
      <div className="bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg p-6 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-4">
              {getWeatherIcon(weather.condition)}
              <div>
                <div className="text-4xl font-bold">{weather.temperature}°C</div>
                <div className="text-sky-100">{weather.condition}</div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">32°C</div>
            <div className="text-sky-100 text-sm">Feels like</div>
          </div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="flex items-center space-x-2">
            <Droplets className="w-4 h-4 text-sky-200" />
            <div>
              <div className="text-sm text-sky-100">Humidity</div>
              <div className="font-semibold">{weather.humidity}%</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-sky-200" />
            <div>
              <div className="text-sm text-sky-100">Wind</div>
              <div className="font-semibold">{weather.windSpeed} km/h</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <CloudRain className="w-4 h-4 text-sky-200" />
            <div>
              <div className="text-sm text-sky-100">Precipitation</div>
              <div className="font-semibold">{weather.precipitation}%</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-sky-200" />
            <div>
              <div className="text-sm text-sky-100">Visibility</div>
              <div className="font-semibold">{weather.visibility} km</div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-4">5-Day Forecast</h3>
        <div className="space-y-3">
          {weather.forecast.map((day, index) => (
            <div key={index} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="w-12 text-sm font-medium text-gray-900">
                  {day.day}
                </div>
                <div className="flex items-center space-x-2">
                  {getWeatherIcon(day.condition)}
                  <span className="text-sm text-gray-600">{day.condition}</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <CloudRain className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-gray-600">{day.precipitation}%</span>
                </div>
                <div className="text-sm text-gray-900">
                  <span className="font-semibold">{day.high}°</span>
                  <span className="text-gray-500 ml-1">{day.low}°</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Alert */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 text-yellow-600 mt-0.5">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-yellow-800">Weather Alert</h4>
            <p className="text-sm text-yellow-700 mt-1">
              Heavy rainfall expected in 2 days. Consider harvesting early crops and protecting sensitive plants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



