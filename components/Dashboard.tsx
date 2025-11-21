import React, { useState } from 'react';
import { Plus, Folder, Trash2, Clock, ArrowRight, Code2, Sun, Moon } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { useTheme } from '../context/ThemeContext';

const Dashboard: React.FC = () => {
  const { projects, createProject, selectProject, deleteProject } = useProject();
  const { theme, toggleTheme } = useTheme();
  const [isCreating, setIsCreating] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      createProject(newProjectName);
      setNewProjectName('');
      setIsCreating(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white p-8 overflow-y-auto transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
              Lumina Projects
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Manage your AI-generated landing pages</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              onClick={() => setIsCreating(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-indigo-900/20"
            >
              <Plus size={20} />
              New Project
            </button>
          </div>
        </div>

        {/* Create Modal/Inline Form */}
        {isCreating && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl w-full max-w-md shadow-2xl transition-colors">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Name your project</h3>
              <form onSubmit={handleCreate}>
                <input 
                  autoFocus
                  type="text"
                  placeholder="e.g., SaaS Startup, Coffee Shop..."
                  className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none mb-6 transition-colors"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                />
                <div className="flex justify-end gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-4 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={!newProjectName.trim()}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium disabled:opacity-50 transition-colors"
                  >
                    Create Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-300 dark:border-gray-800 rounded-2xl bg-gray-100/50 dark:bg-gray-900/30 transition-colors">
            <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Folder className="w-8 h-8 text-gray-400 dark:text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No projects yet</h3>
            <p className="text-gray-500 dark:text-gray-500 max-w-sm mx-auto mb-8">
              Start building your dream landing page by creating your first project.
            </p>
            <button 
              onClick={() => setIsCreating(true)}
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium flex items-center gap-2 mx-auto"
            >
              Create a project <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id}
                onClick={() => selectProject(project.id)}
                className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all cursor-pointer hover:shadow-xl dark:hover:shadow-indigo-900/10 flex flex-col h-64 shadow-sm"
              >
                {/* Preview Window / Icon */}
                <div className="flex-1 bg-gray-100 dark:bg-gray-950 relative overflow-hidden flex items-center justify-center group-hover:bg-gray-50 dark:group-hover:bg-gray-900 transition-colors">
                   {project.code ? (
                     <div className="w-full h-full opacity-70 hover:opacity-100 transition-opacity">
                       {/* Mini preview via iframe, blocked interactions */}
                       <iframe 
                        srcDoc={project.code} 
                        className="w-[200%] h-[200%] transform scale-50 origin-top-left pointer-events-none border-none" 
                        tabIndex={-1}
                        title="Preview"
                       />
                     </div>
                   ) : (
                     <Code2 className="w-12 h-12 text-gray-400 dark:text-gray-800 group-hover:text-indigo-500/50 transition-colors" />
                   )}
                   
                   {/* Hover Overlay */}
                   <div className="absolute inset-0 bg-white/60 dark:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[1px]">
                      <span className="bg-indigo-600 text-white px-4 py-2 rounded-full font-medium text-sm shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        Open Editor
                      </span>
                   </div>
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 relative transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 truncate pr-8">{project.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
                        <Clock size={12} />
                        <span>{formatDate(project.lastModified)}</span>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if(confirm('Are you sure you want to delete this project?')) {
                          deleteProject(project.id);
                        }
                      }}
                      className="text-gray-400 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-500 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors absolute right-3 top-4"
                      title="Delete Project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
