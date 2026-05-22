import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award } from 'lucide-react';
import { achievements, achievementStats } from '../../data/achievements';
import { fadeInUp, staggerContainer, viewportConfig } from '../../animations/variants';

/**
 * CountUp — Animated counter that counts from 0 to value.
 */
function CountUp({ value, suffix = '', isInView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const end = parseInt(value, 10);
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

/**
 * Achievements — Certifications, badges, and animated stat counters.
 */
export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-label="Certifications & Recognition"
      className="section-padding relative"
    >
      <div className="container-custom">
        {/* Section title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold gradient-text text-center mb-16"
          variants={!prefersReducedMotion ? fadeInUp : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          Certifications & Recognition
        </motion.h2>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
          variants={!prefersReducedMotion ? staggerContainer : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {achievementStats.map((stat) => (
            <motion.div
              key={stat.label}
              className="glass-card rounded-xl p-8 text-center"
              variants={!prefersReducedMotion ? fadeInUp : undefined}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text">
                <CountUp value={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <p className="text-white/60 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Badge grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={!prefersReducedMotion ? staggerContainer : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {achievements.map((item) => (
            <motion.div
              key={item.id}
              className="glass-card-hover rounded-xl p-6 relative overflow-hidden group"
              variants={!prefersReducedMotion ? fadeInUp : undefined}
            >
              {/* Shine sweep on hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
              >
                <Award className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className="font-semibold text-white mt-4">{item.title}</h3>

              {/* Subtitle */}
              {item.subtitle && (
                <p className="text-white/50 text-sm">{item.subtitle}</p>
              )}

              {/* Issuer + Year */}
              <p className="text-white/40 text-xs mt-2">
                {item.issuer} · {item.year}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
