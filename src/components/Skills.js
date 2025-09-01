// src/components/Skills.js
import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaReact, FaJsSquare, FaBootstrap, FaCss3Alt, FaHtml5, FaNodeJs } from 'react-icons/fa';
import { SiSupabase, SiFirebase, SiPostgresql, SiCplusplus, SiFlutter } from "react-icons/si";

// Try importing the background image with error handling
let bgImage;
try {
  bgImage = require('../assets/hero-bg.jpg');
} catch (e) {
  console.log('Background image not found, using gradient fallback');
  bgImage = null;
}

const skills = [
  { name: 'Flutter', icon: <SiFlutter />, color: '#61AEF3' },
  { name: 'Supabase', icon: <SiSupabase />, color: '#3ECF8E' },
  { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#8CC84B' },
  { name: 'JavaScript', icon: <FaJsSquare />, color: '#F7DF1E' },
  { name: 'React', icon: <FaReact />, color: '#61DAFB' },
  { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
  { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791' },
  { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
  { name: 'Bootstrap', icon: <FaBootstrap />, color: '#7952B3' },
  { name: 'Problem Solving', icon: <FaCode />, color: '#8A85FF' }
];

// Animation keyframes
const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const pulseAnimation = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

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

// Styled Components
const SkillsSection = styled.section`
  position: relative;
  overflow: hidden;
  padding: 8rem 0;
  min-height: 100vh;
  display: flex;
  align-items: center;

  /* Background with fallback */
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

const SkillsContainer = styled.div`
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 3rem;
  text-align: center;
  margin-bottom: 4rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #8A85FF 50%, #61AEF3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${fadeInUp} 1s ease-out;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const SkillsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  text-align: center;
`;

const SkillItem = styled(motion.div)`
  background: rgba(30, 30, 30, 0.8);
  padding: 2.5rem 1.5rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  font-weight: 600;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  color: #FFFFFF;
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;
  border: 1px solid rgba(138, 133, 255, 0.1);
  animation: ${fadeInUp} 0.8s ease-out;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, ${props => `${props.color}20`} 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${props => props.color};
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: transform 0.4s ease;
  }
  
  &:hover {
    transform: translateY(-10px) scale(1.03);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    
    &::before { opacity: 1; }
    &::after { transform: scaleX(1); transform-origin: bottom left; }
    svg { 
      animation: ${floatAnimation} 2s ease-in-out infinite; 
      transform: scale(1.2); 
    }
  }
  
  svg {
    font-size: 3.5rem;
    color: ${props => props.color};
    transition: all 0.4s ease;
  }
`;

const SkillName = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
`;

const CTAButton = styled(motion.a)`
  display: block;
  margin: 4rem auto 0;
  background: linear-gradient(135deg, #8A85FF 0%, #6A63F6 100%);
  color: #fff;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  text-align: center;
  max-width: 250px;
  position: relative;
  overflow: hidden;
  animation: ${pulseAnimation} 2s infinite;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: 0.5s;
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(138, 133, 255, 0.4);
    animation: none;
    
    &::before { left: 100%; }
  }
`;

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
  }
};

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <SkillsSection id="skills" ref={ref}>
      <SkillsContainer>
        <SectionTitle
          variants={titleVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          My Skills
        </SectionTitle>
        
        <SkillsGrid
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skills.map((skill, index) => (
            <SkillItem
              key={skill.name}
              color={skill.color}
              custom={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ delay: index * 0.1 }}
            >
              {skill.icon}
              <SkillName>{skill.name}</SkillName>
            </SkillItem>
          ))}
        </SkillsGrid>
        
        <CTAButton
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Let's Work Together
        </CTAButton>
      </SkillsContainer>
    </SkillsSection>
  );
};

export default Skills;