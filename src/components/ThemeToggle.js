// src/components/ThemeToggle.js
import React from 'react';
import styled from 'styled-components';
import { FaSun, FaMoon } from 'react-icons/fa';

const ToggleContainer = styled.button`
  background: ${({ theme }) => theme.card};
  border: 2px solid ${({ theme }) => theme.accent};
  border-radius: 30px;
  cursor: pointer;
  display: flex;
  font-size: 0.5rem;
  justify-content: space-between;
  margin: 0 auto;
  overflow: hidden;
  padding: 0.5rem;
  position: relative;
  width: 4rem;
  height: 2.2rem;

  svg {
    height: auto;
    width: 1.2rem;
    transition: all 0.3s linear;
    
    &:first-child {
      transform: ${({ lightTheme }) => lightTheme ? 'translateY(0)' : 'translateY(100px)'};
    }
    
    &:nth-child(2) {
      transform: ${({ lightTheme }) => lightTheme ? 'translateY(-100px)' : 'translateY(0)'};
    }
  }
`;


const ThemeToggle = ({ themeToggler, currentTheme }) => {
    const isLight = currentTheme === 'light';
    return (
        <ToggleContainer onClick={themeToggler} lightTheme={isLight}>
            <FaSun color="#f39c12" />
            <FaMoon color="#f1c40f" />
        </ToggleContainer>
    );
};

export default ThemeToggle;