import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { fadeInUp, staggerContainer, viewportConfig } from '../../animations/variants';
import { skills, skillCategories } from '../../data/skills';

/**
 * SkillBar — Animated progress bar that fills to the given level.
 */
function SkillBar({ level, isInView, delay = 0 }) {
  return (
    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
        initial={{ width: 0 }}
        animate={isInView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1, delay: delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

/**
 * Skills — Category-filtered skill grid with animated progress bars.
 */
export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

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

  const currentSkills = skills[activeCategory] || [];

  /* Category gradient colors for icon placeholders */
  const categoryGradients = {
    Frontend: 'from-violet-500 to-purple-600',
    
    Tools: 'from-amber-500 to-orange-600',
    'AI/ML': 'from-green-500 to-emerald-600',
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Skills & Technologies"
      className="section-padding relative"
    >
      <div className="container-custom">
        {/* Section title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold gradient-text text-center mb-12"
          variants={!prefersReducedMotion ? fadeInUp : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          Skills & Technologies
        </motion.h2>

        {/* Category filter tabs */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  layoutId="skillTab"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Skills grid with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            variants={!prefersReducedMotion ? staggerContainer : undefined}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
          >
            {currentSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                className="glass-card-hover rounded-xl p-5 hover:-translate-y-1 transition-transform duration-300"
                variants={
                  !prefersReducedMotion
                    ? {
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            delay: i * 0.08,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }
                    : undefined
                }
              >
                {/* Skill icon placeholder */}
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${categoryGradients[activeCategory]} flex items-center justify-center mb-3`}
                >
                  <span className="text-white text-xs font-bold">
                    {skill.name.slice(0, 2).toUpperCase()}
                  </span>
                </div>

                {/* Skill name */}
                <h3 className="font-medium text-white text-sm mb-2">{skill.name}</h3>

                {/* Progress bar */}
                <SkillBar
                  level={skill.level}
                  isInView={isInView}
                  delay={i * 0.08 + 0.3}
                />

                {/* Level percentage */}
                <p className="text-xs text-white/50 font-mono mt-2">{skill.level}%</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
