import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

const CursorDot = styled.div`
  position: fixed;
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: transform 0.1s ease;
  transform: translate(-50%, -50%);
  
  &.hover {
    transform: translate(-50%, -50%) scale(1.5);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const CursorFollower = styled.div`
  position: fixed;
  width: 32px;
  height: 32px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transition: all 0.3s cubic-bezier(0.77, 0, 0.175, 1);
  transform: translate(-50%, -50%);
  
  &.hover {
    transform: translate(-50%, -50%) scale(1.5);
    border-color: rgba(255, 255, 255, 0.6);
  }
  
  &.click {
    transform: translate(-50%, -50%) scale(0.8);
    border-color: rgba(255, 255, 255, 0.8);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [followerPosition, setFollowerPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const updateFollower = () => {
      setFollowerPosition(prev => ({
        x: prev.x + (position.x - prev.x) * 0.1,
        y: prev.y + (position.y - prev.y) * 0.1
      }));
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Add hover detection for interactive elements
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], .interactive, .project-card, .nav-item'
      );
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    
    // Update follower position
    const followerInterval = setInterval(updateFollower, 16); // ~60fps
    
    // Add hover listeners after a short delay to ensure elements are rendered
    setTimeout(addHoverListeners, 100);
    
    // Re-add listeners when DOM changes
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      clearInterval(followerInterval);
      observer.disconnect();
    };
  }, [position]);

  return (
    <>
      <CursorDot
        className={isHovering ? 'hover' : ''}
        style={{
          left: position.x,
          top: position.y
        }}
      />
      <CursorFollower
        className={`${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''}`}
        style={{
          left: followerPosition.x,
          top: followerPosition.y
        }}
      />
    </>
  );
};

export default Cursor;
