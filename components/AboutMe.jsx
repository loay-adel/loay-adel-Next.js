"use client";

import React from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

const AboutMe = () => {
  const t = useTranslations("about");
  const locale = useLocale();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const yearsOfExp = new Date();
  const features = [
    {
      id: "01",
      title: t("features.frontend.title"),
      description: t("features.frontend.description"),
    },
    {
      id: "02",
      title: t("features.fullstack.title"),
      description: t("features.fullstack.description"),
    },
    {
      id: "03",
      title: t("features.performance.title"),
      description: t("features.performance.description"),
    },
    {
      id: "04",
      title: t("features.ui.title"),
      description: t("features.ui.description"),
    },
  ];

  return (
    <section
      className="relative py-20 px-4 min-h-screen overflow-hidden bg-background"
      id="about"
    >
      {/* Background Effects  */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
      </div>

      <div
        className="container mx-auto max-w-6xl relative z-10"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        {/* Header */}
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

        {/* Content */}
        <div className="flex flex-col lg:flex-row lg:justify-between mt-10 gap-12 lg:gap-20">
          {/* Left Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:w-1/2 space-y-6"
          >
            <p className="leading-relaxed text-lg text-foreground/80">
              {t("description.part1")}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {t("description.part2")}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-lg bg-cyan-500/5 border border-cyan-500/10 backdrop-blur-sm flex items-center flex-col">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
                  {yearsOfExp.getFullYear() - 2024}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t("stats.years")}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-cyan-500/5 border border-cyan-500/10 backdrop-blur-sm flex items-center flex-col">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
                  +20
                </div>
                <div className="text-sm text-muted-foreground">
                  {t("stats.projects")}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="group bg-card border-border hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5">
                  <CardHeader>
                    <span className="text-xs font-semibold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
                      {feature.id}
                    </span>
                    <CardTitle className="text-lg font-semibold text-foreground group-hover:text-cyan-400 transition-colors">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
