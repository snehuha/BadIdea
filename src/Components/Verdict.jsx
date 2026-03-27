import styled from "styled-components";
import { motion } from "framer-motion";

function Verdict({ result, setResult }) {
  return (
    <CardWrapper
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, 
        ease: "easeOut" 
      }}
    >
      <Title>The Verdict</Title>

      <VerdictText>{result}</VerdictText>

      <Subtext>
        You were probably going to do it anyway.
      </Subtext>

      <RetryButton onClick={() => setResult(null)}>
        Try again
      </RetryButton>
    </CardWrapper>
  );
}

export default Verdict;
const CardWrapper = styled(motion.div)`
  padding: 40px;
  border-radius: 28px;
  width: 620px;

  background: hsla(184, 100%, 90%, 1);
  backdrop-filter: blur(20px);

  border: 1px solid rgba(255, 255, 255, 0.15);

  box-shadow: 0 0 60px rgb(224, 54, 153);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;

  text-align: center;
`;
const Title = styled.h1`
  font-size: 35px;
  color: #000000;
  letter-spacing: 1px;
`;
const VerdictText = styled.p`
  font-size: 25px;
  color: #000000;
`;
const RetryButton = styled.button`
  margin-top: 10px;
  padding: 12px 24px;

  border-radius: 999px;
  border: none;

  background: linear-gradient(90deg, #ff007f, #ff4d6d);
  color: white;
  font-weight: 500;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px rgba(255, 0, 150, 0.5);
  }

  &:active {
    transform: scale(0.95);
  }
`;
const Subtext = styled.p`
  font-size: 18px;
  color: #73a6ff;`;
