import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      {/* Smooth cursor circle */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50"
        animate={{
          x: position.x - 15,
          y: position.y - 15,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 18,
          mass: 0.5,
        }}
      >
        <div className="w-8 h-8 rounded-full bg-white/80 mix-blend-difference" />
      </motion.div>

      {/* Ambient glowing background */}
      <motion.div
        className="fixed top-0 left-0 w-40 h-40 rounded-full bg-white/20 blur-3xl pointer-events-none z-0"
        animate={{
          x: position.x - 80,
          y: position.y - 80,
        }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 30,
        }}
      />
    </>
  );
}
