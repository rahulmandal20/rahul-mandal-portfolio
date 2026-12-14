import { motion, useReducedMotion } from 'framer-motion'
import {
  Atom,
  Binary,
  Blocks,
  Braces,
  BrainCircuit,
  ChartNoAxesCombined,
  CircuitBoard,
  Code2,
  Database,
  FileCode,
  GitFork,
  GitGraph,
  Handshake,
  Lightbulb,
} from 'lucide-react'

const skillGroups = [
  {
    name: 'Frontend Development',
    icon: Code2,
    skills: [
      { name: 'HTML', icon: FileCode },
      { name: 'CSS', icon: Code2 },
      { name: 'JavaScript', icon: Braces },
      { name: 'React.js', icon: Atom },
    ],
  },
  {
    name: 'Backend Development',
    icon: CircuitBoard,
    skills: [
      { name: 'Node.js', icon: CircuitBoard },
      { name: 'Express.js', icon: Blocks },
    ],
  },
  {
    name: 'Database',
    icon: Database,
    skills: [
      { name: 'MongoDB', icon: Database },
      { name: 'SQL', icon: Binary },
    ],
  },
  {
    name: 'Programming & Tools',
    icon: Braces,
    skills: [
      { name: 'C++', icon: Code2 },
      { name: 'Basic Data Structures and Algorithms (DSA)', icon: BrainCircuit },
      { name: 'Git', icon: GitFork },
      { name: 'GitHub', icon: GitGraph },
      { name: 'Data Visualization', icon: ChartNoAxesCombined },
    ],
  },
  {
    name: 'Soft Skills',
    icon: Handshake,
    skills: [
      { name: 'Communication', icon: Handshake },
      { name: 'Problem Solving', icon: Lightbulb },
    ],
  },
]

function SkillCard({ skill, index, reducedMotion }) {
  const Icon = skill.icon

  return (
    <motion.div
      className="skill-card group"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.38, delay: reducedMotion ? 0 : index * 0.055 }}
    >
      <span className="skill-icon" aria-hidden="true">
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <span className="skill-name">{skill.name}</span>
    </motion.div>
  )
}

function SkillCategory({ category, index, reducedMotion }) {
  const Icon = category.icon

  return (
    <motion.article
      className="skill-category glass-panel"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: reducedMotion ? 0 : (index % 2) * 0.08 }}
    >
      <div className="skill-category-heading">
        <span className="skill-category-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.8} />
        </span>
        <h3 className="text-sm font-semibold tracking-wide text-slate-100 sm:text-base">
          {category.name}
        </h3>
        <span className="skill-category-rule" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {category.skills.map((skill, skillIndex) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            index={skillIndex}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </motion.article>
  )
}

function Skills() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="skills-section relative scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="skills-section-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.55 }}
        >
          <span className="skills-eyebrow">What I work with</span>
          <h2
            id="skills-heading"
            className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl"
          >
            My <span className="skills-heading-accent">Skills</span>
          </h2>
          <p className="mt-4 text-sm tracking-wide text-slate-400 sm:text-base">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-6">
          {skillGroups.map((category, index) => (
            <div
              key={category.name}
              className="xl:col-span-3"
            >
              <SkillCategory
                category={category}
                index={index}
                reducedMotion={reducedMotion}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
