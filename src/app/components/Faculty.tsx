import { Card } from '@/app/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';

export function Faculty() {
  const facultyMembers = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Head of Mathematics',
      image: 'https://images.unsplash.com/photo-1758685734511-4f49ce9a382b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcHJvZmVzc29yJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2OTcwNjcxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      qualification: 'Ph.D. in Mathematics, 15+ years experience',
      description: 'Specializes in advanced calculus and competitive exam preparation.',
    },
    {
      name: 'Prof. Priya Sharma',
      role: 'Physics Department',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
      qualification: 'M.Sc. Physics, IIT Delhi, 12+ years experience',
      description: 'Expert in mechanics, electromagnetism, and modern physics.',
    },
    {
      name: 'Mr. Amit Patel',
      role: 'Computer Science',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      qualification: 'B.Tech CSE, 10+ years industry experience',
      description: 'Focuses on programming, data structures, and algorithms.',
    },
    {
      name: 'Dr. Neha Gupta',
      role: 'Chemistry Department',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      qualification: 'Ph.D. in Chemistry, 14+ years experience',
      description: 'Expert in organic chemistry and chemical reactions.',
    },
  ];

  return (
    <section id="faculty" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Expert Faculty
          </h2>
          <p className="text-lg text-gray-600">
            Learn from the best! Our highly qualified and experienced teachers are committed to your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facultyMembers.map((faculty, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={faculty.image}
                  alt={faculty.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {faculty.name}
                </h3>
                <p className="text-blue-600 font-medium mb-2">
                  {faculty.role}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  {faculty.qualification}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {faculty.description}
                </p>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 transition-colors">
                    <Mail className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 transition-colors">
                    <Linkedin className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
