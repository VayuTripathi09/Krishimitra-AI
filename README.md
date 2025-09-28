# Krishimitra - AI-Powered Agriculture Platform

Krishimitra is a comprehensive, AI-powered agriculture platform designed to help farmers maximize their yields and profits through intelligent crop management, disease detection, and market intelligence.

## 🌾 Features

### Core Features
- **AI Disease Detection**: Upload crop images for instant disease diagnosis with treatment recommendations
- **Smart Crop Recommendations**: Get personalized crop suggestions based on soil, weather, and market conditions
- **Weather Intelligence**: Real-time weather forecasts and alerts for better farming decisions
- **Market Intelligence**: Live market prices and selling opportunities
- **Soil Analysis**: Comprehensive soil health monitoring and fertilizer recommendations
- **Financial Tracking**: Complete farm financial management and profitability analysis

### Technical Features
- **Progressive Web App (PWA)**: Works offline, installs like a native app
- **Multi-language Support**: Available in Hindi, English, and regional languages
- **Voice Input/Output**: Hands-free operation for field use
- **Mobile-First Design**: Optimized for mobile devices and field conditions
- **Real-time Notifications**: Push notifications for alerts and updates

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis (optional, for caching)
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/krishimitra.git
   cd krishimitra
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   Fill in your environment variables in `.env.local`

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Frontend
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** for form handling
- **Zod** for validation

### Backend
- **Next.js API Routes** for serverless functions
- **Prisma** as ORM
- **PostgreSQL** as primary database
- **Supabase** for authentication and real-time features
- **Redis** for caching (optional)

### AI/ML
- **TensorFlow.js** for client-side inference
- **OpenAI API** for conversational AI
- **Hugging Face** for pre-trained models
- **Custom models** for disease detection

### Infrastructure
- **Vercel** for frontend deployment
- **AWS S3** for image storage
- **Cloudflare** for CDN
- **GitHub Actions** for CI/CD

## 📁 Project Structure

```
krishimitra/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── dashboard/         # Dashboard pages
│   │   └── disease-check/     # Disease detection pages
│   ├── components/            # React components
│   │   ├── dashboard/         # Dashboard components
│   │   ├── landing/           # Landing page components
│   │   └── ui/                # Reusable UI components
│   ├── lib/                   # Utility libraries
│   └── types/                 # TypeScript type definitions
├── prisma/                    # Database schema and migrations
├── public/                    # Static assets
└── docs/                      # Documentation
```

## 🗄️ Database Schema

### Core Tables
- **users**: User accounts and profiles
- **farms**: Farm locations and details
- **plots**: Individual farm plots
- **soil_reports**: Soil analysis data
- **disease_cases**: Disease detection results
- **weather_logs**: Weather data
- **market_prices**: Market price data
- **finance_records**: Financial transactions

### Key Relationships
- Users can have multiple farms
- Farms can have multiple plots
- Plots can have multiple soil reports and disease cases
- All data is linked for comprehensive analytics

## 🤖 AI Features

### Disease Detection
1. Upload crop images
2. AI analyzes images using TensorFlow.js
3. Returns disease diagnosis with confidence score
4. Provides treatment recommendations (organic & chemical)
5. Suggests prevention strategies

### Crop Recommendations
1. Input soil data, weather, and market conditions
2. AI analyzes multiple factors
3. Returns ranked crop recommendations
4. Includes expected yield and profitability estimates

### Weather Intelligence
1. Real-time weather data integration
2. Predictive analytics for farming decisions
3. Automated alerts for weather changes
4. Irrigation recommendations

## 📱 PWA Features

### Offline Capabilities
- Service worker caches critical resources
- Offline form submission with sync
- Local storage for farm data
- Background sync when connection restored

### Mobile Optimization
- Touch-friendly interface
- Large buttons for field use
- Voice input support
- Camera integration for image capture

## 🌐 Multi-language Support

### Supported Languages
- English (default)
- Hindi
- Telugu
- Tamil
- Bengali
- Gujarati
- Marathi
- Kannada
- Malayalam
- Punjabi

### Implementation
- i18n with dynamic imports
- Voice input in local languages
- Culturally appropriate UI elements
- Local market data integration

## 🔒 Security

### Authentication
- Supabase Auth with JWT tokens
- Multi-factor authentication support
- Role-based access control
- Session management

### Data Protection
- HTTPS everywhere
- Encrypted data at rest
- Secure image uploads
- GDPR compliance

### Privacy
- Data minimization
- User consent management
- Secure data sharing
- Audit logging

## 🚀 Deployment

### Environment Setup
1. **Production Database**: Set up PostgreSQL on AWS RDS or similar
2. **Supabase**: Create production project
3. **AWS S3**: Set up bucket for image storage
4. **Environment Variables**: Configure all required keys

### Vercel Deployment
1. Connect GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main

### Database Migration
```bash
npx prisma migrate deploy
```

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Type checking
npm run type-check
```

### Test Coverage
- Component testing with React Testing Library
- API endpoint testing
- E2E testing with Playwright
- Load testing with k6

## 📊 Monitoring

### Error Tracking
- Sentry for error monitoring
- Performance monitoring
- User analytics

### Logging
- Structured logging
- Request/response logging
- Error tracking
- Performance metrics

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

### Code Standards
- TypeScript for type safety
- ESLint for code quality
- Prettier for formatting
- Conventional commits

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Farmers across India for their feedback and support
- Open source community for amazing tools and libraries
- Agricultural experts for domain knowledge
- AI/ML community for pre-trained models

## 📞 Support

- **Email**: support@krishimitra.com
- **Phone**: +91-9876543210
- **Documentation**: [docs.krishimitra.com](https://docs.krishimitra.com)
- **Community**: [community.krishimitra.com](https://community.krishimitra.com)

## 🗺️ Roadmap

### Phase 1 (Current)
- [x] Basic disease detection
- [x] Weather integration
- [x] Market prices
- [x] PWA setup

### Phase 2 (Q2 2024)
- [ ] Advanced AI models
- [ ] Satellite integration
- [ ] IoT device support
- [ ] Mobile app

### Phase 3 (Q3 2024)
- [ ] B2B marketplace
- [ ] Expert consultation
- [ ] Financial services
- [ ] Export support

---

**Built with ❤️ for Indian farmers**



