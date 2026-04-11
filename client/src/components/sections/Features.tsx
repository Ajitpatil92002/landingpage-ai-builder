import React from 'react';
import * as Icons from 'lucide-react';
import { FeaturesContent, LandingPageTheme } from '../../types';

interface FeaturesProps {
  content: FeaturesContent;
  theme: LandingPageTheme;
}

const Features: React.FC<FeaturesProps> = ({ content, theme }) => {
  const isDark = theme.mode === 'dark';

  const getIconColor = () => {
     const colors: Record<string, string> = {
      blue: "text-blue-600",
      green: "text-green-600",
      purple: "text-purple-600",
      orange: "text-orange-600",
      red: "text-red-600",
      slate: "text-slate-800 dark:text-white",
    };
    return colors[theme.colorPalette] || "text-blue-600";
  };

  const getIconBg = () => {
     const colors: Record<string, string> = {
      blue: "bg-blue-100 dark:bg-blue-900/30",
      green: "bg-green-100 dark:bg-green-900/30",
      purple: "bg-purple-100 dark:bg-purple-900/30",
      orange: "bg-orange-100 dark:bg-orange-900/30",
      red: "bg-red-100 dark:bg-red-900/30",
      slate: "bg-slate-100 dark:bg-slate-800",
    };
    return colors[theme.colorPalette] || "bg-blue-100";
  };

  return (
    <section className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {content.title}
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {content.subtitle}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(content.features || []).map((feature, idx) => {
            // Dynamic Icon Rendering
            // @ts-ignore - Lucide icons are dynamic
            const IconComponent = Icons[feature.iconName] || Icons.Zap;

            return (
              <div 
                key={idx} 
                className={`p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border 
                  ${isDark ? 'bg-gray-900 border-gray-700 hover:border-gray-600' : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm'}`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${getIconBg()} ${getIconColor()}`}>
                  <IconComponent size={24} />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {feature.title}
                </h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;