import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Certificates  from "./sections/Certificates";
import Experience from "./sections/Experience";
import Leadership from "./sections/Leadership";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Education/>
      <Experience />
      <Projects />
      <Certificates />
      <Leadership />
      <Contact />
    </main>
  );
}
