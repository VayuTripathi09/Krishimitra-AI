import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create sample users
  const farmer1 = await prisma.user.upsert({
    where: { email: 'farmer1@example.com' },
    update: {},
    create: {
      email: 'farmer1@example.com',
      name: 'Rajesh Kumar',
      phone: '+91-9876543210',
      role: 'FARMER',
      language: 'hi',
      verified: true,
    },
  });

  const farmer2 = await prisma.user.upsert({
    where: { email: 'farmer2@example.com' },
    update: {},
    create: {
      email: 'farmer2@example.com',
      name: 'Priya Sharma',
      phone: '+91-9876543211',
      role: 'FARMER',
      language: 'en',
      verified: true,
    },
  });

  const expert = await prisma.user.upsert({
    where: { email: 'expert@example.com' },
    update: {},
    create: {
      email: 'expert@example.com',
      name: 'Dr. Suresh Patel',
      phone: '+91-9876543212',
      role: 'EXPERT',
      language: 'en',
      verified: true,
    },
  });

  // Create sample farms
  const farm1 = await prisma.farm.create({
    data: {
      name: 'Kumar Farm',
      location: {
        lat: 28.6139,
        lng: 77.2090,
        address: 'Delhi, India'
      },
      size: 5.5,
      soilProfile: 'loamy',
      userId: farmer1.id,
    },
  });

  const farm2 = await prisma.farm.create({
    data: {
      name: 'Sharma Farm',
      location: {
        lat: 19.0760,
        lng: 72.8777,
        address: 'Mumbai, India'
      },
      size: 3.2,
      soilProfile: 'clay',
      userId: farmer2.id,
    },
  });

  // Create sample plots
  const plot1 = await prisma.plot.create({
    data: {
      name: 'Wheat Field A',
      area: 2.5,
      cropHistory: [
        { crop: 'wheat', season: '2023-24', yield: 45 },
        { crop: 'rice', season: '2022-23', yield: 38 }
      ],
      farmId: farm1.id,
    },
  });

  const plot2 = await prisma.plot.create({
    data: {
      name: 'Rice Field B',
      area: 3.0,
      cropHistory: [
        { crop: 'rice', season: '2023-24', yield: 42 },
        { crop: 'wheat', season: '2022-23', yield: 40 }
      ],
      farmId: farm1.id,
    },
  });

  const plot3 = await prisma.plot.create({
    data: {
      name: 'Vegetable Garden',
      area: 1.2,
      cropHistory: [
        { crop: 'tomato', season: '2023-24', yield: 15 },
        { crop: 'onion', season: '2023-24', yield: 20 }
      ],
      farmId: farm2.id,
    },
  });

  // Create sample soil reports
  await prisma.soilReport.create({
    data: {
      pH: 6.5,
      nitrogen: 25.5,
      phosphorus: 12.3,
      potassium: 150.2,
      moisture: 18.5,
      notes: 'Good soil health, slightly acidic',
      source: 'LAB',
      plotId: plot1.id,
      farmId: farm1.id,
    },
  });

  await prisma.soilReport.create({
    data: {
      pH: 7.2,
      nitrogen: 18.7,
      phosphorus: 8.9,
      potassium: 120.8,
      moisture: 22.1,
      notes: 'Needs nitrogen boost',
      source: 'IOT',
      plotId: plot2.id,
      farmId: farm1.id,
    },
  });

  // Create sample disease cases
  await prisma.diseaseCase.create({
    data: {
      imageUrl: 'https://example.com/wheat-rust.jpg',
      predictedLabel: 'Wheat Rust',
      confidence: 0.87,
      severity: 'MEDIUM',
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
          description: 'Apply 0.1% solution as per label',
          effectiveness: 'high'
        }
      ],
      plotId: plot1.id,
      userId: farmer1.id,
    },
  });

  // Create sample weather logs
  await prisma.weatherLog.create({
    data: {
      location: { lat: 28.6139, lng: 77.2090 },
      date: new Date(),
      temperature: 28.5,
      humidity: 65.2,
      precipitation: 0.0,
      forecastMeta: {
        windSpeed: 12.5,
        pressure: 1013.2,
        uvIndex: 6
      },
    },
  });

  // Create sample market prices
  await prisma.marketPrice.createMany({
    data: [
      {
        crop: 'Wheat',
        mandi: 'Delhi',
        date: new Date(),
        price: 2200,
        unit: 'quintal'
      },
      {
        crop: 'Rice',
        mandi: 'Delhi',
        date: new Date(),
        price: 2800,
        unit: 'quintal'
      },
      {
        crop: 'Tomato',
        mandi: 'Mumbai',
        date: new Date(),
        price: 45,
        unit: 'kg'
      },
      {
        crop: 'Onion',
        mandi: 'Mumbai',
        date: new Date(),
        price: 35,
        unit: 'kg'
      }
    ],
  });

  // Create sample finance records
  await prisma.financeRecord.createMany({
    data: [
      {
        date: new Date('2024-01-15'),
        type: 'EXPENSE',
        amount: 5000,
        category: 'Seeds',
        description: 'Wheat seeds purchase',
        farmId: farm1.id,
        userId: farmer1.id,
      },
      {
        date: new Date('2024-01-20'),
        type: 'EXPENSE',
        amount: 3000,
        category: 'Fertilizer',
        description: 'NPK fertilizer',
        farmId: farm1.id,
        userId: farmer1.id,
      },
      {
        date: new Date('2024-02-15'),
        type: 'INCOME',
        amount: 15000,
        category: 'Crop Sale',
        description: 'Wheat harvest sale',
        farmId: farm1.id,
        userId: farmer1.id,
      },
      {
        date: new Date('2024-01-10'),
        type: 'EXPENSE',
        amount: 2000,
        category: 'Seeds',
        description: 'Vegetable seeds',
        farmId: farm2.id,
        userId: farmer2.id,
      },
      {
        date: new Date('2024-02-20'),
        type: 'INCOME',
        amount: 8000,
        category: 'Crop Sale',
        description: 'Vegetable harvest sale',
        farmId: farm2.id,
        userId: farmer2.id,
      }
    ],
  });

  // Create sample community posts
  await prisma.communityPost.createMany({
    data: [
      {
        content: 'Looking for advice on organic pest control for my tomato plants. Any suggestions?',
        media: ['https://example.com/tomato-plant.jpg'],
        userId: farmer1.id,
      },
      {
        content: 'Great harvest this season! The new irrigation system really helped.',
        media: [],
        userId: farmer2.id,
      },
      {
        content: 'For organic pest control, try neem oil mixed with water. Apply early morning for best results.',
        media: [],
        userId: expert.id,
      }
    ],
  });

  // Create sample notifications
  await prisma.notification.createMany({
    data: [
      {
        title: 'Weather Alert',
        message: 'Heavy rainfall expected in your area tomorrow. Take necessary precautions.',
        type: 'WEATHER_ALERT',
        userId: farmer1.id,
      },
      {
        title: 'Disease Detected',
        message: 'Wheat rust detected in your field. Check treatment recommendations.',
        type: 'DISEASE_ALERT',
        userId: farmer1.id,
      },
      {
        title: 'Market Update',
        message: 'Wheat prices have increased by 5% in your local mandi.',
        type: 'MARKET_UPDATE',
        userId: farmer1.id,
      }
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


