import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isGenerating: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isGenerating }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onSubmit(prompt);
    }
  };

  return (
    <div className="p-6 border-b border-gray-800 bg-gray-900/50 backdrop-blur-xl">
      <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
        AI Page Builder
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            className="w-full h-32 bg-gray-800 border border-gray-700 rounded-xl p-4 text-sm text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none placeholder-gray-500 transition-all"
            placeholder="Describe your landing page...&#10;e.g., A dark-themed crypto SaaS startup landing page with modern gradients, featuring high security and fast transactions."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
          />
          <div className="mt-3">
            <button
              type="submit"
              disabled={!prompt.trim() || isGenerating}
              className={`w-full py-3 rounded-lg flex items-center justify-center space-x-2 font-medium transition-all
                ${!prompt.trim() || isGenerating 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20 active:scale-[0.98]'
                }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Magic...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>Generate Site</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
      <div className="mt-4 text-xs text-gray-500 flex items-center justify-center">
        <span>Powered by Gemini 2.5 Flash</span>
      </div>
    </div>
  );
};

export default PromptInput;