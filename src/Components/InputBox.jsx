import styled from "styled-components";
import {motion} from 'framer-motion';
import Button from './Button';

function InputBox({ input, setInput, setResult }) {
  return (
    <Wrapper>
      <Input
        type="text"
        placeholder="Type your bad decision..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Button input={input} setResult={setResult} />
    </Wrapper>
  );
}

export default InputBox;
const Wrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 600px;
`;
const Input = styled.input`
  width: 100%;
  height: 60px;
  box-sizing: border-box;

  padding: 0 150px 0px 24px;  /* space for button */

  border-radius: 999px;
  border: none;

  background: rgba(253, 209, 236, 0.93);
  color: black;

  outline: none;

  &:focus {
    border-color: rgba(14, 247, 220, 0.6);
    box-shadow: 0 0 12px rgb(35, 193, 245);
  }
`;
