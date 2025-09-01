// src/components/Header.js
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { SiFlutter } from 'react-icons/si';

// Animation keyframes
const glowAnimation = keyframes`
  0% { text-shadow: 0 0 5px rgba(138, 133, 255, 0.5); }
  50% { text-shadow: 0 0 20px rgba(138, 133, 255, 0.8), 0 0 30px rgba(138, 133, 255, 0.6); }
  100% { text-shadow: 0 0 5px rgba(138, 133, 255, 0.5); }
`;

const pulseAnimation = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

// --- Styled Components ---
const HeaderNav = styled.header`
  padding: 1.2rem 0;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.645, 0.045, 0.355, 1);
  
  background-color: ${({ isScrolled }) => isScrolled ? 'rgba(18, 18, 18, 0.95)' : 'transparent'};
  backdrop-filter: ${({ isScrolled }) => isScrolled ? 'blur(20px)' : 'none'};
  box-shadow: ${({ isScrolled }) => isScrolled ? '0 10px 40px rgba(0, 0, 0, 0.4)' : 'none'};
  border-bottom: ${({ isScrolled }) => isScrolled ? '1px solid rgba(255, 255, 255, 0.15)' : 'none'};

  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }
`;

const Logo = styled(motion.a)`
  font-weight: 800;
  font-size: 2.2rem;
  color: #8A85FF;
  text-decoration: none;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  animation: ${glowAnimation} 3s ease-in-out infinite;
  transition: all 0.3s ease;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 3px;
    background: linear-gradient(90deg, #8A85FF, #61AEF3);
    border-radius: 2px;
    transition: width 0.3s ease;
  }
  
  &:hover {
    animation: none;
    transform: translateY(-2px);
    
    &::after {
      width: 100%;
    }
  }
`;

const FlutterBadge = styled.span`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  background: rgba(97, 175, 243, 0.2);
  color: #61AEF3;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  margin-left: 0.5rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLinks = styled(motion.ul)`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 2.5rem;
  margin: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center;
    gap: 3rem;
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    height: 100vh;
    background: linear-gradient(135deg, rgba(18, 18, 18, 0.98) 0%, rgba(30, 30, 30, 0.98) 100%);
    backdrop-filter: blur(25px);
    transition: transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1);
    transform: ${({ isOpen }) => isOpen ? 'translateX(0)' : 'translateX(100%)'};
    padding: 2rem;
    box-shadow: -10px 0 50px rgba(0, 0, 0, 0.5);
  }
`;

const NavLink = styled(motion.a)`
  text-decoration: none;
  color: #FFFFFF;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
  padding: 0.7rem 0;
  font-size: 1.1rem;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 2rem;
    font-weight: 700;
    text-align: center;
    padding: 1.5rem 2rem;
    border-radius: 15px;
    background: linear-gradient(145deg, rgba(138, 133, 255, 0.1), rgba(97, 175, 243, 0.1));
    border: 1px solid rgba(255, 255, 255, 0.15);
    width: 100%;
    max-width: 300px;
    backdrop-filter: blur(10px);
    
    &:hover { 
      background: linear-gradient(145deg, rgba(138, 133, 255, 0.2), rgba(97, 175, 243, 0.2));
      transform: translateY(-3px) scale(1.05);
      box-shadow: 0 10px 30px rgba(138, 133, 255, 0.3);
    }
  }

  &:hover { 
    color: #8A85FF;
    transform: translateY(-2px);
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #8A85FF, #61AEF3);
    transition: width 0.3s ease;
    border-radius: 2px;
    
    @media (max-width: 768px) { 
      height: 3px;
      background: linear-gradient(90deg, #8A85FF, #61AEF3, #3ECF8E);
      width: 100%;
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.4s ease;
    }
  }

  &:hover::before {
    width: 100%;
    
    @media (max-width: 768px) {
      transform: scaleX(1);
      transform-origin: left;
    }
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: -10px;
    width: 8px;
    height: 8px;
    background: #8A85FF;
    border-radius: 50%;
    transform: translateY(-50%) scale(0);
    transition: transform 0.3s ease;
    
    @media (max-width: 768px) {
      display: none;
    }
  }

  &:hover::after {
    transform: translateY(-50%) scale(1);
  }
`;

const MenuToggle = styled.button`
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 3rem;
  height: 3rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
  position: relative;

  @media (max-width: 768px) {
    display: flex;
  }

  div {
    width: 3rem;
    height: 0.3rem;
    background: ${({ isOpen }) => isOpen ? '#8A85FF' : '#FFFFFF'};
    border-radius: 10px;
    transition: all 0.4s cubic-bezier(0.645, 0.045, 0.355, 1);
    position: relative;
    transform-origin: 1px;

    &:nth-child(1) {
      transform: ${({ isOpen }) => isOpen ? 'rotate(45deg) translate(6px, 6px)' : 'rotate(0)'};
      background: ${({ isOpen }) => isOpen ? 'linear-gradient(90deg, #8A85FF, #61AEF3)' : '#FFFFFF'};
    }
    
    &:nth-child(2) {
      opacity: ${({ isOpen }) => isOpen ? '0' : '1'};
      transform: ${({ isOpen }) => isOpen ? 'translateX(20px)' : 'translateX(0)'};
      background: ${({ isOpen }) => isOpen ? 'transparent' : '#FFFFFF'};
    }
    
    &:nth-child(3) {
      transform: ${({ isOpen }) => isOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'rotate(0)'};
      background: ${({ isOpen }) => isOpen ? 'linear-gradient(90deg, #61AEF3, #8A85FF)' : '#FFFFFF'};
    }
  }

  &:hover {
    animation: ${pulseAnimation} 0.6s ease;
    
    div {
      background: ${({ isOpen }) => isOpen ? 'linear-gradient(90deg, #8A85FF, #61AEF3)' : 'linear-gradient(90deg, #8A85FF, #61AEF3)'};
    }
  }
`;

const CloseBackground = styled.div`
  display: none;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => isOpen ? 'block' : 'none'};
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(5px);
    z-index: 999;
    opacity: ${({ isOpen }) => isOpen ? 1 : 0};
    transition: opacity 0.4s ease;
  }
`;

const NavIndicator = styled(motion.div)`
  position: absolute;
  bottom: -10px;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #8A85FF, #61AEF3, #3ECF8E);
  border-radius: 2px;
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

// --- Framer Motion Variants ---
const navItemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

// --- The Component ---
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section) => {
    setIsOpen(false);
    setActiveSection(section);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      <CloseBackground isOpen={isOpen} onClick={() => setIsOpen(false)} />
      
      <HeaderNav isScrolled={isScrolled}>
        <div className="container">
          <Logo 
            href="#hero" 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onClick={() => handleNavClick('hero')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Yelidetaw
            <FlutterBadge>
              <SiFlutter /> Flutter Dev
            </FlutterBadge>
          </Logo>
          
          <nav>
            <NavLinks 
              isOpen={isOpen}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.2
                  }
                }
              }}
            >
              {['about', 'skills', 'projects', 'contact'].map((section) => (
                <li key={section}>
                  <NavLink 
                    href={`#${section}`}
                    onClick={() => handleNavClick(section)}
                    variants={navItemVariants}
                    whileHover={{ y: -3 }}
                    whileTap={{ y: 0 }}
                    style={{
                      color: activeSection === section ? '#8A85FF' : '#FFFFFF'
                    }}
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                    {activeSection === section && (
                      <NavIndicator
                        layoutId="navIndicator"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </NavLink>
                </li>
              ))}
            </NavLinks>
          </nav>

          <MenuToggle 
            isOpen={isOpen} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <div />
            <div />
            <div />
          </MenuToggle>
        </div>
      </HeaderNav>
    </>
  );
};

export default Header;