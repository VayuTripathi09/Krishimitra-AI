import { Upload, Brain, TrendingUp, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Upload & Analyze',
    description: 'Take a photo of your crop or upload soil data. Our AI analyzes it instantly.',
    icon: Upload,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    number: '02',
    title: 'Get AI Insights',
    description: 'Receive detailed analysis, disease diagnosis, and personalized recommendations.',
    icon: Brain,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    number: '03',
    title: 'Take Action',
    description: 'Follow step-by-step guidance to implement solutions and track progress.',
    icon: CheckCircle,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    number: '04',
    title: 'Monitor & Optimize',
    description: 'Track results, get market updates, and continuously improve your farming.',
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            How Krishimitra Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started in minutes and see results immediately. Our simple 4-step process 
            makes advanced farming technology accessible to everyone.
          </p>
        </div>

        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200 transform -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 text-center group">
                  {/* Step Number */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 ${step.bgColor} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className={`w-8 h-8 ${step.color}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-6">
                    <div className="w-6 h-6 text-primary-300">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-soft max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Farming?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of farmers who are already using AI to improve their yields and profits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-primary px-8 py-3 text-lg font-semibold rounded-lg">
                Start Free Trial
              </button>
              <button className="btn btn-outline px-8 py-3 text-lg font-semibold rounded-lg">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



