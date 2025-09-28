import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');

    if (!lat || !lng) {
      return NextResponse.json(
        { error: 'Latitude and longitude are required' },
        { status: 400 }
      );
    }

    // TODO: Integrate with actual weather API (OpenWeatherMap)
    // This is a mock response for now
    const mockWeatherData = {
      current: {
        temperature: 28,
        condition: 'Partly Cloudy',
        humidity: 65,
        windSpeed: 12,
        precipitation: 0,
        visibility: 10,
        uvIndex: 6,
        pressure: 1013.2
      },
      forecast: [
        {
          date: new Date().toISOString(),
          high: 32,
          low: 24,
          condition: 'Partly Cloudy',
          precipitation: 20,
          windSpeed: 12
        },
        {
          date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          high: 30,
          low: 22,
          condition: 'Sunny',
          precipitation: 0,
          windSpeed: 8
        },
        {
          date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          high: 28,
          low: 20,
          condition: 'Rainy',
          precipitation: 80,
          windSpeed: 15
        },
        {
          date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
          high: 26,
          low: 18,
          condition: 'Cloudy',
          precipitation: 40,
          windSpeed: 10
        },
        {
          date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
          high: 29,
          low: 21,
          condition: 'Sunny',
          precipitation: 10,
          windSpeed: 6
        }
      ],
      alerts: [
        {
          type: 'weather',
          severity: 'high',
          title: 'Heavy Rainfall Alert',
          description: 'Heavy rainfall expected in 2 days. Consider harvesting early crops and protecting sensitive plants.',
          startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    };

    return NextResponse.json({
      success: true,
      data: mockWeatherData
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 }
    );
  }
}



