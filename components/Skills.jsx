"use client";

import React, { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useTheme } from "next-themes";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaNodeJs,
  FaReact,
  FaBootstrap,
  FaGithub,
  FaDocker,
} from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiTypescript,
  SiRedux,
  SiMongodb,
  SiPostman,
  SiMysql,
} from "react-icons/si";

const allSkills = [
  { title: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { title: "CSS", icon: <FaCss3 className="text-blue-500" /> },
  { title: "React", icon: <FaReact className="text-cyan-400" /> },
  { title: "Next.js", icon: <RiNextjsFill className="text-foreground" /> },
  { title: "JS", icon: <FaJs className="text-yellow-400" /> },
  { title: "TS", icon: <SiTypescript className="text-blue-600" /> },
  { title: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { title: "Tailwind", icon: <RiTailwindCssFill className="text-sky-400" /> },
  { title: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { title: "Docker", icon: <FaDocker className="text-blue-500" /> },
  { title: "Github", icon: <FaGithub className="text-foreground" /> },
  { title: "Postman", icon: <SiPostman className="text-orange-600" /> },
  { title: "Bootstrap", icon: <FaBootstrap className="text-purple-600" /> },
  { title: "Redux", icon: <SiRedux className="text-purple-500" /> },
  { title: "MySQL", icon: <SiMysql className="text-blue-500" /> },
];

const Skills = () => {
  const t = useTranslations("skills");
  const locale = useLocale();

  const RADIUS_BASE = 480;
  const ROTATION_DURATION = 60;
  const numberOfSkills = allSkills.length;
  const angleStep = (2 * Math.PI) / numberOfSkills;

  const [currentRotation, setCurrentRotation] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    setWindowWidth(window.innerWidth);

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const controls = animate(0, 2 * Math.PI, {
      duration: ROTATION_DURATION,
      ease: "linear",
      repeat: Infinity,
      onUpdate: (value) => {
        setCurrentRotation(value);
      },
    });

    return () => controls.stop();
  }, [isMounted]);

  if (!isMounted) {
    return (
      <section
        className="relative min-h-[700px] py-24 bg-background overflow-hidden flex flex-col items-center justify-center"
        id="skills"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
        </div>
        <div className="relative z-10" dir={locale === "ar" ? "rtl" : "ltr"}>
          <div className="flex items-center flex-col text-center mb-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.2]">
              {t("title")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 min-h-[1.1em] inline-block">
                {t("highlight")}
              </span>
            </h1>
            <div className="mt-6">
              <p className="max-w-2xl text-lg text-muted-foreground">
                {t("subtitle")}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[700px] py-24 bg-background overflow-hidden flex flex-col items-center justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10" dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="flex items-center flex-col text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.2]">
            {t("title")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 min-h-[1.1em] inline-block">
              {t("highlight")}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6"
          >
            <p className="max-w-2xl text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
          </motion.div>
        </div>

        <div className="relative w-full max-w-[1400px] h-[500px] flex justify-center items-center px-4">
          {allSkills.map((skill, index) => {
            const angle = angleStep * index + currentRotation;

            const radius = windowWidth < 768 ? RADIUS_BASE * 0.7 : RADIUS_BASE;

            const x = Math.sin(angle) * radius;
            const z = Math.cos(angle) * radius;

            const y = -(Math.cos(angle) + 1) * (radius / 10);

            const normalizedZ = (z + radius) / (2 * radius);
            const scale = 0.5 + 0.5 * normalizedZ;
            const opacity = 0.2 + 0.8 * Math.pow(normalizedZ, 2);
            const zIndex = Math.round(normalizedZ * 100);

            return (
              <motion.div
                key={index}
                style={{
                  position: "absolute",
                  x: x,
                  y: y,
                  z: z,
                  opacity: opacity,
                  scale: scale,
                  zIndex: zIndex,
                }}
                whileHover={{
                  scale: 1.15,
                  zIndex: 101,
                  opacity: 1,
                  y: y - 10,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="flex flex-col items-center justify-center"
              >
                <div className="relative group w-28 h-28 md:w-36 md:h-36 rounded-full bg-card/40 backdrop-blur-xl border border-border/50 flex flex-col items-center justify-center shadow-2xl transition-colors hover:border-cyan-500/50 hover:bg-card/60 cursor-default p-4">
                  <div className="absolute inset-0 rounded-full border border-cyan-500 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />

                  <div className="text-4xl md:text-6xl flex justify-center mb-1.5 drop-shadow-[0_0_15px_rgba(0,0,0,0.1)] group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all">
                    {skill.icon}
                  </div>
                  <p className="text-[10px] md:text-xs font-bold text-center text-muted-foreground/80 group-hover:text-foreground transition-colors truncate max-w-full">
                    {skill.title}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 w-[140%] h-32 bg-gradient-to-t from-cyan-500/10 to-transparent blur-3xl -z-10 rounded-[100%]" />
    </section>
  );
};

export default Skills;
