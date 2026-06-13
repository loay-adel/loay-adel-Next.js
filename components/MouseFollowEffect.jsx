"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MouseFollowEffect = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverRect, setHoverRect] = useState(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const dotSpring = { damping: 30, stiffness: 500, mass: 0.4 };
  const boxSpring = { damping: 28, stiffness: 300, mass: 0.6 };

  const dotXSpring = useSpring(cursorX, dotSpring);
  const dotYSpring = useSpring(cursorY, dotSpring);

  // Springs for the hover-highlight box
  const boxX = useMotionValue(0);
  const boxY = useMotionValue(0);
  const boxW = useMotionValue(0);
  const boxH = useMotionValue(0);

  const boxXSpring = useSpring(boxX, boxSpring);
  const boxYSpring = useSpring(boxY, boxSpring);
  const boxWSpring = useSpring(boxW, boxSpring);
  const boxHSpring = useSpring(boxH, boxSpring);

  useEffect(() => {
    document.body.style.cursor = "none";

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      const interactive = target.closest(
        'button, a, [role="button"], input, textarea, select, label, summary, [data-cursor-hover]',
      );

      if (interactive) {
        const rect = interactive.getBoundingClientRect();
        boxX.set(rect.left);
        boxY.set(rect.top);
        boxW.set(rect.width);
        boxH.set(rect.height);
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.style.cursor = "auto";
    };
  }, [cursorX, cursorY, isVisible, boxX, boxY, boxW, boxH]);

  if (!isVisible) return null;

  return (
    <>
      {/* Highlight box around hovered interactive element */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-lg
        border-2 border-violet-500 dark:border-cyan-300"
        style={{
          x: boxXSpring,
          y: boxYSpring,
          width: boxWSpring,
          height: boxHSpring,
          opacity: isHovering ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.15 } }}
      />

      {/* Small dot, hides when hovering since the box takes over */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: dotXSpring,
          y: dotYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: isHovering ? 0 : 1, scale: isHovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <div className="w-4 h-4 rounded-full bg-violet-600 dark:bg-cyan-300" />
      </motion.div>
    </>
  );
};

export default MouseFollowEffect;
