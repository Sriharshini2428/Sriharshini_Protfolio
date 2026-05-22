import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { experience } from '../../data/experience';
import { slideInLeft, slideInRight, viewportConfig } from '../../animations/variants';

/**
 * Experience — Vertical timeline with alternating cards and scroll-driven line.
 */
export default function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  /* Scroll-driven timeline line growth */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Experience & Education"
      className="section-padding relative"
    >
      <div className="container-custom">
        {/* Section title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold gradient-text text-center mb-16"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Experience & Education
        </motion.h2>

        {/* Timeline container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line — centered on desktop, left on mobile */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px]">
            <div className="absolute inset-0 bg-white/[0.06] rounded-full" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-violet-500 to-cyan-400 rounded-full origin-top"
              style={{ height: prefersReducedMotion ? '100%' : lineHeight }}
            />
          </div>

          {/* Timeline items */}
          <div className="space-y-12">
            {experience.map((item, i) => {
              const isEven = i % 2 === 0;
              const Icon = item.type === 'education' ? GraduationCap : Briefcase;

              return (
                <motion.div
                  key={item.id}
                  className={`relative flex items-start gap-8 md:gap-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  variants={
                    !prefersReducedMotion
                      ? isEven
                        ? slideInLeft
                        : slideInRight
                      : undefined
                  }
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-4 h-4 rounded-full border-2 border-violet-500 bg-dark shadow-lg shadow-violet-500/30`}
                  />

                  {/* Spacer for desktop layout */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="glass-card-hover rounded-xl p-6">
                      {/* Icon */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-violet-500/20">
                          <Icon className="w-4 h-4 text-violet-400" />
                        </div>
                        <span className="text-sm text-white/40 font-mono">{item.period}</span>
                      </div>

                      {/* Role */}
                      <h3 className="text-lg font-bold text-white">{item.role}</h3>

                      {/* Company */}
                      <p className="gradient-text text-sm font-medium mt-1">{item.company}</p>

                      {/* Bullet points */}
                      <ul className="mt-4 space-y-2">
                        {item.bullets.map((bullet, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-white/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
