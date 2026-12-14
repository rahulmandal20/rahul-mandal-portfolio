import { motion, useReducedMotion } from 'framer-motion'
import { BriefcaseBusiness, Code2, Mail, MapPin, UserRound } from 'lucide-react'

const personalDetails = [
  { label: 'Name', value: 'Rahul Mandal', icon: UserRound },
  { label: 'Profession', value: 'Web Developer', icon: BriefcaseBusiness },
  { label: 'Location', value: 'Kolkata, West Bengal', icon: MapPin },
  {
    label: 'Email',
    value: 'rahulmandal987554@gmail.com',
    href: 'mailto:rahulmandal987554@gmail.com',
    icon: Mail,
  },
]

const paragraphs = [
  "Hi, I'm a passionate and aspiring Full Stack Web Developer with a strong interest in building modern, responsive, and user-friendly web applications.",
  'I enjoy working on both frontend and backend development, creating attractive user interfaces, and developing functional web solutions. I am continuously learning new technologies and improving my programming and problem-solving skills through hands-on projects.',
  'I believe in writing clean code, exploring innovative ideas, and turning concepts into real-world applications. My goal is to become a skilled Full Stack Developer and build impactful digital experiences.',
  'I am always eager to learn, grow, and take on new challenges in the world of web development.',
]

function PersonalDetailCard({ label, value, href, icon: Icon, index, reducedMotion }) {
  const content = (
    <>
      <span className="about-detail-icon">
        <Icon size={18} strokeWidth={1.7} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium text-slate-500">{label}</span>
        <span className="mt-1 block break-words text-sm font-medium leading-6 text-slate-200 sm:text-[15px]">
          {value}
        </span>
      </span>
    </>
  )

  return (
    <motion.div
      className="about-detail-card glass-panel"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.08 }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
    >
      {href ? (
        <a
          href={href}
          className="flex min-w-0 items-center gap-3.5 rounded-2xl focus-visible:outline-2 focus-visible:outline-violet-300"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-w-0 items-center gap-3.5">{content}</div>
      )}
    </motion.div>
  )
}

function AboutVisual({ reducedMotion }) {
  return (
    <motion.div
      className="about-visual relative mx-auto w-full max-w-[31rem]"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="about-visual-orb about-visual-orb-purple"
        aria-hidden="true"
      />
      <div
        className="about-visual-orb about-visual-orb-blue"
        aria-hidden="true"
      />

      <div className="about-code-card glass-panel relative z-10 overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="window-dot bg-rose-400/80" />
            <span className="window-dot bg-amber-300/80" />
            <span className="window-dot bg-emerald-400/80" />
          </div>
          <span className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Code2 size={14} className="text-violet-300" />
            a little about me
          </span>
        </div>

        <div
          className="about-code-content px-5 py-7 sm:px-7 sm:py-9"
          aria-hidden="true"
        >
          <div className="about-code-mark">
            <span className="about-code-bracket">{'{'}</span>
            <Code2 size={43} strokeWidth={1.25} />
            <span className="about-code-bracket">{'}'}</span>
          </div>
          <p className="mt-6 text-center font-mono text-sm text-slate-300">
            <span className="code-purple">const</span> journey = [
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs">
            <span className="about-journey-chip">learn</span>
            <span className="text-slate-600">→</span>
            <span className="about-journey-chip about-journey-chip-purple">create</span>
            <span className="text-slate-600">→</span>
            <span className="about-journey-chip about-journey-chip-blue">grow</span>
          </div>
          <p className="mt-4 text-center font-mono text-sm text-slate-300">]</p>
          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-500">
            <span className="size-1.5 rounded-full bg-violet-300 shadow-[0_0_10px_rgb(167_139_250/60%)]" />
            Always curious. Always learning.
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function About() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-section relative scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="about-section-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.55 }}
        >
          <span className="about-eyebrow">A little introduction</span>
          <h2
            id="about-heading"
            className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl"
          >
            About <span className="about-heading-accent">Me</span>
          </h2>
          <p className="mt-4 text-sm tracking-wide text-slate-400 sm:text-base">
            Get to know me better
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <motion.div
            className="about-copy"
            initial={reducedMotion ? false : { opacity: 0, x: -18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-copy-accent" aria-hidden="true" />
            <div className="space-y-5">
              {paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-7 text-slate-400 sm:text-[15px] sm:leading-8"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <AboutVisual reducedMotion={reducedMotion} />
        </div>

        <div className="mt-14 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {personalDetails.map((detail, index) => (
            <PersonalDetailCard
              key={detail.label}
              {...detail}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
