import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import About from "./Component/About";
import Skills from "./Component/Skills";
import Projects from "./Component/Project";
import Contact from "./Component/Contact";
import Footer from "./Component/Footer";
import WhatsAppPopup from "./Component/whatsapp";

export default function App() {
  return (
    <div className="bg-gray-950 text-gray-200">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <WhatsAppPopup/>
      <Footer />
    </div>
  );
}
