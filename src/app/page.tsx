import Hero from "../app/components/HeroSection";
import About from "../app/components/About";
import TechStack from "./components/TechStack";
import Services from "../app/components/Services";
import Projects from "../app/components/Projects";
import Experience from "./components/Experiences";
import GitHubStats from "../app/components/GitHub";
import Contact from "../app/components/Contact";

export default function Home() {
  return (
    <>  
      <Hero />
      <About />
      <TechStack />
      <Services />
      <Projects />
      <Experience />
      <GitHubStats />
      <Contact />
    </>
  );
}