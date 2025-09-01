// src/components/About.js
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SiFlutter, SiDart, SiFirebase, SiFigma,/* SiAppstore, SiGoogleplay*/ } from 'react-icons/si';
import {  FaCode, FaRocket } from 'react-icons/fa';

// Try importing the background image with error handling
let bgImage;
try {
  bgImage = require('../assets/hero-bg.jpg');
} catch (e) {
  console.log('Background image not found, using gradient fallback');
  bgImage = null;
}

// Try importing profile picture with error handling
let profilePic;
try {
  profilePic = require('../assets/profile-pic.JPG');
} catch (e) {
  console.log('Profile image not found, using placeholder');
  profilePic = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1760&q=80';
}

// Animation keyframes
const floatAnimation = keyframes`
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(3deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const pulseGlow = keyframes`
  0% { box-shadow: 0 0 20px rgba(138, 133, 255, 0.4); }
  50% { box-shadow: 0 0 40px rgba(138, 133, 255, 0.8); }
  100% { box-shadow: 0 0 20px rgba(138, 133, 255, 0.4); }
`;

const gradientBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

// --- Styled Components ---
const AboutSection = styled.section`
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

const FloatingShapes = styled.div`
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
    background: rgba(255, 255, 255, 0.05);
    
    &:nth-child(1) {
      width: 80px;
      height: 80px;
      top: 20%;
      left: 10%;
      animation: ${floatAnimation} 15s ease-in-out infinite;
    }
    
    &:nth-child(2) {
      width: 120px;
      height: 120px;
      top: 60%;
      left: 80%;
      animation: ${floatAnimation} 18s ease-in-out infinite reverse;
    }
    
    &:nth-child(3) {
      width: 60px;
      height: 60px;
      top: 70%;
      left: 15%;
      animation: ${floatAnimation} 12s ease-in-out infinite;
    }
  }
`;

const AboutContainer = styled.div`
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 3.5rem;
  text-align: center;
  margin-bottom: 4rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #8A85FF 30%, #61AEF3 70%, #3ECF8E 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 300% 300%;
  animation: ${gradientBackground} 8s ease infinite;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #8A85FF, #61AEF3);
    border-radius: 2px;
  }
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const AboutContent = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  align-items: center;
  gap: 5rem;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
`;

const ImageWrapper = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  
  &::before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    width: 100%;
    height: 100%;
    border: 3px solid #8A85FF;
    border-radius: 25px;
    z-index: 0;
    transition: all 0.4s ease;
    animation: ${pulseGlow} 3s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    top: 20px;
    left: 20px;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, #8A85FF20, #61AEF320);
    border-radius: 25px;
    z-index: -1;
    transition: all 0.4s ease;
  }

  &:hover {
    &::before {
      transform: translate(-10px, -10px) rotate(-3deg);
    }
    &::after {
      transform: translate(10px, 10px) rotate(3deg);
    }
  }
`;

const ProfileImage = styled(motion.img)`
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 25px;
  position: relative;
  z-index: 1;
  box-shadow: 0 25px 70px rgba(0,0,0,0.3);
  filter: grayscale(0.3) contrast(1.1);
  transition: all 0.5s ease;
  
  ${ImageWrapper}:hover & {
    filter: grayscale(0) contrast(1.2);
    transform: scale(1.03);
  }
`;

const AboutText = styled(motion.div)`
  flex: 1;
`;

const NameHighlight = styled(motion.h3)`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #FFFFFF, #8A85FF, #61AEF3);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
  animation: ${gradientBackground} 6s ease infinite;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #8A85FF, #61AEF3);
    border-radius: 2px;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.5s ease;
  }
  
  &:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
`;

const DescriptionText = styled(motion.p)`
  font-size: 1.2rem;
  line-height: 1.8;
  color: #e0e0e0;
  margin-bottom: 2.5rem;
  position: relative;
  
  &::before {
    content: '"';
    font-size: 4rem;
    color: #8A85FF;
    opacity: 0.3;
    position: absolute;
    top: -20px;
    left: -15px;
    font-family: serif;
  }
`;

const StatsContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin: 3rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const StatItem = styled(motion.div)`
  text-align: center;
  padding: 2rem 1.5rem;
  border-radius: 20px;
  background: linear-gradient(145deg, rgba(138, 133, 255, 0.08), rgba(97, 175, 243, 0.08));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease;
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
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    
    &::before {
      left: 100%;
    }
    
    h4 {
      color: #8A85FF;
    }
  }
  
  h4 {
    font-size: 2.5rem;
    color: #61AEF3;
    margin: 0 0 0.5rem 0;
    font-weight: 800;
    transition: color 0.3s ease;
  }
  
  p {
    margin: 0;
    color: #e0e0e0;
    font-weight: 600;
    font-size: 0.95rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

const TechStack = styled(motion.div)`
  margin: 2.5rem 0;
`;

const TechTitle = styled.h4`
  font-size: 1.3rem;
  color: #FFFFFF;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  
  svg {
    color: #8A85FF;
    font-size: 1.5rem;
  }
`;

const TechIcons = styled.div`
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

const TechIcon = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(138, 133, 255, 0.1), rgba(97, 175, 243, 0.1));
  color: #8A85FF;
  font-size: 2rem;
  transition: all 0.4s ease;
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
    background: linear-gradient(145deg, #8A85FF, #61AEF3);
    color: #fff;
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 15px 30px rgba(138, 133, 255, 0.4);
    
    &::before {
      left: 100%;
    }
    
    .tech-name {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const TechName = styled.span`
  position: absolute;
  bottom: -25px;
  font-size: 0.7rem;
  color: #FFFFFF;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
  font-weight: 600;
  text-align: center;
  width: 100%;
`;

// const AppStoreBadges = styled(motion.div)`
//   display: flex;
//   gap: 1rem;
//   margin: 2rem 0;
//   flex-wrap: wrap;
// `;

// const StoreBadge = styled(motion.a)`
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
//   padding: 0.8rem 1.5rem;
//   border-radius: 12px;
//   background: rgba(255, 255, 255, 0.1);
//   color: #FFFFFF;
//   text-decoration: none;
//   font-weight: 600;
//   transition: all 0.3s ease;
//   border: 1px solid rgba(255, 255, 255, 0.2);
  
//   &:hover {
//     background: rgba(255, 255, 255, 0.2);
//     transform: translateY(-3px);
//     box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
//   }
  
//   svg {
//     font-size: 1.3rem;
//   }
// `;

const AboutButton = styled(motion.a)`
  background: linear-gradient(135deg, #8A85FF, #61AEF3);
  color: #fff;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  border: none;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.4s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: 1rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(138, 133, 255, 0.4);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: 0.5s;
  }
  
  &:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(138, 133, 255, 0.6);
    
    &::before {
      left: 100%;
    }
  }
`;

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    } 
  }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.85, x: -60, rotate: -5 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    x: 0,
    rotate: 0,
    transition: { 
      duration: 1, 
      ease: "easeOut",
      delay: 0.4
    } 
  },
}

// --- The Component ---
const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <AboutSection id="about" ref={ref}>
      <FloatingShapes>
        <div></div>
        <div></div>
        <div></div>
      </FloatingShapes>
      
      <AboutContainer>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          About Me
        </SectionTitle>
        
        <AboutContent
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <ImageWrapper
            variants={imageVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
          >
            <ProfileImage 
              src={profilePic} 
              alt="Dawit Temesgen - Flutter Developer"
              whileHover={{ scale: 1.05, transition: { duration: 0.4 } }}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1760&q=80';
              }}
            />
          </ImageWrapper>

          <AboutText
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <NameHighlight>Hello, I'm Dawit Temesgen</NameHighlight>
              <DescriptionText>
                A passionate Flutter developer specializing in crafting exceptional cross-platform 
                mobile experiences. I transform complex ideas into intuitive, performant applications 
                that delight users across iOS and Android platforms.
              </DescriptionText>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <StatsContainer>
                <StatItem
                  whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
                  transition={{ delay: 0.2 }}
                >
                  <h4>15+</h4>
                  <p>Apps Developed</p>
                </StatItem>
                <StatItem
                  whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
                  transition={{ delay: 0.3 }}
                >
                  <h4>3+</h4>
                  <p>Years Experience</p>
                </StatItem>
                <StatItem
                  whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
                  transition={{ delay: 0.4 }}
                >
                  <h4>12+</h4>
                  <p>Technologies</p>
                </StatItem>
              </StatsContainer>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <TechStack>
                <TechTitle>
                  <FaCode /> Flutter Tech Stack
                </TechTitle>
                <TechIcons>
                  <TechIcon
                    whileHover={{ scale: 1.15, transition: { type: "spring", stiffness: 400 } }}
                    transition={{ delay: 0.5 }}
                  >
                    <SiFlutter />
                    <TechName className="tech-name">Flutter</TechName>
                  </TechIcon>
                  <TechIcon
                    whileHover={{ scale: 1.15, transition: { type: "spring", stiffness: 400 } }}
                    transition={{ delay: 0.6 }}
                  >
                    <SiDart />
                    <TechName className="tech-name">Dart</TechName>
                  </TechIcon>
                  <TechIcon
                    whileHover={{ scale: 1.15, transition: { type: "spring", stiffness: 400 } }}
                    transition={{ delay: 0.7 }}
                  >
                    <SiFirebase />
                    <TechName className="tech-name">Firebase</TechName>
                  </TechIcon>
                  <TechIcon
                    whileHover={{ scale: 1.15, transition: { type: "spring", stiffness: 400 } }}
                    transition={{ delay: 0.8 }}
                  >
                    <SiFigma />
                    <TechName className="tech-name">Figma</TechName>
                  </TechIcon>
                </TechIcons>
              </TechStack>
            </motion.div>
            
            {/* <motion.div variants={itemVariants}>
              <AppStoreBadges>
                <StoreBadge
                  href="#"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <SiAppstore /> App Store
                </StoreBadge>
                <StoreBadge
                  href="#"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <SiGoogleplay /> Play Store
                </StoreBadge>
              </AppStoreBadges>
            </motion.div> */}
            
            <motion.div variants={itemVariants}>
              <AboutButton 
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaRocket /> Start a Project
              </AboutButton>
            </motion.div>
          </AboutText>
        </AboutContent>
      </AboutContainer>
    </AboutSection>
  );
};

export default About;