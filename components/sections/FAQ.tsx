import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqContent, LandingPageTheme } from '../../types';

interface FaqProps {
  content: FaqContent;
  theme: LandingPageTheme;
}

const FAQ: React.FC<FaqProps> = ({ content, theme }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isDark = theme.mode === 'dark';

  return (
    <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className={`text-3xl md:text-4xl font-bold text-center mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {content.title}
        </h2>

        <div className="space-y-4">
          {(content.items || []).map((item, idx) => (
            <div 
              key={idx}
              className={`border rounded-xl overflow-hidden transition-colors ${isDark ? 'border-gray-700 hover:border-gray-600' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <button
                className={`w-full px-6 py-4 text-left flex items-center justify-between font-medium text-lg focus:outline-none
                  ${isDark ? 'text-gray-200 hover:bg-gray-800' : 'text-gray-800 hover:bg-gray-50'}`}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span>{item.question}</span>
                {openIndex === idx ? (
                  <Minus className="w-5 h-5 flex-shrink-0 ml-4 text-gray-500" />
                ) : (
                  <Plus className="w-5 h-5 flex-shrink-0 ml-4 text-gray-500" />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out
                  ${openIndex === idx ? 'max-h-48 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
              >
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;