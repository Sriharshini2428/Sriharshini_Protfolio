import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  viewportConfig,
} from "../../animations/variants";
import { timeline } from "../../data/experience";

/**
 * AnimatedCounter — Counts from 0 to target value when triggered.
 */
function AnimatedCounter({ value, suffix = "", isInView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(value, 10);
    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      /* Ease out cubic */
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

/**
 * About — Bio section with profile image, stats grid, and mini timeline.
 */
export default function About() {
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
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 5, suffix: "+", label: "Projects Built" },
    { value: 1, suffix: "+", label: "Years Experience" },
    { value: 5, suffix: "", label: "Core Technologies" },
  ];

  const mv = (variants) => (prefersReducedMotion ? {} : { variants });
  const mvProps = prefersReducedMotion
    ? {}
    : { initial: "hidden", whileInView: "visible", viewport: viewportConfig };

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="section-padding relative"
    >
      <div className="container-custom">
        {/* Section title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold gradient-text text-center mb-16"
          {...mv(fadeInUp)}
          {...mvProps}
        >
          About Me
        </motion.h2>

        {/* Two-column layout */}
        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          {...mv(staggerContainer)}
          {...mvProps}
        >
          {/* LEFT — Profile + Bio */}
          <motion.div
            className="flex flex-col items-center lg:items-start gap-8"
            {...mv(fadeInUp)}
          >
            {/* Profile image placeholder */}
            {/* Profile image */}
            {/* Profile image */}
<div className="relative">
  <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-violet-500 glow-violet">
    <img
      src="/profile.jpeg"
      alt="Profile"
      className="w-full h-full object-cover object-top scale-100 rounded-full"
    />
  </div>
</div>
            {/* Bio card */}
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <p className="text-white/70 leading-relaxed text-base md:text-lg">
                I&apos;m a passionate{" "}
                <span className="gradient-text font-semibold"></span> developer
                with{" "}
                <span className="gradient-text font-semibold">1+ years</span> of
                experience building modern web applications. I specialize in{" "}
                <span className="gradient-text font-semibold">React</span>,{" "}
                <span className="gradient-text font-semibold">TypeScript</span>,
                and <span className="gradient-text font-semibold">Node.js</span>
                , creating performant and beautiful user interfaces that users
                love.
              </p>
            </div>
          </motion.div>

          {/* RIGHT — Stats grid */}
          <motion.div
            className="grid grid-cols-2 gap-4 md:gap-6 content-start"
            {...mv(fadeInUp)}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card-hover rounded-xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    isInView={isInView}
                  />
                </div>
                <p className="text-sm text-white/60 mt-2">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Mini timeline */}
      </div>
    </section>
  );
}
