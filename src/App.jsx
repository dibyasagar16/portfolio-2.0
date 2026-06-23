import { useEffect, useState } from "react";
import Lenis from "lenis";

import DotField from "./components/DotField";
import TargetCursor from "./components/TargetCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Project";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

export default function App() {
  // Loader states
  const [loading, setLoading] = useState(true);
  const [loaderFade, setLoaderFade] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setLoaderFade(true);
    }, 1500);

    const removeTimer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Scroll Indicator State
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollIndicator(window.scrollY < 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lenis Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>

      {/* Loader */}
      {loading && <Loader fadeOut={loaderFade} />}

      {/* Main Portfolio */}
      <div
        className={`
          transition-opacity
          duration-[1600ms]
          ease-out
          ${loading ? "opacity-0" : "opacity-100"}
        `}
        style={{
          width: "auto",
          height: "100vh",
          position: "relative",
          backgroundColor: "#0E0B13",
        }}
      >

        {/* Dot Background */}
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={300}
          cursorForce={0.1}
          bulgeOnly
          gradientFrom="#A855F7"
          gradientTo="#B497CF"
          glowColor="#120F17"
        />

        {/* Cursor */}
        <TargetCursor
          spinDuration={2}
          hideDefaultCursor
          parallaxOn
          hoverDuration={0.2}
        />

        {/* Navbar */}
        <header className="fixed top-0 left-0 w-full z-50">
          <Navbar />
        </header>

        {/* Hero */}
        <div className="absolute inset-0 z-10">
          <Hero />
        </div>

        {/* Scroll Indicator */}
        <div
          className={`
            absolute
            bottom-4
            left-1/2
            -translate-x-1/2
            z-20
            transition-all
            duration-700

            ${showScrollIndicator
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
            }
          `}
          style={{
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(20px)",
            backgroundColor: "rgba(15, 5, 29, 0.45)",
            boxShadow:
              "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
          }}
        >
          <div className="w-8 h-14 rounded-full border-2 border-white flex justify-center pt-2">
            <div className="w-1 h-3 rounded-full bg-white animate-bounce" />
          </div>
        </div>
        <div className="overflow-x-hidden">
          {/* Sections */}
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  );
}