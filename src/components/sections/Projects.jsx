import { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { projects, projectCategories } from '../../data/projects';
import {
  fadeInUp,
  staggerContainer,
  viewportConfig,
} from '../../animations/variants';
import Modal from '../ui/Modal';

/**
 * ProjectCard — Individual project card
 */
function ProjectCard({ project, onSelect }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: y * -8,
      y: x * 8,
    });
  }, []);

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className="glass-card-hover rounded-2xl overflow-hidden group max-w-[340px] mx-auto"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      layout
    >
      {/* Top gradient border */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${project.gradient}`}
      />

      {/* Project Image */}
      <div className="h-40 w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="inline-block px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs uppercase tracking-wider font-medium">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="text-lg font-bold text-white mt-3">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-white/60 text-sm mt-2 line-clamp-2">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            {/* GitHub */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            {/* Live Demo */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Details button */}
          <button
            onClick={() => onSelect(project)}
            className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium"
          >
            <Eye className="w-4 h-4" />
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Projects Section
 */
export default function Projects() {
  const prefersReducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="section-padding relative"
    >
      <div className="container-custom">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold gradient-text text-center mb-12"
          variants={!prefersReducedMotion ? fadeInUp : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          Featured Projects
        </motion.h2>

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                activeFilter === cat
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              {cat}

              {activeFilter === cat && (
                <motion.div
                  layoutId="projectFilter"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={!prefersReducedMotion ? staggerContainer : undefined}
            initial="hidden"
            animate="visible"
            exit={{
              opacity: 0,
              scale: 0.95,
              transition: { duration: 0.2 },
            }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                variants={
                  !prefersReducedMotion
                    ? {
                        hidden: {
                          opacity: 0,
                          scale: 0.9,
                        },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          transition: {
                            delay: i * 0.1,
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }
                    : undefined
                }
              >
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div>
            {/* Modal header */}
            <div
              className={`-m-6 md:-m-8 mb-6 p-8 md:p-10 bg-gradient-to-br ${selectedProject.gradient} rounded-t-2xl`}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs uppercase tracking-wider font-medium mb-3">
                {selectedProject.category}
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-white">
                {selectedProject.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-white/70 text-base leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            {/* Highlights */}
            <h4 className="text-lg font-semibold text-white mb-4">
              Technical Highlights
            </h4>

            <ul className="space-y-3 mb-8">
              {selectedProject.details.map((detail, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-white/60 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 flex-shrink-0" />
                  {detail}
                </li>
              ))}
            </ul>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white hover:bg-white/15 transition-colors font-medium"
              >
                <GithubIcon className="w-5 h-5" />
                View on GitHub
              </a>

              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl btn-shimmer text-white font-medium"
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}