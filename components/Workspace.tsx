import React, { useState, useCallback, useEffect } from 'react';
import ChatPanel from './ChatPanel';
import PreviewFrame from './PreviewFrame';
import CodeEditor from './CodeEditor';
import { generateLandingPageStream } from '../services/geminiService';
import { LandingPageData, ChatMessage } from '../types';
import { Smartphone, Monitor, Download, Code, Eye, ChevronLeft, Save, Sun, Moon } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { useTheme } from '../context/ThemeContext';

const Workspace: React.FC = () => {
  const { currentProject, updateProjectCode, addMessageToProject, exitProject } = useProject();
  const { theme, toggleTheme } = useTheme();
  
  // Local state for visual updates (throttling)
  // We default to currentProject data, but update locally during streaming
  const [landingPageData, setLandingPageData] = useState<LandingPageData | null>(
    currentProject?.previewData || null
  );
  
  // Raw stream for the code editor (real-time)
  const [streamedCode, setStreamedCode] = useState<string>(currentProject?.code || '');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  // Sync local state if project changes externally or on load
  useEffect(() => {
    if (currentProject) {
      setLandingPageData(currentProject.previewData);
      setStreamedCode(currentProject.code);
    }
  }, [currentProject?.id]); // Only reset on ID change, not every keystroke

  const handleSendMessage = useCallback(async (messageContent: string) => {
    if (!currentProject) return;

    // 1. Add user message to context
    const newUserMsg: ChatMessage = { role: 'user', content: messageContent, timestamp: Date.now() };
    addMessageToProject(currentProject.id, newUserMsg);
    
    setIsGenerating(true);
    
    // Initialize streamed code with current data
    setStreamedCode(landingPageData?.html || '');

    // Switch to preview
    if (activeTab === 'code' && !landingPageData) {
      setActiveTab('preview');
    }

    try {
      // Use the streaming generator
      const stream = generateLandingPageStream(messageContent, landingPageData || undefined);
      
      let finalData: LandingPageData | null = null;
      let lastUpdateTime = Date.now();
      let fullCode = '';

      for await (const partialData of stream) {
        // Update the stream state for the CodeEditor immediately
        setStreamedCode(partialData.html);
        fullCode = partialData.html;
        finalData = partialData;

        // Throttle updates to the preview (iframe)
        if (Date.now() - lastUpdateTime > 1500) {
          setLandingPageData(partialData);
          lastUpdateTime = Date.now();
        }
      }
      
      // Final update to state
      if (finalData) {
        setLandingPageData(finalData);
        // 2. Update Project Context (Save to DB/LocalStorage)
        updateProjectCode(currentProject.id, finalData.html);
      }
      
      // 3. Add AI success message to context
      const aiMsg: ChatMessage = { 
        role: 'ai', 
        content: finalData 
          ? "I've updated the landing page based on your request." 
          : "I've created a new landing page for you.", 
        timestamp: Date.now() 
      };
      addMessageToProject(currentProject.id, aiMsg);

    } catch (error) {
      console.error("Failed to generate:", error);
      const errorMsg: ChatMessage = { 
        role: 'ai', 
        content: "Sorry, I encountered an error while processing your request.", 
        timestamp: Date.now() 
      };
      addMessageToProject(currentProject.id, errorMsg);
    } finally {
      setIsGenerating(false);
    }
  }, [currentProject, landingPageData, activeTab, addMessageToProject, updateProjectCode]);

  const handleManualCodeUpdate = (newData: LandingPageData) => {
    setLandingPageData(newData);
    setStreamedCode(newData.html);
    // Debounce save to context could be added here, but for now explicit save or relying on stream end is safer for perf
    if (currentProject) {
        // We might want to save manually edited code to context when they blur or after delay
        // For now, let's assume the user clicks a save button or we just update local state
    }
  };

  // Manual save function for the CodeEditor
  const saveCodeToContext = () => {
      if (currentProject && streamedCode) {
          updateProjectCode(currentProject.id, streamedCode);
      }
  };

  if (!currentProject) return null;

  return (
    <div className="flex h-screen bg-white dark:bg-black text-gray-900 dark:text-white font-sans overflow-hidden selection:bg-indigo-500/30 transition-colors duration-300">
      
      {/* Chat Sidebar */}
      <aside className="w-80 md:w-96 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 relative z-20 flex flex-col transition-colors">
        {/* Back Button */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center gap-2">
            <button 
                onClick={exitProject}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
                <ChevronLeft size={20} />
            </button>
            <h2 className="font-bold truncate">{currentProject.name}</h2>
        </div>

        <ChatPanel 
          messages={currentProject.messages} 
          onSendMessage={handleSendMessage} 
          isGenerating={isGenerating} 
        />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative bg-gray-50 dark:bg-gray-900 transition-colors">
        
        {/* Toolbar */}
        <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between px-6 transition-colors">
          <div className="flex items-center space-x-2">
            {activeTab === 'preview' && (
              <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg mr-4 transition-colors">
                <button 
                  onClick={() => setViewMode('desktop')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'desktop' ? 'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                  title="Desktop View"
                >
                  <Monitor size={18} />
                </button>
                <button 
                  onClick={() => setViewMode('mobile')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'mobile' ? 'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                  title="Mobile View"
                >
                  <Smartphone size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
             <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 transition-colors">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'preview' ? 'bg-indigo-600 text-white shadow' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                >
                  <Eye size={16} />
                  <span>Preview</span>
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'code' ? 'bg-indigo-600 text-white shadow' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                >
                  <Code size={16} />
                  <span>Code</span>
                </button>
             </div>

             {activeTab === 'code' && (
                 <button 
                    onClick={saveCodeToContext}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-white rounded-md text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
                 >
                     <Save size={16} />
                     <span className="hidden sm:inline">Save</span>
                 </button>
             )}
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {landingPageData && (
              <button 
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-black rounded-md text-sm font-medium hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors shadow-sm"
                onClick={() => {
                    const blob = new Blob([landingPageData.html], { type: 'text/html' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'index.html';
                    a.click();
                }}
              >
                <Download size={16} />
                <span className="hidden sm:inline">Export</span>
              </button>
            )}
          </div>
        </header>

        {/* Canvas / Editor Area */}
        <div className="flex-1 overflow-hidden relative flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors">
          
          {activeTab === 'preview' ? (
            <div 
              className={`transition-all duration-500 ease-in-out bg-white shadow-2xl overflow-hidden relative
                ${viewMode === 'mobile' ? 'w-[375px] h-[750px] rounded-[3rem] border-[8px] border-gray-900 dark:border-gray-800 my-8' : 'w-full h-full'}
              `}
            >
               {viewMode === 'mobile' && (
                 <div className="absolute top-0 left-0 right-0 h-7 bg-gray-900 dark:bg-black z-50 rounded-t-[2.2rem] flex items-center justify-center">
                   <div className="w-20 h-4 bg-black rounded-b-xl absolute top-0"></div>
                 </div>
               )}

               <PreviewFrame data={landingPageData} isGenerating={isGenerating} />
            </div>
          ) : (
            <div className="w-full h-full">
              {/* Pass streamed code to editor so we see the Matrix-style update */}
              <CodeEditor 
                data={isGenerating && streamedCode ? { html: streamedCode } : (landingPageData || { html: streamedCode })} 
                onUpdate={handleManualCodeUpdate} 
              />
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default Workspace;
