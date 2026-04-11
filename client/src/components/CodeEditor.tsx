import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { LandingPageData } from '../types';

interface CodeEditorProps {
  data: LandingPageData | null;
  onUpdate: (newData: LandingPageData) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ data, onUpdate }) => {
  const [code, setCode] = useState('');

  // Sync local state when prop data changes
  useEffect(() => {
    if (data) {
      setCode(data.html);
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value;
    setCode(newVal);
    onUpdate({ html: newVal });
  };

  if (!data) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-[#1e1e1e] border-l border-gray-200 dark:border-gray-800 transition-colors">
        <p>No code generated yet.</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm border-l border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-[#252526] border-b border-gray-200 dark:border-[#333] transition-colors">
        <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">index.html</span>
        <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1"><Save size={12}/> Live Sync</div>
      </div>
      <textarea
        value={code}
        onChange={handleChange}
        className="flex-1 w-full p-4 bg-[#1e1e1e] resize-none focus:outline-none text-xs md:text-sm leading-relaxed font-mono text-blue-100 selection:bg-blue-500/30"
        spellCheck={false}
      />
    </div>
  );
};

export default CodeEditor;
