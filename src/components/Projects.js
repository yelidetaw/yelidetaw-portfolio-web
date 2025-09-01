// src/components/Projects.js
import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProjectItem from './ProjectItem';
import { FaFilter, FaTimes } from 'react-icons/fa';

// Try importing the background image with a different approach
let bgImage;
try {
  bgImage = require('../assets/hero-bg.jpg');
} catch (e) {
  console.log('Background image not found, using gradient');
}

// Animation keyframes
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;


// --- Styled Components ---
const ProjectsSection = styled.section`
  position: relative;
  padding: 8rem 0;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  align-items: center;

  /* Background with multiple fallbacks */
  background: ${() => bgImage ? `url(${bgImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  
  /* Dark overlay for better text readability */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 1;
  }

  /* Animated gradient overlay */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      135deg, 
      rgba(72, 84, 255, 0.2) 0%, 
      rgba(0, 0, 40, 0.7) 50%,
      rgba(18, 18, 18, 0.9) 100%
    );
    z-index: 2;
  }
`;

const ProjectsContainer = styled.div`
  position: relative;
  z-index: 3;
  width: 100%;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 3rem;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #8A85FF 50%, #61AEF3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
  animation: ${gradientAnimation} 5s ease-in-out infinite;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  text-align: center;
  font-size: 1.2rem;
  color: #e0e0e0;
  max-width: 700px;
  margin: 0 auto 4rem;
  line-height: 1.6;
  font-weight: 300;
`;

const FilterContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 4rem;
  padding: 0 2rem;
`;

const FilterButton = styled(motion.button)`
  background: ${({ active, theme }) => active ? theme.accent : 'transparent'};
  color: ${({ active }) => active ? '#fff' : '#e0e0e0'};
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  border: 2px solid ${({ theme }) => theme.accent};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: ${({ theme }) => theme.accent};
    color: #fff;
    transform: translateY(-2px);
  }
`;

const ProjectsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 3rem;
  padding: 0 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 0 1rem;
  }
`;

const FloatingParticles = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  overflow: hidden;
  z-index: 2;
  
  div {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    
    &:nth-child(1) {
      width: 20px;
      height: 20px;
      top: 20%;
      left: 10%;
      animation: ${fadeInUp} 15s ease-in-out infinite;
    }
    
    &:nth-child(2) {
      width: 15px;
      height: 15px;
      top: 60%;
      left: 80%;
      animation: ${fadeInUp} 12s ease-in-out infinite reverse;
    }
    
    &:nth-child(3) {
      width: 25px;
      height: 25px;
      top: 40%;
      left: 75%;
      animation: ${fadeInUp} 18s ease-in-out infinite;
    }
  }
`;

// --- Project Data with Links ---
const projectData = [
  {
    title: 'Akilesiya Management System',
    description: 'A comprehensive management and learning system for Amde Haymanot Sunday School. Features include a social learning platform, real-time attendance tracking, grade and book management, and a dedicated parent portal for monitoring student progress.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    tags: ['Flutter', 'Firebase', 'Node.js', 'Provider', 'Admin Dashboard'],
    liveUrl: null,
    sourceUrl: 'https://github.com',
    category: 'mobile'
  },
  {
    title: 'Amidehayimanot Zimare App',
    description: 'A beautiful, modern, and beloved mobile app for the Ethiopian Orthodox Church, containing over 2000 hymns and poems in Amharic and Afaan Oromoo. Praised for its clean UI and excellent user experience.',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80',
    tags: ['Flutter', 'Supabase', 'PostgreSQL', 'UI/UX', 'Riverpod'],
    liveUrl: 'https://play.google.com/store',
    sourceUrl: 'https://github.com',
    category: 'mobile'
  },
  {
    title: 'Amde Haymanot Web Portal',
    description: 'A dynamic web application built to complement the services of the Amde Haymanot organization. It provides information and resources to its members, developed with a focus on modern front-end practices and scalability.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1715&q=80',
    tags: ['React', 'JavaScript', 'Styled-Components', 'Firebase'],
    liveUrl: null,
    sourceUrl: 'https://github.com',
    category: 'web'
  },
  {
    title: 'Orthodox School Telegram Bot',
    description: 'An educational Telegram bot that delivers PDF books and interactive Q&A sessions for the Ethiopian Orthodox Sunday School curriculum, covering grades 1-12 across different semesters.',
    imageUrl: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80',
    tags: ['Node.js', 'Telegram API', 'JavaScript', 'JSON'],
    liveUrl: null,
    sourceUrl: 'https://github.com',
    category: 'backend'
  }
];

// Extract all unique tags for filtering
// const allTags = [...new Set(projectData.flatMap(project => project.tags))];
// const allCategories = [...new Set(projectData.map(project => project.category))];

// --- The Component ---
const Projects = () => {
  const [filter, setFilter] = useState('all');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const filteredProjects = filter === 'all' 
    ? projectData 
    : projectData.filter(project => 
        project.tags.includes(filter) || project.category === filter
      );

  return (
    <ProjectsSection id="projects" ref={ref}>
      <FloatingParticles>
        <div></div>
        <div></div>
        <div></div>
      </FloatingParticles>
      
      <ProjectsContainer>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Featured Projects
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Here are some of my recent projects that showcase my skills in Flutter development and full-stack solutions.
        </SectionSubtitle>
        
        <FilterContainer
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <FilterButton
            active={filter === 'all'}
            onClick={() => setFilter('all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter === 'all' ? <FaTimes /> : <FaFilter />}
            All Projects
          </FilterButton>
          
          <FilterButton
            active={filter === 'mobile'}
            onClick={() => setFilter('mobile')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Mobile Apps
          </FilterButton>
          
          <FilterButton
            active={filter === 'web'}
            onClick={() => setFilter('web')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Web Projects
          </FilterButton>
          
          <FilterButton
            active={filter === 'backend'}
            onClick={() => setFilter('backend')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Backend
          </FilterButton>
        </FilterContainer>
        
        <ProjectsGrid
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {filteredProjects.map((project, index) => (
            <ProjectItem
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </ProjectsGrid>
      </ProjectsContainer>
    </ProjectsSection>
  );
};

export default Projects;