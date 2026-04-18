import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CompleteMouseFollow from "@/components/MouseFollowEffect";
import Projects from "@/components/Projects";
import Settings from "@/components/Settings";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";

export default async function HomePage() {
  return (
    <div>
      <Header />
      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
      <Settings />
      <CompleteMouseFollow />
    </div>
  );
}
