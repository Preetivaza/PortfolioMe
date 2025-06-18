import Hero from "./components/Hero"
import Projects from "./components/Projects"; 
import Contact from "./components/Contact";
import About from "./components/About";
import Experiences from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills/>
      <Experiences />
      <Education/>
      <Projects />
      <Contact />
    </>
  );
}
