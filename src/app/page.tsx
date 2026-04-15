import Hero from "./components/Hero"
import Projects from "./components/Projects"; 
import Contact from "./components/Contact";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import CodingProfiles from "./components/CodingProfiles";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <main className="bg-[#020617]">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <CodingProfiles />
      <Experience />
      <Contact />
    </main>
  );
}
