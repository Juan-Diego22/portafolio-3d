import { useCallback, useLayoutEffect, useRef } from "react";
import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";

const App = () => {
  const projectJourney = useRef(null);

  useLayoutEffect(() => {
    const navigationType = window.performance.getEntriesByType("navigation")[0]
      ?.type;

    if (navigationType !== "reload") return;

    const previousRestoration = window.history.scrollRestoration;
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    window.history.scrollRestoration = "manual";
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousScrollBehavior;

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  const registerProjectJourney = useCallback((journey) => {
    projectJourney.current = journey;
  }, []);

  const navigateToProjects = useCallback(() => {
    if (projectJourney.current) {
      projectJourney.current();
      return;
    }

    const projects = document.getElementById("projects");
    if (!projects) {
      console.error("No se encontró la sección Proyectos.");
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    projects.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        <div className='bg-primary bg-hero-night'>
          <Navbar onNavigateToProjects={navigateToProjects} />
          <Hero onRegisterProjectJourney={registerProjectJourney} />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <div className='relative z-0'>
          <Contact />
          <StarsCanvas />
        </div>
        <footer className='mx-auto max-w-7xl px-6 py-6 text-center text-xs text-secondary'>
          <p>
            Basado en el proyecto de{" "}
            <a
              href='https://www.youtube.com/@javascriptmastery'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent hover:underline'
            >
              JavaScript Mastery
            </a>
            . Modelo 3D del computador:{" "}
            <a
              href='https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent hover:underline'
            >
              Gaming Desktop PC
            </a>
            , de{" "}
            <a
              href='https://sketchfab.com/Yolala1232'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent hover:underline'
            >
              Yolala1232
            </a>
            , bajo licencia{" "}
            <a
              href='https://creativecommons.org/licenses/by/4.0/'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent hover:underline'
            >
              CC BY 4.0
            </a>
            .
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
