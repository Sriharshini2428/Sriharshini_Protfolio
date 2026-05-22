import { motion, useReducedMotion } from 'framer-motion';
import { Mail, ChevronDown, Download, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/BrandIcons';
import ParticleField from '../ui/ParticleField';
import TypeWriter from '../ui/TypeWriter';
import { PERSONAL, SOCIAL_LINKS } from '../../utils/constants';
import { fadeInUp, staggerContainer } from '../../animations/variants';

/**
 * Hero — Full-screen landing section with cinematic load sequence,
 * particle background, floating orbs, typewriter role, and CTAs.
 */
export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const socials = [
    { icon: GithubIcon, href: SOCIAL_LINKS.github, label: 'GitHub', color: 'hover:text-white' },
    { icon: LinkedinIcon, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email', color: 'hover:text-violet-400' },
  ];

  /* Animation wrapper — respects reduced motion preference */
  const anim = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Background layers ── */}

      {/* Particle canvas */}
      <div className="absolute inset-0 z-0">
        <ParticleField />
      </div>

      {/* Animated grid */}
      <div className="absolute inset-0 z-0 bg-grid animate-grid-fade" aria-hidden="true" />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-violet-600/20 blur-[120px] animate-float"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-cyan-500/20 blur-[100px] animate-float-delayed"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px] animate-float-slow"
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 container-custom px-4 sm:px-6 lg:px-8 text-center">
        {/* Available for Hire badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-8"
          {...anim(0)}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
          <span className="text-green-400 text-sm font-medium">Available for Hire</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold gradient-text leading-tight tracking-tight"
          {...anim(0.2)}
        >
          {PERSONAL.name}
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          className="mt-6 text-xl sm:text-2xl md:text-3xl font-mono text-violet-300/80"
          {...anim(0.6)}
        >
          <TypeWriter words={PERSONAL.roles} speed={80} deleteSpeed={40} pauseTime={2000} />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="mt-6 text-lg md:text-xl text-white/50 max-w-2xl mx-auto text-balance"
          {...anim(0.9)}
        >
          {PERSONAL.tagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          {...anim(1.1)}
        >
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, '#projects')}
            className="btn-shimmer px-8 py-4 rounded-full text-white font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-violet-500/25 transition-shadow"
          >
            View My Work
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL.resumeUrl}
            className="btn-ghost px-8 py-4 rounded-full text-white font-semibold inline-flex items-center gap-2"
            download
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-6"
          variants={!prefersReducedMotion ? staggerContainer : undefined}
          initial="hidden"
          animate="visible"
        >
          {socials.map(({ icon: Icon, href, label, color }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-white/40 ${color} transition-all duration-200 hover:scale-125`}
              aria-label={label}
              variants={
                !prefersReducedMotion
                  ? {
                      hidden: { opacity: 0, y: 20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { delay: 1.3 + i * 0.1, type: 'spring', stiffness: 200 },
                      },
                    }
                  : undefined
              }
            >
              <Icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={!prefersReducedMotion ? { y: [0, 10, 0] } : undefined}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-6 h-6 text-white/30" />
      </motion.div>
    </section>
  );
}
