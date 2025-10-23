import { useState, lazy, Suspense } from "react";
import Hero from "./Sections/Hero";
import Navbar from "./Sections/Navbar";

// Lazy load sections below the fold for better performance
const About = lazy(() => import("./Sections/About"));
const Projects = lazy(() => import("./Sections/Projects"));
const Clients = lazy(() => import("./Sections/Clients"));
const Experience = lazy(() => import("./Sections/Experience"));
const Contact = lazy(() => import("./Sections/Contact"));
const Footer = lazy(() => import("./Sections/Footer"));

// Loading fallback component
const SectionLoader = () => (
  <div className="flex justify-center items-center min-h-[200px]">
    <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
  </div>
);

const App = () => {
  const [language, setLanguage] = useState("en");
  const toggleLanguage = () => {
    setLanguage((prevLang) => {
      if (prevLang === "en") return "ar";
      if (prevLang === "ar") return "in";
      return "en";
    });
  };

  return (
    <main className="max-w-7xl mx-auto">
      <Navbar language={language} setLanguage={toggleLanguage} />
      <Hero language={language} />
      <Suspense fallback={<SectionLoader />}>
        <About language={language} />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Projects language={language} />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Clients language={language} />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Experience language={language} />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Contact language={language} />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Footer language={language} />
      </Suspense>
    </main>
  );
};

export default App;
