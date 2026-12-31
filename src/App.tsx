import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import Team from "./components/Team";
import Stats from "./components/Stats";
import Vision from "./components/Vision";
import Tailored from "./components/Tailored";
import Works from "./components/Works";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Cta from "./components/Cta";
import Blog from "./components/Blog";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Navbar />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Introduction />
        <Team />
        <Stats />
        <Vision />
        <Tailored />
        <Works />
        <Services />
        <Testimonials />
        <Cta />
        <Blog />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}