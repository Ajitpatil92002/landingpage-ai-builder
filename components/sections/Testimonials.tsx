import React from 'react';
import { Quote } from 'lucide-react';
import { TestimonialsContent, LandingPageTheme } from '../../types';

interface TestimonialsProps {
  content: TestimonialsContent;
  theme: LandingPageTheme;
}

const Testimonials: React.FC<TestimonialsProps> = ({ content, theme }) => {
  const isDark = theme.mode === 'dark';

  return (
    <section className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6">
        <h2 className={`text-3xl md:text-4xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {content.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(content.testimonials || []).map((item, idx) => (
            <div 
              key={idx}
              className={`p-8 rounded-2xl relative ${isDark ? 'bg-gray-900' : 'bg-white shadow-lg shadow-gray-200/50'}`}
            >
              <Quote className={`w-10 h-10 absolute top-6 right-6 opacity-10 ${isDark ? 'text-white' : 'text-gray-900'}`} />
              
              <p className={`text-lg mb-6 italic relative z-10 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                "{item.quote}"
              </p>
              
              <div className="flex items-center">
                <img 
                  src={`https://picsum.photos/seed/${item.avatarSeed || idx}/100/100`}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {item.name}
                  </h4>
                  <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;