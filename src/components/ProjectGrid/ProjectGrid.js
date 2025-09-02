import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';

// Hooks and Context
import { useProjects } from '../../contexts/ProjectContext';
import { useAnalytics } from '../../contexts/AnalyticsContext';

// Components
import ProjectCard from '../ProjectCard/ProjectCard';
import FilterBar from '../FilterBar/FilterBar';

const ProjectsContainer = styled.section`
  width: 100%;
  min-height: 100vh;
  padding: 8rem 3rem 4rem;
  background: #000;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 6rem 2rem 4rem;
  }
`;

const ProjectsContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  margin-bottom: 6rem;
  text-align: center;
  
  @media (max-width: 768px) {
    margin-bottom: 4rem;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(3rem, 6vw, 6rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.02em;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SectionSubtitle = styled(motion.p)`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.6);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const GridContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 3rem;
  margin-top: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-top: 3rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

// LoadingState component reserved for future use
// const LoadingState = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   height: 200px;
//   color: rgba(255, 255, 255, 0.5);
//   font-family: 'Inter', sans-serif;
//   font-size: 1rem;
//   letter-spacing: 0.1em;
// `;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: rgba(255, 255, 255, 0.5);
  
  h3 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: rgba(255, 255, 255, 0.7);
  }
  
  p {
    font-family: 'Inter', sans-serif;
    font-size: 1rem;
    line-height: 1.6;
  }
`;

const ProjectGrid = () => {
  const { getFilteredProjects, currentFilter } = useProjects();
  const { trackPageView } = useAnalytics();
  const gridRef = useRef(null);
  
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const projects = getFilteredProjects();

  useEffect(() => {
    if (inView) {
      trackPageView('/projects');
    }
  }, [inView, trackPageView]);

  useEffect(() => {
    if (inView && gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.project-card');
      
      gsap.fromTo(cards, 
        {
          opacity: 0,
          y: 100,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out"
        }
      );
    }
  }, [inView, projects, currentFilter]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2
      }
    }
  };

  return (
    <ProjectsContainer id="projects" ref={ref}>
      <ProjectsContent>
        <SectionHeader>
          <SectionTitle
            variants={titleVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            Selected Work
          </SectionTitle>
          <SectionSubtitle
            variants={subtitleVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            A collection of projects that showcase innovation, creativity, 
            and technical excellence in digital experiences.
          </SectionSubtitle>
        </SectionHeader>

        <FilterBar />

        <GridContainer
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.length === 0 ? (
            <EmptyState>
              <h3>No projects found</h3>
              <p>Try adjusting your filter or check back later for new projects.</p>
            </EmptyState>
          ) : (
            projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                className="project-card"
              />
            ))
          )}
        </GridContainer>
      </ProjectsContent>
    </ProjectsContainer>
  );
};

export default ProjectGrid;
