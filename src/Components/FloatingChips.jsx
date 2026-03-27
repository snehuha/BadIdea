import styled from "styled-components";
import { motion } from "framer-motion";

const chips = [
  "Quit my job?",
  "Move to a new city?",
  "Text my ex?",
  "Go on a spontaneous trip?",
  "Adopt a pet?",
  "Start a fight?",
  "Should I eat that last slice of pizza?",
];
const positions = [
  { top: "30px", left: "50%", transform: "translateX(-50%)" },
  { top: "20%", left: "-140px" },
  { top: "65%", left: "-140px" },

  { bottom: "50px", left: "450px", transform: "translateX(-50%)" },

  { top: "20%", right: "-140px" },
  { top: "65%", right: "-140px" },
  { top: "80%", right: "50%", transform: "translateX(-50%)" },
];
const colors = [
  "linear-gradient(135deg, #ff00cc, #8a2be2)",
  "linear-gradient(135deg, #ff7e5f, #feb47b)",
  "linear-gradient(135deg, #43cea2, #185a9d)",
  "linear-gradient(135deg, #f953c6, #b91d73)",
  "linear-gradient(135deg, #30cfd0, #330867)",
  "linear-gradient(135deg, #f7971e, #ffd200)",
  "linear-gradient(135deg, #ff6a00, #ee0979)",
];
function FloatingChips({ setInput }) {
  return (
    <Container>
      {chips.map((chip, i) => (
        <Chip
          key={chip}
          style={{
            ...positions[i],
            background: colors[i],
          }}
          onClick={() => setInput(chip)}
    
          animate={{
             y: [0, -8, 0],
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 8px rgba(255,0,200,0.3)",
              "0 0 16px rgba(255,0,200,0.6)",
              "0 0 8px rgba(255,0,200,0.3)",
            ],
          }}
          transition={{
            duration: 3+i,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          {chip}
        </Chip>
      ))}
    </Container>
  );
}

export default FloatingChips;
const Container = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* allows clicks through */
`;


const Chip = styled(motion.div)`
  position: absolute;
  padding: 16px 16px;
  border-radius: 20px;
  background: linear-gradient(45deg, #ff00cc, #3333ff);
  color: white;
  font-size: 14px;
  cursor: pointer;
  pointer-events: auto; /* re-enable click */
  box-shadow: 0 0 15px rgba(255, 0, 200, 0.6);
  transition: all 0.3s ease;
  &:hover {
    transform: scale(1.1);
  }
`;