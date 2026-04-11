import React from 'react';
import { HeroContent, LandingPageTheme } from '../../types';

interface HeroProps {
  content: HeroContent;
  theme: LandingPageTheme;
}

const Hero: React.FC<HeroProps> = ({ content, theme }) => {
  const isDark = theme.mode === 'dark';
  
  // Dynamic class generation based on theme palette
  const getButtonClass = () => {
    const base = "px-8 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg transform hover:-translate-y-1";
    const colors: Record<string, string> = {
      blue: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30",
      green: "bg-green-600 hover:bg-green-700 text-white shadow-green-500/30",
      purple: "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/30",
      orange: "bg-orange-600 hover:bg-orange-700 text-white shadow-orange-500/30",
      red: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/30",
      slate: "bg-slate-800 hover:bg-slate-900 text-white shadow-slate-500/30 dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100",
    };
    return `${base} ${colors[theme.colorPalette] || colors.blue}`;
  };

  return (
    <section className={`relative overflow-hidden py-20 lg:py-32 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              {content.headline}
            </h1>
            <p className={`text-lg md:text-xl mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {content.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className={getButtonClass()}>
                {content.ctaText || "Get Started"}
              </button>
              <button className={`px-8 py-3 rounded-lg font-semibold transition-colors border ${isDark ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'}`}>
                Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <div className={`absolute inset-0 bg-gradient-to-r opacity-20 rounded-2xl blur-3xl -z-10 
              ${theme.colorPalette === 'purple' ? 'from-purple-400 to-pink-400' : 'from-blue-400 to-cyan-400'}`}></div>
            <img 
              src={`https://picsum.photos/seed/${content.imageKeyword || 'technology'}/800/600`} 
              alt={content.imageKeyword}
              className="rounded-2xl shadow-2xl w-full object-cover hover:scale-[1.01] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;