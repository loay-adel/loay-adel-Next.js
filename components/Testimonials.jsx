"use client";

import React, { useState } from "react";
import {
  Star,
  ExternalLink,
  User,
  Quote,
  Briefcase,
  Clock,
  Award,
  Heart,
  ChevronDown,
  ChevronUp,
  Calendar,
  ThumbsUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";

const Testimonials = () => {
  const t = useTranslations("testimonials");
  const locale = useLocale();

  const [visibleCount, setVisibleCount] = useState(6);

  const testimonials = [
    {
      imageLink: "/review7.webp",
      titleKey: "automation",
      viewLink: "https://mostaql.com/u/loay_adel1/reviews/9165465",
      rating: 5,
      date: "2025",
    },
    {
      imageLink: "/review1.webp",
      titleKey: "restaurant",
      viewLink: "https://khamsat.com/user/loay_adel1/reviews/1058777",
      rating: 5,
      date: "2024",
    },
    {
      imageLink: "/review2.webp",
      titleKey: "funnel",
      viewLink: "https://khamsat.com/user/loay_adel1/reviews/1050528",
      rating: 5,
      date: "2024",
    },
    {
      imageLink: "/review3.webp",
      titleKey: "engineer",
      viewLink: "https://khamsat.com/user/loay_adel1/reviews/1069345",
      rating: 5,
      date: "2024",
    },
    {
      imageLink: "/review4.webp",
      titleKey: "landing",
      viewLink: "https://khamsat.com/user/loay_adel1/reviews/1072699",
      rating: 5,
      date: "2024",
    },
    {
      imageLink: "/review5.webp",
      titleKey: "ai",
      viewLink: "https://khamsat.com/user/loay_adel1/reviews/1080908",
      rating: 5,
      date: "2024",
    },
    {
      imageLink: "/review6.webp",
      titleKey: "gmail",
      viewLink: "https://mostaql.com/u/loay_adel1/reviews/9165465",
      rating: 5,
      date: "2023",
    },
    {
      imageLink: "/bad-review.webp",
      titleKey: "salla",
      viewLink: "https://mostaql.com/u/loay_adel1/reviews/8974960",
      rating: 3,
      date: "2023",
    },
  ];

  const hasMore = visibleCount < testimonials.length;
  const displayedTestimonials = testimonials.slice(0, visibleCount);

  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < rating ? "fill-yellow-500 text-yellow-500" : "text-border"
            }`}
          />
        ))}
      </div>
    );
  };

  const avgRating =
    testimonials.reduce((acc, curr) => acc + curr.rating, 0) /
    testimonials.length;

  const currentYear = new Date().getFullYear();
  const yearsOfExp = currentYear - 2020;

  const stats = [
    { icon: Briefcase, value: "20+", label: t("stats.projectsCompleted") },
    { icon: Clock, value: `${yearsOfExp}+`, label: t("stats.yearsExperience") },
    {
      icon: Award,
      value: `${avgRating.toFixed(1)}/5`,
      label: t("stats.satisfactionRate"),
    },
    {
      icon: Heart,
      value: `${testimonials.length}+`,
      label: t("stats.happyClients"),
    },
  ];

  return (
    <section
      className="relative py-20 px-4 min-h-screen overflow-hidden bg-background"
      id="testimonials"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
      </div>

      <div
        className="container mx-auto max-w-7xl relative z-10"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        {/* Header */}
        <div className="flex items-center flex-col text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.2]">
            {t("title")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">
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

        {/* Testimonials Grid - Removed AnimatePresence to fix error */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.titleKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              layout
            >
              <Card className="group hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 overflow-hidden bg-card border-border hover:border-cyan-500/30 h-full">
                {/* Review Image */}
                <div className="relative w-full h-48 overflow-hidden bg-muted">
                  {testimonial.imageLink ? (
                    <Image
                      src={testimonial.imageLink}
                      alt={t(`titles.${testimonial.titleKey}`)}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-cyan-500/20 to-sky-500/20">
                      <User className="w-12 h-12 text-cyan-400" />
                    </div>
                  )}
                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                      {renderStars(testimonial.rating)}
                      <span className="text-xs text-white ml-1">
                        {testimonial.rating}.0
                      </span>
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <div className="mb-2">
                    <Quote className="w-6 h-6 text-cyan-500/30" />
                  </div>
                  <CardTitle className="text-sm font-medium leading-relaxed line-clamp-3 text-foreground/90">
                    &quot;{t(`quotes.${testimonial.titleKey}`)}&quot;
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div>
                      <span className="font-semibold text-sm text-foreground group-hover:text-cyan-400 transition-colors">
                        {t(`titles.${testimonial.titleKey}`)}
                      </span>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-muted-foreground">
                          {t("client")}
                        </p>
                        <span className="text-xs text-border">•</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-muted-foreground" />
                          <p className="text-xs text-muted-foreground">
                            {testimonial.date}
                          </p>
                        </div>
                      </div>
                    </div>
                    <Link href={testimonial.viewLink} target="_blank">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-cyan-400 hover:bg-cyan-500/10"
                        aria-label="preview link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        {testimonials.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mt-12"
          >
            <Button
              onClick={() => setVisibleCount(hasMore ? testimonials.length : 6)}
              variant="outline"
              aria-label={t("viewMore") || "Show More Reviews"}
              className="px-8 py-6 text-lg font-semibold border-cyan-500/30 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-sky-500 hover:text-white hover:border-transparent transition-all duration-300 group"
            >
              {hasMore ? (
                <>
                  {t("viewMore") || "Show More Reviews"}
                  <ChevronDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </>
              ) : (
                <>
                  {t("showLess") || "Show Less"}
                  <ChevronUp className="ml-2 w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </Button>
          </motion.div>
        )}

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 my-16"
        >
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center p-6 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5 bg-card border-border hover:border-cyan-500/30"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-full bg-cyan-500/10">
                  <stat.icon className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <span className="text-3xl font-bold mb-2 text-foreground">
                {stat.value}
              </span>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </motion.div>

        {/* Footer Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="pt-8 border-t border-border text-center"
        >
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-muted-foreground">
                {testimonials.length} {t("totalReviews")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="text-muted-foreground">
                {t("averageRating")}{" "}
                <span className="font-semibold text-yellow-500">
                  {avgRating.toFixed(1)}/5
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-cyan-400" />
              <span className="text-muted-foreground">
                {t("satisfiedClients")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
