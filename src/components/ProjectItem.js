// src/components/ProjectItem.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaMobile, FaGlobe, FaServer } from 'react-icons/fa';

// --- Styled Components ---
const ProjectCard = styled(motion.div)`
  background: rgba(30, 30, 30, 0.8);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    
    .project-image {
      transform: scale(1.05);
    }
    
    .project-links {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ProjectImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  height: 250px;
`;

const ProjectImage = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
`;

const ProjectOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(transparent 50%, rgba(0, 0, 0, 0.8) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1.5rem;
`;

const ProjectLinks = styled(motion.div)`
  display: flex;
  gap: 1rem;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
  
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: #8A85FF;
    color: #fff;
    font-size: 1.2rem;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    }
  }
`;

const ProjectContent = styled.div`
  padding: 2rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const ProjectCategory = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #8A85FF;
  font-weight: 600;
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;

const ProjectTitle = styled(motion.h3)`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #FFFFFF;
`;

const ProjectDescription = styled(motion.p)`
  color: #e0e0e0;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  flex-grow: 1;
`;

const ProjectTags = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Tag = styled(motion.span)`
  background: rgba(138, 133, 255, 0.2);
  color: #8A85FF;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

// --- Framer Motion Variants ---
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 1.1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

// --- The Component ---
const ProjectItem = ({ project, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  
  const getCategoryIcon = (category) => {
    switch(category) {
      case 'mobile': return <FaMobile />;
      case 'web': return <FaGlobe />;
      case 'backend': return <FaServer />;
      default: return <FaGlobe />;
    }
  };

  return (
    <ProjectCard
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <ProjectImageContainer>
        <ProjectImage 
          src={project.imageUrl} 
          alt={project.title}
          className="project-image"
          variants={imageVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: index * 0.1 + 0.2 }}
        />
        <ProjectOverlay>
          <ProjectLinks className="project-links">
            {project.sourceUrl && (
              <motion.a 
                href={project.sourceUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="GitHub"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub />
              </motion.a>
            )}
            {project.liveUrl && (
              <motion.a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Live Demo"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaExternalLinkAlt />
              </motion.a>
            )}
          </ProjectLinks>
        </ProjectOverlay>
      </ProjectImageContainer>
      
      <ProjectContent>
        <ProjectCategory>
          {getCategoryIcon(project.category)}
          {project.category.toUpperCase()}
        </ProjectCategory>
        
        <ProjectTitle>{project.title}</ProjectTitle>
        <ProjectDescription>{project.description}</ProjectDescription>
        
        <ProjectTags>
          {project.tags.slice(0, 4).map(tag => (
            <Tag
              key={tag}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {tag}
            </Tag>
          ))}
          {project.tags.length > 4 && <Tag>+{project.tags.length - 4}</Tag>}
        </ProjectTags>
      </ProjectContent>
    </ProjectCard>
  );
};

export default ProjectItem;