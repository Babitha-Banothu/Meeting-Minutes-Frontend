import React from "react";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import animationData from "./hello.json"; // 👈 your downloaded baby animation

const MotionDiv = motion.div;

function Character() {
  return (
    <MotionDiv
      initial={{ y: 0 }}
      animate={{ y: [0, -20, 0] }} // float up and down
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "fixed",
        bottom: "20px",   // 👈 bottom instead of top
        right: "20px",    // 👈 stays right side
        zIndex: 1000,
      }}
    >
      <Lottie
        animationData={animationData}
        loop
        style={{
          width: 220,
          height: 220,
          cursor: "pointer",
        }}
      />
    </MotionDiv>
  );
}

export default Character;
