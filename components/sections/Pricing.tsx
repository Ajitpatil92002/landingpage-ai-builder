import React from 'react';
import { Check } from 'lucide-react';
import { PricingContent, LandingPageTheme } from '../../types';

interface PricingProps {
  content: PricingContent;
  theme: LandingPageTheme;
}

const Pricing: React.FC<PricingProps> = ({ content, theme }) => {
  const isDark = theme.mode === 'dark';

  const getAccentColor = () => {
    const colors: Record<string, string> = {
      blue: "text-blue-600",
      green: "text-green-600",
      purple: "text-purple-600",
      orange: "text-orange-600",
      red: "text-red-600",
      slate: "text-slate-900 dark:text-white",
    };
    return colors[theme.colorPalette] || "text-blue-600";
  };

  const getButtonClass = (popular: boolean) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-600 hover:bg-blue-700",
      green: "bg-green-600 hover:bg-green-700",
      purple: "bg-purple-600 hover:bg-purple-700",
      orange: "bg-orange-600 hover:bg-orange-700",
      red: "bg-red-600 hover:bg-red-700",
      slate: "bg-slate-800 hover:bg-slate-900 dark:bg-white dark:text-slate-900",
    };
    
    if (popular) {
      return `w-full py-3 rounded-lg font-semibold text-white transition-colors shadow-lg ${colors[theme.colorPalette] || colors.blue}`;
    }
    return `w-full py-3 rounded-lg font-semibold transition-colors border-2 
      ${isDark ? 'border-gray-600 hover:border-gray-500 text-white' : 'border-gray-200 hover:border-gray-300 text-gray-900'}`;
  };

  return (
    <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {content.title}
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {content.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {(content.plans || []).map((plan, idx) => (
            <div 
              key={idx}
              className={`relative rounded-2xl p-8 transition-all duration-300 flex flex-col
                ${plan.isPopular ? 'transform md:-translate-y-4 shadow-xl ring-2 ' + getAccentColor().replace('text', 'ring') : 'shadow-lg border'}
                ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}
              `}
            >
              {plan.isPopular && (
                <span className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                  bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold uppercase px-4 py-1 rounded-full shadow-sm`}>
                  Most Popular
                </span>
              )}

              <div className="mb-8">
                <h3 className={`text-xl font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {plan.planName}
                </h3>
                <div className="flex items-baseline">
                  <span className={`text-4xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`ml-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {(plan.features || []).map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 flex-shrink-0 ${getAccentColor()}`} />
                    <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={getButtonClass(plan.isPopular)}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;