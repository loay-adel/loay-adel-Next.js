import { getTranslations, getLocale } from "next-intl/server";
import { Button } from "./ui/button";
import { ArrowRight, Computer } from "lucide-react";
import TypingWord from "./TypingWord";

const Hero = async () => {
  const t = await getTranslations("Hero");
  const locale = await getLocale();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
      </div>

      <main className="max-w-6xl w-full text-center z-10">
        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[1.1]">
          {t("title")}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 min-h-[1.1em] inline-block">
            <TypingWord words={t.raw("words")} isArabic={locale === "ar"} />
          </span>
          <br className="hidden md:block" />
          {t("titleEnd")}
        </h1>

        {/* Description */}
        <div className="mt-10 space-y-6">
          <span className="text-xl md:text-2xl text-foreground/80 font-medium max-w-2xl mx-auto">
            {t("subtitle")}
          </span>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("description")}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
          <a href="#projects" aria-label="head to projects">
            <Button
              size="lg"
              className="group h-14 px-10 rounded-2xl bg-primary text-primary-foreground hover:opacity-90 transition"
            >
              {t("projects")}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Button>
          </a>
          <a href="#contact" aria-label="head to contact">
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 rounded-2xl border-border bg-background/40 backdrop-blur-md hover:bg-muted transition"
            >
              <Computer className="mr-2 w-5 h-5 opacity-60" />
              {t("hire")}
            </Button>
          </a>
        </div>
      </main>
    </section>
  );
};

export default Hero;
