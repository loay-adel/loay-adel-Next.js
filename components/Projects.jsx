"use client";

import React, { useState } from "react";
import { FiChevronsDown, FiChevronsUp, FiExternalLink } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { useTranslations, useLocale } from "next-intl";
import { useTheme } from "next-themes";

const Projects = () => {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("projects");
  const locale = useLocale();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const projectsList = useTranslations("projectsList");

  const projectsCount = 8;
  const projects = Array.from({ length: projectsCount }, (_, index) => ({
    title: projectsList(`${index}.title`),
    description: projectsList(`${index}.description`),
    brief: projectsList(`${index}.brief`),
  }));

  const projectsWithDetails = [
    {
      imageLink: "/Click.webp",
      previewLink: "https://final-project-five-ashy.vercel.app/",
      technologies: ["React", "Node.js", "MongoDB"],
      githubLink: "https://github.com/yourusername/click-cart-connect",
    },
    {
      imageLink: "/gioco.webp",
      previewLink: null,
      technologies: ["Next.js", "TailwindCSS", "Prisma"],
      githubLink: "https://github.com/yourusername/gioco",
    },
    {
      imageLink: "/ziad show.webp",
      previewLink: "https://ziadabdullah.com/",
      technologies: ["Next.js", "Framer Motion", "TailwindCSS"],
      githubLink: "https://github.com/yourusername/portfolio",
    },
    {
      imageLink: "/booksum.webp",
      previewLink: "https://booksummarizer.net/",
      technologies: ["Python", "Flask", "OpenAI"],
      githubLink: "https://github.com/yourusername/book-summarizer",
    },
    {
      imageLink: "/myfirst.webp",
      previewLink: null,
      technologies: ["React", "Redux", "Express"],
      githubLink: "https://github.com/yourusername/ecommerce",
    },
    {
      imageLink: "/sec.webp",
      previewLink: null,
      technologies: ["React", "Chart.js", "TailwindCSS"],
      githubLink: "https://github.com/yourusername/dashboard",
    },
    {
      imageLink: "/thrid.webp",
      previewLink: null,
      technologies: ["React Native", "Expo", "Firebase"],
      githubLink: "https://github.com/yourusername/mobile-app",
    },
    {
      imageLink: "/fourth.webp",
      previewLink: null,
      technologies: ["Next.js", "Three.js", "TailwindCSS"],
      githubLink: "https://github.com/yourusername/portfolio-site",
    },
  ];

  const fullProjects = projects.map((project, index) => ({
    ...project,
    ...projectsWithDetails[index],
  }));

  const ProjectCard = ({ project }) => (
    <Card className="group h-full flex flex-col overflow-hidden transition-all duration-300 bg-card border-border hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5">
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-muted">
        <Image
          src={project.imageLink}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-semibold text-foreground group-hover:text-cyan-400 transition-colors">
          {project.title}
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-grow pb-4">
        <p className="text-sm leading-relaxed line-clamp-3 text-foreground/70">
          {project.brief}
        </p>

        {/* Tech Stack */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-md font-medium bg-secondary text-secondary-foreground border border-border"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 pb-6">
        <div className="flex gap-3 w-full">
          {project.previewLink ? (
            <Link href={project.previewLink} target="_blank" className="flex-1">
              <Button
                className="w-full font-medium bg-primary text-primary-foreground hover:bg-primary/90"
                aria-label="preview link"
              >
                <FiExternalLink className="mr-2 w-4 h-4 rtl:ml-2 rtl:mr-0" />
                {t("liveDemo")}
              </Button>
            </Link>
          ) : (
            <Button
              disabled
              className="flex-1 cursor-not-allowed bg-muted text-muted-foreground"
              aria-label="preview link"
            >
              {t("comingSoon")}
            </Button>
          )}
          {project.githubLink && (
            <Link href={project.githubLink} target="_blank">
              <Button
                variant="outline"
                className="border-border bg-background/40 backdrop-blur-md hover:bg-muted transition"
                aria-label="Open GitHub repository"
              >
                <FaGithub className="w-4 h-4" />
              </Button>
            </Link>
          )}
        </div>
      </CardFooter>
    </Card>
  );

  return (
    <section
      className="relative py-20 px-4 min-h-screen overflow-hidden bg-background"
      id="projects"
    >
      {/* Background Effects */}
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

        {/* Projects Grid */}
        {fullProjects.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {fullProjects.slice(0, 4).map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>

            {/* More Projects */}
            {fullProjects.length > 4 && (
              <div className="flex justify-center">
                <Collapsible
                  open={isOpen}
                  onOpenChange={setIsOpen}
                  className="w-full"
                >
                  <div className="flex justify-center mb-8">
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="outline"
                        className="border-border bg-background/40 backdrop-blur-md hover:bg-muted transition group"
                        aria-label="collabase/open"
                      >
                        <span className="flex items-center gap-2">
                          {isOpen ? (
                            <>
                              {t("showLess")}
                              <FiChevronsUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                            </>
                          ) : (
                            <>
                              {t("viewMore")}
                              <FiChevronsDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                            </>
                          )}
                        </span>
                      </Button>
                    </CollapsibleTrigger>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <CollapsibleContent asChild forceMount>
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {fullProjects.slice(4).map((project, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                              >
                                <ProjectCard project={project} />
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      </CollapsibleContent>
                    )}
                  </AnimatePresence>
                </Collapsible>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            {t("noProjects")}
          </div>
        )}

        {/* Footer Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-border text-center"
        >
          <p className="text-sm text-muted-foreground">
            {fullProjects.length} {t("total")} •
            <span className="font-medium mx-1 text-foreground">
              {fullProjects.filter((p) => p.previewLink).length} {t("live")}
            </span>
            •
            <span className="font-medium mx-1 text-foreground">
              {fullProjects.filter((p) => p.githubLink).length}{" "}
              {t("openSource")}
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
