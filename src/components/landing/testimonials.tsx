import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Wheat Farmer, Punjab',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'Krishimitra helped me identify a wheat rust problem early. The AI diagnosis was spot-on and the treatment recommendations saved my entire crop. My yield increased by 25% this season!',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Vegetable Farmer, Maharashtra',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    content: 'The soil analysis feature is incredible. It told me exactly what nutrients my soil was missing and recommended the right fertilizers. My tomato yield doubled!',
    rating: 5,
  },
  {
    name: 'Suresh Patel',
    role: 'Rice Farmer, Andhra Pradesh',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    content: 'The market intelligence feature helps me get the best prices for my rice. I can track prices across different mandis and sell at the right time.',
    rating: 5,
  },
  {
    name: 'Anita Singh',
    role: 'Organic Farmer, Himachal Pradesh',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    content: 'As an organic farmer, I love the organic treatment recommendations. The app suggests natural solutions that actually work and are safe for the environment.',
    rating: 5,
  },
  {
    name: 'Vikram Reddy',
    role: 'Cotton Farmer, Telangana',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    content: 'The weather alerts are so accurate. I get notified about rain, temperature changes, and pest risks. It helps me plan my farming activities better.',
    rating: 5,
  },
  {
    name: 'Meera Joshi',
    role: 'Sugarcane Farmer, Uttar Pradesh',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    content: 'The financial tracking feature is a game-changer. I can see exactly where my money is going and which crops are most profitable. My farm is now more profitable than ever.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Farmers Are Saying
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real farmers across India 
            have to say about their experience with Krishimitra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100 group"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-primary-200 group-hover:text-primary-300 transition-colors" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-sky-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">10,000+</div>
              <div className="text-primary-100">Active Farmers</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-100">Crop Types Supported</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">95%</div>
              <div className="text-primary-100">Disease Detection Accuracy</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">25%</div>
              <div className="text-primary-100">Average Yield Increase</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



