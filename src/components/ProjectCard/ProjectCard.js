import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useProjects } from '../../contexts/ProjectContext';
import { useAnalytics } from '../../contexts/AnalyticsContext';

const CardContainer = styled(motion.div)`
  position: relative;
  height: 500px;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  @media (max-width: 768px) {
    height: 400px;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 60%;
  overflow: hidden;
`;

const ProjectImage = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.77, 0, 0.175, 1);
`;

const ImageOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(0,0,0,0.3) 50%,
    rgba(0,0,0,0.8) 100%
  );
  z-index: 2;
`;

const ContentContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2rem;
  z-index: 3;
  background: linear-gradient(
    to top,
    rgba(0,0,0,0.9) 0%,
    rgba(0,0,0,0.7) 50%,
    transparent 100%
  );
`;

const ProjectCategory = styled(motion.span)`
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
`;

const ProjectTitle = styled(motion.h3)`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.5rem;
  line-height: 1.2;
`;

const ProjectSubtitle = styled(motion.p)`
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1rem;
  line-height: 1.4;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Tag = styled(motion.span)`
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const ViewButton = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: #fff;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
  
  &::after {
    content: '→';
    transition: transform 0.3s ease;
  }
`;

const HoverOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(2px);
  opacity: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease;
`;

const ProjectCard = ({ project, index, className }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const { openProjectModal } = useProjects();
  const { trackProjectInteraction, trackTimeSpent } = useAnalytics();
  const cardRef = useRef(null);

  useEffect(() => {
    if (isHovered && !startTime) {
      setStartTime(Date.now());
    } else if (!isHovered && startTime) {
      const timeSpent = Date.now() - startTime;
      if (timeSpent > 1000) { // Only track if hovered for more than 1 second
        trackTimeSpent(project.id, timeSpent);
      }
      setStartTime(null);
    }
  }, [isHovered, startTime, project.id, trackTimeSpent]);

  const handleClick = () => {
    trackProjectInteraction(project.id, 'click', {
      title: project.title,
      category: project.category
    });
    openProjectModal(project.id);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    trackProjectInteraction(project.id, 'view', {
      title: project.title,
      category: project.category
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.1
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <CardContainer
      ref={cardRef}
      className={`${className} interactive`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <ImageContainer>
        <ProjectImage
          src={project.images[0] || '/images/placeholder.jpg'}
          alt={project.title}
          variants={imageVariants}
          loading="lazy"
        />
        <ImageOverlay />
      </ImageContainer>

      <ContentContainer>
        <ProjectCategory
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + index * 0.1 }}
        >
          {project.category}
        </ProjectCategory>
        
        <ProjectTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + index * 0.1 }}
        >
          {project.title}
        </ProjectTitle>
        
        <ProjectSubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + index * 0.1 }}
        >
          {project.subtitle}
        </ProjectSubtitle>

        <TagsContainer>
          {project.tags?.slice(0, 3).map((tag, tagIndex) => (
            <Tag
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 + tagIndex * 0.05 }}
            >
              {tag}
            </Tag>
          ))}
        </TagsContainer>

        <ViewButton
          style={{
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          View Project
        </ViewButton>
      </ContentContainer>

      <HoverOverlay
        style={{ opacity: isHovered ? 1 : 0 }}
      />
    </CardContainer>
  );
};

export default ProjectCard;
