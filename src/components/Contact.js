// src/components/Contact.js
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaUser, FaEnvelope, FaPen, FaPaperPlane } from 'react-icons/fa';
import { SiFlutter } from 'react-icons/si';

// Try importing the background image with error handling
let bgImage;
try {
  bgImage = require('../assets/hero-bg.jpg');
} catch (e) {
  console.log('Background image not found, using gradient fallback');
  bgImage = null;
}

// --- Styled Components ---
const ContactSection = styled.section`
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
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

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 3;
  width: 100%;
`;

const ContactWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 5rem;
  align-items: center;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ContactInfo = styled(motion.div)`
  color: #FFFFFF;
  
  h3 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    background: linear-gradient(90deg, #FFFFFF, #8A85FF);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    color: #e0e0e0;
    margin-bottom: 2.5rem;
    line-height: 1.6;
    font-size: 1.1rem;
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
  padding: 1rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(138, 133, 255, 0.1);
    transform: translateX(5px);
  }

  svg {
    color: ${({ theme }) => theme.accent};
    font-size: 1.2rem;
  }
`;

const FlutterCta = styled(motion.div)`
  margin-top: 2.5rem;
  padding: 1.5rem;
  border-radius: 16px;
  background: rgba(97, 175, 239, 0.1);
  border: 1px solid rgba(97, 175, 239, 0.2);
  display: flex;
  align-items: center;
  gap: 1rem;
  
  svg {
    color: #61AEF3;
    font-size: 2rem;
  }
  
  p {
    margin: 0;
    font-size: 0.9rem;
    color: #a0cfff;
  }
`;

const ContactFormWrapper = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  padding: 3rem;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const InputGroup = styled(motion.div)`
  position: relative;
`;

const StyledIcon = styled.div`
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.subtext};
  z-index: 1;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 1.2rem 1.2rem 1.2rem 3.5rem;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid transparent;
  border-radius: 12px;
  color: #FFFFFF;
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 3px rgba(138, 133, 255, 0.2);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const StyledTextarea = styled(StyledInput).attrs({ as: 'textarea' })`
  resize: vertical;
  min-height: 160px;
  padding-top: 1.5rem;
`;

const SubmitButton = styled(motion.button)`
  background: linear-gradient(90deg, #8A85FF, #6A63F6);
  color: #fff;
  padding: 1.2rem 2.5rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
  margin-top: 1rem;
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
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(138, 133, 255, 0.5);

    &::before {
      left: 100%;
    }
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 3rem;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #8A85FF 50%, #61AEF3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

// --- Framer Motion Variants ---
const variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: 'easeOut', 
      staggerChildren: 0.15 
    } 
  },
};

const inputVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.6, 
      ease: 'easeOut' 
    } 
  },
};

// --- The Component ---
const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for your message! I will get back to you soon.");
      e.target.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <ContactSection id="contact" ref={ref}>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Get In Touch
        </SectionTitle>
        
        <ContactWrapper>
          <ContactInfo
            variants={variants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.h3 variants={variants}>
              Let's build something amazing together.
            </motion.h3>
            
            <motion.p variants={variants}>
              I'm currently available for Flutter projects, freelance opportunities, 
              and full-time roles. Have an app idea, a question, or just want to connect? 
              My inbox is always open.
            </motion.p>
            
            <motion.div variants={variants}>
              <InfoItem>
                <FaEnvelope /> dawit.temesgen@example.com
              </InfoItem>
            </motion.div>
            
            <FlutterCta
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <SiFlutter />
              <p>Specializing in Flutter development for cross-platform mobile applications</p>
            </FlutterCta>
          </ContactInfo>

          <ContactFormWrapper
            variants={variants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <StyledForm onSubmit={handleSubmit}>
              <InputGroup variants={inputVariants}>
                <StyledIcon><FaUser /></StyledIcon>
                <StyledInput type="text" name="name" placeholder="Your Name" required />
              </InputGroup>
              
              <InputGroup variants={inputVariants}>
                <StyledIcon><FaEnvelope /></StyledIcon>
                <StyledInput type="email" name="email" placeholder="Your Email" required />
              </InputGroup>
              
              <InputGroup variants={inputVariants}>
                <StyledIcon style={{top: '25px', transform: 'none'}}><FaPen /></StyledIcon>
                <StyledTextarea name="message" placeholder="Your Message" required></StyledTextarea>
              </InputGroup>
              
              <SubmitButton 
                type="submit" 
                disabled={isSubmitting}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </SubmitButton>
            </StyledForm>
          </ContactFormWrapper>
        </ContactWrapper>
      </Container>
    </ContactSection>
  );
};

export default Contact;