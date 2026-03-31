import React from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const AboutMe = () => {
  return (
    <div className="container mx-auto py-10">
      <div className=" flex items-center  flex-col ">
        <p className="  text-5xl mb-4  font-bold">
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 min-h-[1.1em] inline-block">
            Me
          </span>
        </p>
        <span className="max-w-2xl text-foreground">
          Passionate about creating exceptional digital experiences
        </span>
      </div>
      <div className="flex flex-col items-center md:flex-row md:justify-between mt-10 gap-20">
        <div className="w-1/2">
          <p className="leading-relaxed text-lg text-foreground/80">
            I&apos;m a full-stack developer with a passion for building modern,
            scalable web applications. With over 5 years of experience in the
            MERN stack, I specialize in creating fast, responsive, and
            user-friendly interfaces.
          </p>
          <p className="leading-relaxed text-foreground/60">
            My expertise lies in React and Next.js for frontend development,
            coupled with Node.js and MongoDB for robust backend solutions. I
            believe in writing clean, maintainable code and staying up-to-date
            with the latest web technologies. Whether it&apos;s a complex SaaS
            platform, an e-commerce solution, or a sleek portfolio site, I bring
            technical expertise and creative problem-solving to every project.
          </p>
        </div>
        <div className="w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* 1 */}
          <Card className="group hover:shadow-lg transition rounded-2xl">
            <CardHeader>
              <span className="text-xs text-cyan-500 mb-2">01</span>
              <CardTitle className="text-lg font-semibold">
                Frontend Development
              </CardTitle>
              <CardDescription className="mt-2">
                Building fast, responsive interfaces using React, Next.js, and
                Tailwind with a focus on performance and UX.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* 2 */}
          <Card className="group hover:shadow-lg transition rounded-2xl">
            <CardHeader>
              <span className="text-xs text-cyan-500 mb-2">02</span>
              <CardTitle className="text-lg font-semibold">
                Full-Stack Applications
              </CardTitle>
              <CardDescription className="mt-2">
                Developing complete MERN stack applications with scalable
                architecture and clean backend logic.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* 3 */}
          <Card className="group hover:shadow-lg transition rounded-2xl">
            <CardHeader>
              <span className="text-xs text-cyan-500 mb-2">03</span>
              <CardTitle className="text-lg font-semibold">
                Performance Optimization
              </CardTitle>
              <CardDescription className="mt-2">
                Improving speed, SEO, and Core Web Vitals for better user
                experience and higher conversion rates.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* 4 */}
          <Card className="group hover:shadow-lg transition rounded-2xl">
            <CardHeader>
              <span className="text-xs text-cyan-500 mb-2">04</span>
              <CardTitle className="text-lg font-semibold">
                UI Implementation
              </CardTitle>
              <CardDescription className="mt-2">
                Converting designs into pixel-perfect, interactive interfaces
                with smooth animations and modern aesthetics.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
