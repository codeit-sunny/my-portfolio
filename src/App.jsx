import { useState, useEffect } from "react";
import Welcome from "./Welcome";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/about";
import Skills from "./components/Skills";
import Projects from "./components/Project";
import Testimonials from "./components/Testimonial";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    // Automatically hide welcome screen after 3 seconds
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2000); // 3000ms = 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showWelcome ? (
        <Welcome />
      ) : (
        <>
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Testimonials />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;