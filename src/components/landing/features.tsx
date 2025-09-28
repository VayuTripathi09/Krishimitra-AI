import { 
  Camera, 
  Brain, 
  Droplets, 
  TrendingUp, 
  Users, 
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  Zap
} from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'AI Disease Detection',
    description: 'Upload leaf images and get instant disease diagnosis with treatment recommendations.',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    icon: Brain,
    title: 'Smart Crop Recommendations',
    description: 'Get personalized crop suggestions based on soil, weather, and market conditions.',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Droplets,
    title: 'Precision Irrigation',
    description: 'Optimize water usage with AI-powered irrigation schedules and soil moisture monitoring.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: TrendingUp,
    title: 'Market Intelligence',
    description: 'Real-time market prices, demand forecasts, and selling opportunities.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Users,
    title: 'Expert Community',
    description: 'Connect with agricultural experts and fellow farmers for advice and support.',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Shield,
    title: 'Financial Tracking',
    description: 'Track expenses, income, and profitability with detailed financial analytics.',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First PWA',
    description: 'Works offline, installs like an app, and optimized for mobile devices.',
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    description: 'Available in Hindi, English, and regional languages with voice input.',
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Comprehensive farm analytics with yield predictions and performance insights.',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for Modern Farming
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From disease detection to market intelligence, Krishimitra provides comprehensive 
            tools to help you maximize your farm's potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100 hover:border-primary-200"
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-4">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500/5 to-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary-50 rounded-full px-6 py-3">
            <Zap className="w-5 h-5 text-primary-600" />
            <span className="text-primary-700 font-medium">
              All features work offline with automatic sync when connected
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}



