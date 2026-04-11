import React from 'react';
import { CtaContent, LandingPageTheme } from '../../types';

interface CtaProps {
  content: CtaContent;
  theme: LandingPageTheme;
}

const CTA: React.FC<CtaProps> = ({ content, theme }) => {
  const getBgClass = () => {
    const colors: Record<string, string> = {
      blue: "bg-blue-600",
      green: "bg-green-600",
      purple: "bg-purple-600",
      orange: "bg-orange-600",
      red: "bg-red-600",
      slate: "bg-slate-800",
    };
    return colors[theme.colorPalette] || "bg-blue-600";
  };

  return (
    <section className={`py-20 text-white ${getBgClass()}`}>
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {content.headline}
          </h2>
          <p className="text-lg text-white/80 mb-10">
            {content.subheadline}
          </p>
          <button className="bg-white text-gray-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
            {content.buttonText}
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;