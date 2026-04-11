import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, ChatMessage } from '../types';
import * as api from '../services/api';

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

  // Load projects from server on mount
  useEffect(() => {
    api.fetchProjects().then(setProjects).catch(console.error);
  }, []);

  const createProject = (name: string) => {
    const id = crypto.randomUUID();
    api.createProject(id, name).then(project => {
      setProjects(prev => [project, ...prev]);
      setCurrentProjectId(id);
    }).catch(console.error);
  };

  const selectProject = (id: string) => {
    setCurrentProjectId(id);
  };

  const deleteProject = (id: string) => {
    api.deleteProject(id).then(() => {
      setProjects(prev => prev.filter(p => p.id !== id));
      if (currentProjectId === id) {
        setCurrentProjectId(null);
      }
    }).catch(console.error);
  };

  const updateProjectCode = (id: string, code: string) => {
    api.updateProjectCode(id, code).catch(console.error);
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
    api.addMessage(id, message.role, message.content).catch(console.error);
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
