import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeOut = keyframes`
  to {
    opacity: 0;
    visibility: hidden;
  }
`;

const LoadingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  
  &.fade-out {
    animation: ${fadeOut} 0.8s ease-out forwards;
  }
`;

const LoadingText = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.2rem;
  font-weight: 300;
  letter-spacing: 0.3em;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  text-transform: uppercase;
`;

const ProgressBar = styled.div`
  width: 300px;
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    width: 250px;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, transparent, #fff, transparent);
  width: 100px;
  position: absolute;
  left: -100px;
  animation: progress 2s ease-in-out;
  
  @keyframes progress {
    0% {
      left: -100px;
    }
    100% {
      left: 300px;
    }
  }
`;

const LoadingCounter = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 1rem;
  letter-spacing: 0.1em;
`;

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsComplete(true), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <LoadingContainer className={isComplete ? 'fade-out' : ''}>
      <LoadingText>Loading Experience</LoadingText>
      <ProgressBar>
        <ProgressFill />
      </ProgressBar>
      <LoadingCounter>{Math.round(progress)}%</LoadingCounter>
    </LoadingContainer>
  );
};

export default LoadingScreen;
