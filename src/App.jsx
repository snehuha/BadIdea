import { useState } from 'react';
import styled from 'styled-components';
import Card from './Components/Card';
import Verdict from './Components/Verdict';
import NavBar from './Components/NavBar';
import FloatingChips from './Components/FloatingChips';
import { AnimatePresence } from 'framer-motion';
function App(){
  
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  return(
   
    <AppContainer>
       < NavBar />
      <div className="wrapper"> 
        <Background isblurred={result !== null}>
          <FloatingChips setInput={setInput} />
            {!result && (
            <Card input={input} setInput={setInput} setResult={setResult} />
      
      )}
      </Background>
      </div>
      <AnimatePresence>
    {result && (
      <Verdict
        key="verdict"
        result={result}
        setResult={setResult}
      />
    )}
    </AnimatePresence>  
    </AppContainer>


  );
}

export default App;

const AppContainer = styled.div`
font-family:'Inter', sans-serif;
position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #011f2c;
  padding: 20px;
  width:100%;
  height:100vh;
`;
const Background = styled.div`
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: all 0.4s ease;

  filter: ${({ isblurred }) =>
    isblurred ? "blur(8px) brightness(0.6)" : "none"};
`;