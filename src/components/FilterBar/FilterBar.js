import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useProjects } from '../../contexts/ProjectContext';

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    margin-bottom: 3rem;
  }
`;

const FilterWrapper = styled.div`
  display: flex;
  gap: 1rem;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    padding: 1rem;
    border-radius: 20px;
  }
`;

const FilterButton = styled(motion.button)`
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  border: none;
  color: ${props => props.active ? '#fff' : 'rgba(255, 255, 255, 0.6)'};
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s ease;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }
  
  @media (max-width: 768px) {
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
  }
`;

const FilterBar = () => {
  const { getCategories, currentFilter, setFilter } = useProjects();
  const categories = getCategories();

  const formatCategoryName = (category) => {
    if (category === 'all') return 'All';
    return category.replace(/&/g, '&').replace(/\b\w/g, l => l.toUpperCase());
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.95,
      transition: { duration: 0.1 }
    }
  };

  return (
    <FilterContainer>
      <FilterWrapper>
        {categories.map((category) => (
          <FilterButton
            key={category}
            active={currentFilter === category}
            onClick={() => setFilter(category)}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="interactive"
          >
            {formatCategoryName(category)}
          </FilterButton>
        ))}
      </FilterWrapper>
    </FilterContainer>
  );
};

export default FilterBar;
