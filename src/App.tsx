import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import Team from "./components/Team";
import Split from "./components/Split";
import Works from "./components/Works";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Cta from "./components/Cta";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Introduction />
      <Team />
      <Split title="Global taste, local expertise" body="Our vision is to create memories that last for a lifetime while staying relevant to cultural and current trends." />
      <Works />
      <Services />
      <Testimonials />
      <Cta />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
