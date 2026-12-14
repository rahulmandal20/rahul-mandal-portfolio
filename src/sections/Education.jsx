import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Building2, GraduationCap } from 'lucide-react'

const education = [
  {
    degree: 'BACHELOR OF COMPUTER APPLICATIONS (BCA)',
    institution: 'Techno India University, West Bengal',
    session: '2023–2027',
    result: 'CGPA 7.5',
    status: 'Currently Pursuing',
    icon: GraduationCap,
    current: true,
  },
  {
    degree: 'CLASS XII (INTERMEDIATE)',
    institution: 'M.L.S.M College, Darbhanga',
    session: '2021–2023',
    result: 'Percentage 76.6%',
    icon: Building2,
  },
  {
    degree: 'CLASS X (MATRICULATION)',
    institution: 'J.M. High School, Kamtaul',
    session: '2020–2021',
    result: 'Percentage 81.6%',
    icon: BookOpen,
  },
]

function EducationCard({ item, index, reducedMotion }) {
  const Icon = item.icon

  return (
    <motion.li
      className={`education-entry${item.current ? ' education-entry-current' : ''}`}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: reducedMotion ? 0 : index * 0.12 }}
    >
      <motion.span
        className="education-timeline-dot"
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.65 }}
        whileInView={
          reducedMotion
            ? undefined
            : { opacity: 1, scale: [1, 1.12, 1] }
        }
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: reducedMotion ? 0 : 1.8,
          delay: reducedMotion ? 0 : index * 0.12,
          ease: 'easeInOut',
        }}
      >
        <span />
      </motion.span>

      <div className={`education-card glass-panel${item.current ? ' education-card-current' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="education-icon" aria-hidden="true">
            <Icon size={21} strokeWidth={1.7} />
          </div>
          {item.status && <span className="education-status">{item.status}</span>}
        </div>

        <p className="education-session">{item.session}</p>
        <h3 className="mt-2 text-base font-semibold leading-6 tracking-tight text-white sm:text-lg">
          {item.degree}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-[15px]">
          {item.institution}
        </p>

        <div className="education-result">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
            Academic result
          </span>
          <span className="text-sm font-semibold text-slate-200">{item.result}</span>
        </div>
      </div>
    </motion.li>
  )
}

function Education() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="education-section relative scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="education-section-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.55 }}
        >
          <span className="education-eyebrow">Learning, year by year</span>
          <h2
            id="education-heading"
            className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl"
          >
            My <span className="education-heading-accent">Education</span>
          </h2>
          <p className="mt-4 text-sm tracking-wide text-slate-400 sm:text-base">
            My academic journey and qualifications
          </p>
        </motion.div>

        <ol className="education-timeline">
          {education.map((item, index) => (
            <EducationCard
              key={item.degree}
              item={item}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Education
