import React, { createContext, useContext, useState } from 'react';

const ProjectContext = createContext();

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};

// Portfolio projects for Albert Izon Luzuriaga and Jan Ritz Cabansag
const sampleProjects = [
  {
    id: 'worship-music-platform',
    title: 'Worship Music Platform',
    subtitle: 'Contemporary Acoustic Guitar Covers',
    description: 'A comprehensive platform showcasing contemporary acoustic guitar covers of worship songs. Features interactive music player, chord progressions, and community engagement for worship musicians.',
    category: 'Music & Entertainment',
    year: '2024',
    client: 'Albert Izon Luzuriaga',
    technologies: ['React', 'Web Audio API', 'Firebase', 'YouTube API'],
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=600&fit=crop'
    ],
    video: '/videos/worship-platform-demo.mp4',
    liveUrl: 'https://worship-music-platform.demo.com',
    caseStudyUrl: '/case-studies/worship-platform',
    featured: true,
    color: '#8b5cf6',
    tags: ['Featured', 'Music', 'Community']
  },
  {
    id: 'fullstack-portfolio',
    title: 'Full-Stack Portfolio Hub',
    subtitle: 'Modern Developer Portfolio & Blog',
    description: 'A comprehensive full-stack portfolio website featuring dynamic project showcases, integrated blog system, and real-time analytics. Built with modern web technologies and optimized for performance.',
    category: 'Web Development',
    year: '2024',
    client: 'Jan Ritz Cabansag',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop'
    ],
    video: '/videos/portfolio-hub-demo.mp4',
    liveUrl: 'https://janritz-portfolio.demo.com',
    caseStudyUrl: '/case-studies/portfolio-hub',
    featured: true,
    color: '#10b981',
    tags: ['Featured', 'Full-Stack', 'Portfolio']
  },
  {
    id: 'ux-design-system',
    title: 'Modern UX Design System',
    subtitle: 'Comprehensive Design Framework',
    description: 'A complete design system featuring reusable components, design tokens, and comprehensive documentation. Includes user flows, wireframes, prototypes, and accessibility guidelines.',
    category: 'UX/UI Design',
    year: '2024',
    client: 'Jan Ritz Cabansag',
    technologies: ['Figma', 'React', 'Storybook', 'Design Tokens'],
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop'
    ],
    video: '/videos/design-system-demo.mp4',
    liveUrl: 'https://ux-design-system.demo.com',
    caseStudyUrl: '/case-studies/design-system',
    featured: false,
    color: '#f59e0b',
    tags: ['UX/UI', 'Design System', 'Accessibility']
  },
  {
    id: 'guitar-learning-app',
    title: 'Guitar Learning App',
    subtitle: 'Interactive Music Education Platform',
    description: 'A comprehensive guitar learning application featuring chord progressions, fingerstyle tutorials, and interactive practice sessions. Designed for worship musicians and acoustic guitar enthusiasts.',
    category: 'Music & Education',
    year: '2024',
    client: 'Albert Izon Luzuriaga',
    technologies: ['React Native', 'Web Audio API', 'Firebase', 'TensorFlow'],
    images: [
      'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=800&h=600&fit=crop'
    ],
    video: '/videos/guitar-app-demo.mp4',
    liveUrl: 'https://guitar-learning-app.demo.com',
    caseStudyUrl: '/case-studies/guitar-app',
    featured: false,
    color: '#8b5cf6',
    tags: ['Music', 'Education', 'Mobile']
  },
  {
    id: 'digital-marketing-suite',
    title: 'Digital Marketing Suite',
    subtitle: 'SEO & SEM Optimization Platform',
    description: 'Comprehensive digital marketing platform featuring SEO analysis, SEM campaign management, and performance analytics. Built to help businesses optimize their online presence and drive growth.',
    category: 'Digital Marketing',
    year: '2024',
    client: 'Jan Ritz Cabansag',
    technologies: ['React', 'Node.js', 'Google Analytics API', 'Chart.js'],
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop'
    ],
    video: '/videos/marketing-suite-demo.mp4',
    liveUrl: 'https://digital-marketing-suite.demo.com',
    caseStudyUrl: '/case-studies/marketing-suite',
    featured: false,
    color: '#ec4899',
    tags: ['Marketing', 'SEO', 'Analytics']
  }
];

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(sampleProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');

  // Get all unique categories
  const getCategories = () => {
    const categories = projects.map(project => project.category);
    return ['all', ...new Set(categories)];
  };

  // Filter projects by category
  const getFilteredProjects = () => {
    if (currentFilter === 'all') {
      return projects;
    }
    return projects.filter(project => project.category === currentFilter);
  };

  // Get featured projects
  const getFeaturedProjects = () => {
    return projects.filter(project => project.featured);
  };

  // Get project by ID
  const getProjectById = (id) => {
    return projects.find(project => project.id === id);
  };

  // Open project modal
  const openProjectModal = (projectId) => {
    const project = getProjectById(projectId);
    if (project) {
      setSelectedProject(project);
      setIsModalOpen(true);
      document.body.classList.add('no-scroll');
    }
  };

  // Close project modal
  const closeProjectModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
    document.body.classList.remove('no-scroll');
  };

  // Set filter
  const setFilter = (filter) => {
    setCurrentFilter(filter);
  };

  // Add new project (for future use)
  const addProject = (project) => {
    const newProject = {
      ...project,
      id: project.id || `project-${Date.now()}`,
    };
    setProjects(prev => [...prev, newProject]);
  };

  // Update project
  const updateProject = (projectId, updates) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId 
          ? { ...project, ...updates }
          : project
      )
    );
  };

  const value = {
    projects,
    selectedProject,
    isModalOpen,
    currentFilter,
    getCategories,
    getFilteredProjects,
    getFeaturedProjects,
    getProjectById,
    openProjectModal,
    closeProjectModal,
    setFilter,
    addProject,
    updateProject
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};
