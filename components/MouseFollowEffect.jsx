"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MouseFollowEffect = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Faster spring config
  const springConfig = { damping: 15, stiffness: 800, mass: 0.3 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Cursor circle - visible on all backgrounds */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <div className="w-6 h-6 rounded-full border border-gray-400 dark:border-white/60 bg-black/10 dark:bg-white/10 backdrop-blur-sm" />
      </motion.div>

      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none;
        }

        button,
        a,
        input,
        textarea {
          cursor: none;
        }

        /* Show cursor on touch devices */
        @media (max-width: 768px) {
          * {
            cursor: auto;
          }
        }
      `}</style>
    </>
  );
};

export default MouseFollowEffect;
