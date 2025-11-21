import React from 'react';
import { ProjectProvider, useProject } from './context/ProjectContext';
import { ThemeProvider } from './context/ThemeContext';
import Dashboard from './components/Dashboard';
import Workspace from './components/Workspace';

// Inner component to handle routing logic based on context
const AppRouter: React.FC = () => {
  const { currentProject } = useProject();

  if (currentProject) {
    return <Workspace />;
  }

  return <Dashboard />;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ProjectProvider>
        <AppRouter />
      </ProjectProvider>
    </ThemeProvider>
  );
};

export default App;
