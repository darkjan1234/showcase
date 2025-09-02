import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';

// Components
import Cursor from './components/Cursor/Cursor';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import ProjectGrid from './components/ProjectGrid/ProjectGrid';
import Contact from './components/Contact/Contact';
import ProjectModal from './components/ProjectModal/ProjectModal';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';

// Hooks
import { useAnalytics } from './contexts/AnalyticsContext';

const AppContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #000;
  position: relative;
`;

const MainContent = styled.main`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-behavior: smooth;
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 2px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 1px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.4);
  }
`;

const Section = styled.section`
  width: 100%;
  min-height: 100vh;
  position: relative;
`;

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { trackPageView } = useAnalytics();

  useEffect(() => {
    // Simulate loading time and track initial page view
    const timer = setTimeout(() => {
      setIsLoading(false);
      trackPageView('/');
    }, 2000);

    return () => clearTimeout(timer);
  }, [trackPageView]);

  useEffect(() => {
    // Prevent right-click context menu for immersive experience
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    document.addEventListener('contextmenu', handleContextMenu);
    
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <AppContainer>
        <Cursor />
        <Navigation />
        
        <MainContent>
          <Routes>
            <Route path="/" element={
              <>
                <Section>
                  <Hero />
                </Section>
                <Section>
                  <About />
                </Section>
                <Section>
                  <ProjectGrid />
                </Section>
                <Section>
                  <Contact />
                </Section>
              </>
            } />
          </Routes>
        </MainContent>
        
        <ProjectModal />
      </AppContainer>
    </Router>
  );
}

export default App;
