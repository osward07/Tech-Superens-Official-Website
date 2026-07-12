import React, { createContext, useContext, useState, ReactNode } from 'react';
import { projects as initialProjects, services as initialServices } from '../data/mockData';

export interface Project {
  id: string;
  title: string;
  client?: string;
  date: string;
  category: string;
  tech: string[];
  summary: string;
  problem: string;
  solution: string;
  results: string;
  timeline: string;
  teamSize: string;
  image: string;
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface TechStack {
  frontend: string[];
  backend: string[];
  tools: string[];
}

interface ContentContextType {
  projects: Project[];
  services: Service[];
  techStack: TechStack;
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;
  updateTechStack: (techStack: TechStack) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [techStack, setTechStack] = useState<TechStack>({
    frontend: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'HTML5/CSS3'],
    backend: ['Node.js', 'Express', 'Django', 'PostgreSQL', 'MongoDB', 'Firebase'],
    tools: ['Git', 'Docker', 'Vercel', 'AWS', 'Figma', 'Postman'],
  });

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...project,
      id: Math.random().toString(36).substr(2, 9),
    };
    setProjects((prev) => [newProject, ...prev]);
  };

  const updateProject = (id: string, projectData: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...projectData } : p))
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const addService = (service: Omit<Service, 'id'>) => {
    const newService: Service = {
      ...service,
      id: Math.random().toString(36).substr(2, 9),
    };
    setServices((prev) => [...prev, newService]);
  };

  const updateService = (id: string, serviceData: Partial<Service>) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...serviceData } : s))
    );
  };

  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const updateTechStack = (newTechStack: TechStack) => {
    setTechStack(newTechStack);
  };

  return (
    <ContentContext.Provider
      value={{
        projects,
        services,
        techStack,
        addProject,
        updateProject,
        deleteProject,
        addService,
        updateService,
        deleteService,
        updateTechStack,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within ContentProvider');
  }
  return context;
};
