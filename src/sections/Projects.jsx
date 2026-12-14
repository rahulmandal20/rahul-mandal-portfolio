import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Braces, ExternalLink, FolderOpen } from 'lucide-react'
import projects from '../data/projects.js'

function GitHubMark({ size = 16 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.15.68-3.82-1.34-3.82-1.34-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.52-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.45-2.25 1.17-3.05-.12-.29-.51-1.45.11-3.01 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.56.23 2.72.12 3.01.73.8 1.16 1.81 1.16 3.05 0 4.35-2.65 5.3-5.18 5.59.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  )
}

export function ProjectCard({ project, index = 0 }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.article
      className="project-card glass-panel group"
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reducedMotion ? 0 : (index % 3) * 0.1 }}
    >
      <div className="project-image-frame">
        {project.image ? (
          <motion.img
            src={project.image}
            alt={project.imageAlt || `${project.title} screenshot`}
            className="project-image"
            loading="lazy"
            decoding="async"
            whileHover={reducedMotion ? undefined : { scale: 1.045 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        ) : (
          <div className="project-image-placeholder" aria-hidden="true">
            <Braces size={34} strokeWidth={1.4} />
          </div>
        )}
        <div className="project-image-shade" aria-hidden="true" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          {project.description}
        </p>

        {project.technologies?.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.technologies.map((technology) => (
              <li key={technology} className="project-tech-tag">
                {technology}
              </li>
            ))}
          </ul>
        )}

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {project.githubUrl && (
              <a
                className="project-action"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubMark />
                GitHub
                <ArrowUpRight size={14} />
              </a>
            )}
            {project.liveUrl && (
              <a
                className="project-action project-action-live"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

function ProjectsEmptyState({ reducedMotion }) {
  return (
    <motion.div
      className="projects-empty glass-panel"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
    >
      <div className="projects-empty-art" aria-hidden="true">
        <div
          className="projects-empty-orbit projects-empty-orbit-outer"
        />
        <div
          className="projects-empty-orbit projects-empty-orbit-inner"
        />
        <div className="projects-empty-icon">
          <FolderOpen size={35} strokeWidth={1.4} />
        </div>
      </div>

      <div className="projects-empty-copy">
        <span className="projects-empty-kicker">The portfolio is growing</span>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Projects Coming Soon
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
          Project details will appear here once they&apos;re ready to share.
        </p>
      </div>
    </motion.div>
  )
}

function Projects() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="projects-section relative scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="projects-section-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.55 }}
        >
          <span className="projects-eyebrow">Selected work</span>
          <h2
            id="projects-heading"
            className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl"
          >
            My <span className="projects-heading-accent">Projects</span>
          </h2>
          <p className="mt-4 text-sm tracking-wide text-slate-400 sm:text-base">
            Some things I&apos;ve built and worked on
          </p>
        </motion.div>

        {projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : (
          <ProjectsEmptyState reducedMotion={reducedMotion} />
        )}
      </div>
    </section>
  )
}

export default Projects
