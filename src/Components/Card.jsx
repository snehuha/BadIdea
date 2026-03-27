import React from 'react'
import styled from 'styled-components';
import InputBox from './InputBox';
import Button from './Button';
import {motion} from 'framer-motion';

function Card({input, setInput, setResult}){
  return(
    <CardWrapper
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -40 }}
  transition={{ duration: 0.5 }}
>
      <h1>The Useless <br/>Decision Maker</h1>
      <p>Let the void decide</p>
      <InputBox input={input} setInput={setInput} setResult={setResult} />
      
    </CardWrapper>
  
)
  
}

export default Card;

const CardWrapper = styled(motion.div)`
  padding: 50px;
  border-radius: 24px;
  width: 620px;
  height: 250px;

  
  background: hsla(184, 100%, 90%, 1);
  backdrop-filter: blur(20px);
  
  border: 1px solid rgba(255, 255, 255, 0.15);

  box-shadow: 0 0 60px rgb(224, 54, 153);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

    h1 {
        text-align:center;
        font-size: 2.5rem;  
        color: #000000;
        margin:0}
    p{
    padding: 2px;
    margin-top:8px;}

`;
