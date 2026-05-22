import { Suspense, lazy } from 'react';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';

/* Lazy-load sections below the fold for performance */
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Achievements = lazy(() => import('./components/sections/Achievements'));
const Contact = lazy(() => import('./components/sections/Contact'));

/**
 * Loading fallback — subtle pulsing gradient dot.
 */
function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 animate-pulse" />
    </div>
  );
}

/**
 * App — Root component that assembles all sections within the Layout.
 */
export default function App() {
  return (
    <Layout>
      {/* Hero loads immediately (above the fold) */}
      <Hero />

      {/* Lazy-loaded sections */}
      <Suspense fallback={<SectionLoader />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Achievements />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Contact />
      </Suspense>
    </Layout>
  );
}
