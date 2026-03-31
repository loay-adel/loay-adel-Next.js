"use client";

import { useTranslations, useLocale } from "next-intl";
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { ArrowRight, Computer, Sparkles } from "lucide-react";

const Hero = () => {
  const t = useTranslations("Hero");
  const locale = useLocale();

  const words = useMemo(() => t.raw("words"), [t]);

  const isArabic = locale === "ar";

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

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl w-full text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-medium mb-10 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {t("badge")}
        </motion.div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[1.1]">
          {t("title")}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 min-h-[1.1em] inline-block">
            {isArabic ? words[1] : displayText}

            {!isArabic && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-[3px] h-[0.9em] ml-1 bg-cyan-400 align-middle"
              />
            )}
          </span>
          <br className="hidden md:block" />
          {t("titleEnd")}
        </h1>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 space-y-6"
        >
          <h2 className="text-xl md:text-2xl text-foreground/80 font-medium max-w-2xl mx-auto">
            {t("subtitle")}
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("description")}
          </p>
        </motion.div>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
          <Button
            size="lg"
            className="group h-14 px-10 rounded-2xl bg-primary text-primary-foreground hover:opacity-90 transition"
          >
            {t("projects")}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-14 px-10 rounded-2xl border-border bg-background/40 backdrop-blur-md hover:bg-muted transition"
          >
            <Computer className="mr-2 w-5 h-5 opacity-60" />
            {t("hire")}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
