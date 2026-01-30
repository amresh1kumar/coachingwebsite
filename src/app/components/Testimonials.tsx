import { Card } from '@/app/components/ui/card';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Arjun Mehta',
      role: 'IIT Delhi, B.Tech CSE',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      rating: 5,
      text: 'My Coaching transformed my preparation journey. The faculty\'s dedication and structured approach helped me crack JEE Advanced with an excellent rank.',
    },
    {
      name: 'Sneha Reddy',
      role: 'AIIMS Delhi, MBBS',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      rating: 5,
      text: 'The best coaching institute I\'ve ever joined. Personal attention, regular tests, and amazing teachers made my NEET preparation so much easier.',
    },
    {
      name: 'Rohan Kapoor',
      role: '95% in 12th CBSE Board',
      image: 'https://images.unsplash.com/photo-1628887590815-2860da1c2900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3VjY2VzcyUyMGdyYWR1YXRpb24lMjBoYXBweXxlbnwxfHx8fDE3Njk3MDY3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5,
      text: 'Outstanding teaching methodology and exam-focused approach. The mock tests and doubt-clearing sessions were invaluable for my board exam success.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-gray-600">
            Hear from our successful students who achieved their dreams with My Coaching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-blue-600">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <div className="relative">
                <Quote className="w-8 h-8 text-blue-100 absolute -top-2 -left-2" />
                <p className="text-gray-600 italic pl-6">
                  {testimonial.text}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievement Highlights */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Our Achievements
            </h3>
            <p className="text-gray-600">Results that speak for themselves</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-1">150+</div>
              <div className="text-sm text-gray-600">IIT Selections</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-1">200+</div>
              <div className="text-sm text-gray-600">NEET Qualifiers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-1">95%</div>
              <div className="text-sm text-gray-600">Board Pass Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Scholarships Won</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
