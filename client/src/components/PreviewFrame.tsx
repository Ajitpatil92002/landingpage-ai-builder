import React from 'react';
import { Loader2 } from 'lucide-react';
import { LandingPageData } from '../types';

interface PreviewFrameProps {
  data: LandingPageData | null;
  isGenerating: boolean;
}

const PreviewFrame: React.FC<PreviewFrameProps> = ({ data, isGenerating }) => {
  // Only show full-screen loading state if we have absolutely no data yet (first generation)
  if (isGenerating && !data) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 animate-pulse transition-colors">
        <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Writing code...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-center px-6 transition-colors">
        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 rotate-12">
          <span className="text-4xl">👨‍💻</span>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Ready to Code</h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-md">
          Enter a prompt to generate a fully functional HTML/CSS/JS landing page.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-white relative">
      {/* Non-intrusive loading indicator for updates */}
      {isGenerating && (
        <div className="absolute bottom-6 right-6 z-50 bg-gray-900/90 dark:bg-gray-900/90 backdrop-blur-md text-white px-4 py-2.5 rounded-full shadow-xl flex items-center gap-3 text-xs font-medium animate-in fade-in slide-in-from-bottom-2 duration-300 border border-white/10">
          <div className="relative">
             <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-75"></div>
             <Loader2 className="w-3.5 h-3.5 text-indigo-400 animate-spin relative z-10" />
          </div>
          <span className="tracking-wide">Building...</span>
        </div>
      )}

      <iframe
        title="Preview"
        srcDoc={data.html}
        className="w-full h-full border-none bg-white"
        sandbox="allow-scripts allow-same-origin allow-modals allow-forms allow-popups"
      />
    </div>
  );
};

export default PreviewFrame;
