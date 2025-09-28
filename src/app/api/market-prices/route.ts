import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const crop = searchParams.get('crop');
    const radius = searchParams.get('radius') || '50';

    // TODO: Integrate with actual market data API
    // This is a mock response for now
    const mockMarketData = [
      {
        id: '1',
        crop: 'Wheat',
        mandi: 'Delhi',
        price: 2200,
        unit: 'quintal',
        change: 100,
        changePercent: 4.76,
        date: new Date().toISOString(),
        location: 'Delhi, India',
        coordinates: { lat: 28.6139, lng: 77.2090 }
      },
      {
        id: '2',
        crop: 'Rice',
        mandi: 'Delhi',
        price: 2800,
        unit: 'quintal',
        change: -50,
        changePercent: -1.75,
        date: new Date().toISOString(),
        location: 'Delhi, India',
        coordinates: { lat: 28.6139, lng: 77.2090 }
      },
      {
        id: '3',
        crop: 'Tomato',
        mandi: 'Mumbai',
        price: 45,
        unit: 'kg',
        change: 5,
        changePercent: 12.5,
        date: new Date().toISOString(),
        location: 'Mumbai, India',
        coordinates: { lat: 19.0760, lng: 72.8777 }
      },
      {
        id: '4',
        crop: 'Onion',
        mandi: 'Mumbai',
        price: 35,
        unit: 'kg',
        change: -2,
        changePercent: -5.41,
        date: new Date().toISOString(),
        location: 'Mumbai, India',
        coordinates: { lat: 19.0760, lng: 72.8777 }
      },
      {
        id: '5',
        crop: 'Cotton',
        mandi: 'Ahmedabad',
        price: 6500,
        unit: 'quintal',
        change: 200,
        changePercent: 3.17,
        date: new Date().toISOString(),
        location: 'Ahmedabad, India',
        coordinates: { lat: 23.0225, lng: 72.5714 }
      },
      {
        id: '6',
        crop: 'Sugarcane',
        mandi: 'Pune',
        price: 320,
        unit: 'quintal',
        change: 0,
        changePercent: 0,
        date: new Date().toISOString(),
        location: 'Pune, India',
        coordinates: { lat: 18.5204, lng: 73.8567 }
      }
    ];

    // Filter by crop if specified
    const filteredData = crop 
      ? mockMarketData.filter(item => item.crop.toLowerCase() === crop.toLowerCase())
      : mockMarketData;

    return NextResponse.json({
      success: true,
      data: filteredData,
      meta: {
        total: filteredData.length,
        lastUpdated: new Date().toISOString()
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch market prices' },
      { status: 500 }
    );
  }
}



