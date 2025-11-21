import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, ChatMessage } from '../types';

interface ProjectContextType {
  projects: Project[];
  currentProject: Project | null;
  createProject: (name: string) => void;
  selectProject: (id: string) => void;
  deleteProject: (id: string) => void;
  updateProjectCode: (id: string, code: string) => void;
  addMessageToProject: (id: string, message: ChatMessage) => void;
  exitProject: () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedProjects = localStorage.getItem('lumina_projects');
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects));
      } catch (e) {
        console.error("Failed to parse projects from local storage", e);
      }
    }
  }, []);

  // Save to local storage whenever projects change
  useEffect(() => {
    localStorage.setItem('lumina_projects', JSON.stringify(projects));
  }, [projects]);

  const createProject = (name: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: name || 'Untitled Project',
      createdAt: Date.now(),
      lastModified: Date.now(),
      messages: [],
      code: '', // Start empty
      previewData: null
    };
    setProjects(prev => [newProject, ...prev]);
    setCurrentProjectId(newProject.id);
  };

  const selectProject = (id: string) => {
    setCurrentProjectId(id);
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    if (currentProjectId === id) {
      setCurrentProjectId(null);
    }
  };

  const updateProjectCode = (id: string, code: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          code,
          previewData: { html: code },
          lastModified: Date.now()
        };
      }
      return p;
    }));
  };

  const addMessageToProject = (id: string, message: ChatMessage) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          messages: [...p.messages, message],
          lastModified: Date.now()
        };
      }
      return p;
    }));
  };

  const exitProject = () => {
    setCurrentProjectId(null);
  };

  const currentProject = projects.find(p => p.id === currentProjectId) || null;

  return (
    <ProjectContext.Provider value={{
      projects,
      currentProject,
      createProject,
      selectProject,
      deleteProject,
      updateProjectCode,
      addMessageToProject,
      exitProject
    }}>
      {children}
    </ProjectContext.Provider>
  );
};