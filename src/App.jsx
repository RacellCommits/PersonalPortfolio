import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ToastProvider } from "./components/Toast";

/**
 * Single-page portfolio shell.
 *
 * → All copy, projects, skills and certificates live in `src/data/portfolio.js`.
 * → Design tokens (colours, fonts, glass recipe) live in `src/index.css`.
 */
export default function App() {
  return (
    <ToastProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Background />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </ToastProvider>
  );
}
