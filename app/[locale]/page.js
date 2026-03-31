import AboutMe from "@/components/AboutMe";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CompleteMouseFollow from "@/components/MouseFollowEffect";

import Settings from "@/components/Settings";
import Skills from "@/components/Skills";

export default async function HomePage() {
  return (
    <div>
      <Header />
      <Hero />
      <AboutMe />
      <Skills />
      <Settings />
      <CompleteMouseFollow />
    </div>
  );
}
