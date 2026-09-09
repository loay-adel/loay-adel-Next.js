"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const TypingWord = ({ words, isArabic }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (isArabic) return;

    let timeout;
    const current = words[index];
    let i = 0;

    const type = () => {
      if (i <= current.length) {
        setDisplayText(current.slice(0, i));
        i++;
        timeout = setTimeout(type, 80);
      } else {
        timeout = setTimeout(() => {
          setIndex((prev) => (prev + 1) % words.length);
        }, 1500);
      }
    };

    type();

    return () => clearTimeout(timeout);
  }, [index, words, isArabic]);

  if (isArabic) return words[1];

  return (
    <>
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[3px] h-[0.9em] ml-1 bg-cyan-400 align-middle"
      />
    </>
  );
};

export default TypingWord;
