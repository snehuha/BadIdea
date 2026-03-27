import React from 'react'
import responses from '../data/responses';
import styled from 'styled-components'
import {motion} from 'framer-motion'
function Button({input, setResult}) {
    const handleClick = () => {
        setTimeout(()=>{
        const random = responses[Math.floor(Math.random() * responses.length)];
        setResult(random);
    }, 300);
    };
    return (
        <StyledButton onClick={handleClick}>
       Ruin my life →
       </StyledButton>
    );
    
}

export default Button;
const StyledButton = styled.button`
  position: absolute;
  top: 50%;
  left: 490px;
  transform: translateY(-50%);

padding: 20px 35px;   /* rectangular shape */
  height: 60px;
  width: 120px;
  border-radius: 12px;  /* rounded corners (not circle) */
  border: none;

  background: #FF4DA6;
  color: white;

  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 0 15px rgba(255, 0, 150, 0.5);
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }
`;