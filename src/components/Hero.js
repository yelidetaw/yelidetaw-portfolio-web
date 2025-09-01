// src/components/Hero.js
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload, FaArrowDown } from 'react-icons/fa';
import { SiUpwork, SiFlutter } from 'react-icons/si';

// Try importing the background image with a different approach
let bgImage;
try {
  bgImage = require('../assets/hero-bg.jpg');
} catch (e) {
  console.log('Background image not found, using placeholder');
  // You can set a default background color or use a placeholder image
}

// Animation keyframes
const floatAnimation = keyframes`
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulseAnimation = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(138, 133, 255, 0.7); }
  70% { box-shadow: 0 0 0 15px rgba(138, 133, 255, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(138, 133, 255, 0); }
`;

// const glowAnimation = keyframes`
//   0% { box-shadow: 0 0 20px rgba(138, 133, 255, 0.5); }
//   50% { box-shadow: 0 0 40px rgba(138, 133, 255, 0.8); }
//   100% { box-shadow: 0 0 20px rgba(138, 133, 255, 0.5); }
// `;

const shimmerAnimation = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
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

const typingAnimation = keyframes`
  from { width: 0 }
  to { width: 100% }
`;

const blinkCaret = keyframes`
  from, to { border-color: transparent }
  50% { border-color: #8A85FF }
`;

const backgroundPan = keyframes`
  from {
    background-position: 0% 0%;
  }
  to {
    background-position: 100% 100%;
  }
`;

// --- Styled Components ---
const HeroSection = styled.section`
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-top: 80px;

  /* Background with multiple fallbacks */
  background: ${() => bgImage ? `url(${bgImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  animation: ${backgroundPan} 20s linear infinite alternate;

  /* Dark overlay for better text readability */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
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

const HeroContent = styled(motion.div)`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 2rem;
  color: #FFFFFF;
  text-align: center;
  position: relative;
  z-index: 3;
`;

const FlutterBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  background: rgba(97, 175, 239, 0.15);
  color: #61AEF3;
  padding: 0.8rem 1.8rem;
  border-radius: 50px;
  margin-bottom: 2rem;
  font-weight: 600;
  font-size: 1.1rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(97, 175, 239, 0.3);
  animation: ${floatAnimation} 4s ease-in-out infinite;
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    animation: ${shimmerAnimation} 3s infinite;
  }
`;

const Title = styled(motion.h1)`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  font-weight: 800;
  background: linear-gradient(135deg, #FFFFFF 0%, #8A85FF 50%, #61AEF3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
  animation: ${gradientAnimation} 5s ease-in-out infinite;
  
  /* Typewriter effect */
  overflow: hidden;
  border-right: 3px solid #8A85FF;
  white-space: nowrap;
  margin: 0 auto;
  animation: 
    ${typingAnimation} 3.5s steps(40, end),
    ${blinkCaret} .75s step-end infinite;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
    white-space: normal;
    border-right: none;
    animation: ${gradientAnimation} 5s ease-in-out infinite;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.4rem;
  color: #e0e0e0;
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  font-weight: 300;
  animation: ${fadeInUp} 1.5s ease-out forwards;
  opacity: 0;
  animation-delay: 1.5s;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const CTAButtons = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 4rem;
  animation: ${fadeInUp} 1s ease-out forwards;
  opacity: 0;
  animation-delay: 2s;
`;

const PrimaryButton = styled(motion.a)`
  background: linear-gradient(135deg, #8A85FF, #6A63F6);
  color: #fff;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  box-shadow: 0 10px 30px rgba(138, 133, 255, 0.4);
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
    box-shadow: 0 15px 40px rgba(138, 133, 255, 0.6);
    animation: none;
    
    &::before {
      left: 100%;
    }
  }
`;

const SecondaryButton = styled(motion.a)`
  background: transparent;
  color: #FFFFFF;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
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
    transition: 0.5s;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-3px);
    
    &::before {
      left: 100%;
    }
  }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 3rem;
  animation: ${fadeInUp} 1s ease-out forwards;
  opacity: 0;
  animation-delay: 2.5s;
`;

const SocialIcon = styled(motion.a)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
  font-size: 1.8rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  animation: ${floatAnimation} 5s ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
  position: relative;
  overflow: hidden;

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
    background: ${({ theme }) => theme.accent};
    color: #fff;
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 10px 25px rgba(138, 133, 255, 0.4);
    animation: none;
    
    &::before {
      left: 100%;
    }
  }
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #FFFFFF;
  font-size: 0.9rem;
  opacity: 0.7;
  z-index: 3;
  animation: ${fadeInUp} 1s ease-out forwards;
  opacity: 0;
  animation-delay: 3s;
  
  svg {
    margin-top: 0.5rem;
    animation: ${floatAnimation} 2s ease-in-out infinite;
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
      animation: ${floatAnimation} 15s ease-in-out infinite;
    }
    
    &:nth-child(2) {
      width: 15px;
      height: 15px;
      top: 60%;
      left: 80%;
      animation: ${floatAnimation} 12s ease-in-out infinite reverse;
    }
    
    &:nth-child(3) {
      width: 25px;
      height: 25px;
      top: 40%;
      left: 75%;
      animation: ${floatAnimation} 18s ease-in-out infinite;
    }
    
    &:nth-child(4) {
      width: 10px;
      height: 10px;
      top: 70%;
      left: 15%;
      animation: ${floatAnimation} 10s ease-in-out infinite reverse;
    }
    
    &:nth-child(5) {
      width: 30px;
      height: 30px;
      top: 30%;
      left: 60%;
      animation: ${floatAnimation} 20s ease-in-out infinite;
    }
    
    &:nth-child(6) {
      width: 12px;
      height: 12px;
      top: 80%;
      left: 40%;
      animation: ${floatAnimation} 14s ease-in-out infinite reverse;
    }
  }
`;

const AnimatedBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
    animation: ${floatAnimation} 20s linear infinite;
  }
`;

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    } 
  }
};

// --- The Component ---
const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <HeroSection id="hero">
      <AnimatedBackground />
      <FloatingParticles>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </FloatingParticles>
      
      <HeroContent
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        <FlutterBadge
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <SiFlutter /> Flutter Developer
        </FlutterBadge>
        
        <Title variants={itemVariants}>
          Crafting Digital Excellence
        </Title>
        
        <Subtitle variants={itemVariants}>
          I'm Dawit Temesgen, a passionate Flutter developer specializing in creating beautiful, 
          performant cross-platform applications that deliver exceptional user experiences.
        </Subtitle>
        
        <CTAButtons variants={containerVariants}>
          <PrimaryButton 
            href="#projects" 
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </PrimaryButton>
          
          <SecondaryButton 
            href="#contact" 
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDownload /> Hire Me
          </SecondaryButton>
        </CTAButtons>
        
        <SocialLinks variants={containerVariants}>
          <motion.div variants={itemVariants}>
            <SocialIcon 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              delay="0s"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub />
            </SocialIcon>
          </motion.div>
          <motion.div variants={itemVariants}>
            <SocialIcon 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              delay="0.2s"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin />
            </SocialIcon>
          </motion.div>
          <motion.div variants={itemVariants}>
            <SocialIcon 
              href="https://upwork.com" 
              target="_blank" 
              rel="noopener noreferrer"
              delay="0.4s"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <SiUpwork />
            </SocialIcon>
          </motion.div>
        </SocialLinks>
        
        <ScrollIndicator
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          Scroll Down
          <FaArrowDown />
        </ScrollIndicator>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;