import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Braces,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'

const roles = [
  'Full Stack Developer',
  'React Developer',
  'MERN Stack Enthusiast',
]

const codeLines = [
  { number: '01', parts: [{ text: 'const ', color: 'code-purple' }, { text: 'developer', color: 'code-blue' }, { text: ' = {', color: 'code-muted' }] },
  { number: '02', parts: [{ text: '  name: ', color: 'code-purple' }, { text: '"Rahul Mandal"', color: 'code-green' }, { text: ',', color: 'code-muted' }] },
  { number: '03', parts: [{ text: '  title: ', color: 'code-purple' }, { text: '"Web Developer"', color: 'code-green' }, { text: ',', color: 'code-muted' }] },
  { number: '04', parts: [{ text: '  location: ', color: 'code-purple' }, { text: '"Kolkata, India"', color: 'code-green' }, { text: ',', color: 'code-muted' }] },
  { number: '05', parts: [{ text: '  build: ', color: 'code-purple' }, { text: '() ', color: 'code-yellow' }, { text: '=> ', color: 'code-blue' }, { text: '"ideas into reality"', color: 'code-green' }] },
  { number: '06', parts: [{ text: '}', color: 'code-muted' }] },
]

function useTypingText(reducedMotion) {
  const [wordIndex, setWordIndex] = useState(0)
  const [characterCount, setCharacterCount] = useState(
    reducedMotion ? roles[0].length : 0,
  )
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion) return undefined

    const currentWord = roles[wordIndex]
    let delay = deleting ? 45 : 85

    if (!deleting && characterCount === currentWord.length) {
      delay = 1400
    } else if (deleting && characterCount === 0) {
      delay = 350
    }

    const timeout = window.setTimeout(() => {
      if (!deleting && characterCount === currentWord.length) {
        setDeleting(true)
      } else if (deleting && characterCount === 0) {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % roles.length)
      } else {
        setCharacterCount((count) => count + (deleting ? -1 : 1))
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [characterCount, deleting, reducedMotion, wordIndex])

  return roles[wordIndex].slice(0, characterCount)
}

function CodeIllustration({ reducedMotion }) {
  return (
    <div className="hero-visual relative mx-auto flex w-full max-w-[34rem] items-center justify-center">
      <motion.div
        className="hero-orbit hero-orbit-outer"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
      >
        <span className="orbit-dot orbit-dot-purple" />
      </motion.div>
      <div
        className="hero-orbit hero-orbit-inner"
        aria-hidden="true"
      >
        <span className="orbit-dot orbit-dot-blue" />
      </div>

      <motion.div
        className="code-window glass-panel relative z-10 w-full overflow-hidden rounded-2xl sm:rounded-3xl"
        initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5 sm:py-4">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="window-dot bg-rose-400/80" />
            <span className="window-dot bg-amber-300/80" />
            <span className="window-dot bg-emerald-400/80" />
          </div>
          <span className="flex items-center gap-2 text-[11px] tracking-wide text-slate-500 sm:text-xs">
            <Braces size={13} className="text-violet-300" />
            developer.js
          </span>
        </div>

        <div className="space-y-2.5 px-3 py-5 font-mono text-[10px] leading-relaxed sm:space-y-3 sm:px-6 sm:py-7 sm:text-xs md:text-[13px]">
          {codeLines.map(({ number, parts }, index) => (
            <motion.div
              key={number}
              className="flex gap-3 sm:gap-5"
              initial={reducedMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.55 + index * 0.1 }}
            >
              <span className="select-none text-slate-600">{number}</span>
              <code className="whitespace-pre">
                {parts.map(({ text, color }, partIndex) => (
                  <span key={`${number}-${partIndex}`} className={color}>
                    {text}
                  </span>
                ))}
              </code>
            </motion.div>
          ))}
          <motion.div
            className="flex gap-3 pt-1 sm:gap-5"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.25 }}
            aria-hidden="true"
          >
            <span className="select-none text-slate-600">07</span>
            <span className="typing-cursor" />
          </motion.div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-3 sm:px-5">
          <span className="flex items-center gap-2 text-[10px] text-slate-500 sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgb(52_211_153/60%)]" />
            Building with purpose
          </span>
          <span className="font-mono text-[10px] text-slate-600 sm:text-[11px]">
            IND · IN
          </span>
        </div>
      </motion.div>

      <motion.div
        className="floating-badge floating-badge-top glass-panel"
        animate={reducedMotion ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sparkles size={15} className="text-violet-300" />
        <span>Ideas in motion</span>
      </motion.div>
      <motion.div
        className="floating-badge floating-badge-bottom glass-panel"
      >
        <Braces size={15} className="text-sky-300" />
        <span>Made for the web</span>
      </motion.div>
    </div>
  )
}

function Hero() {
  const reducedMotion = useReducedMotion()
  const typedRole = useTypingText(reducedMotion)
  const [resumeNotice, setResumeNotice] = useState(false)

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero-section relative mx-auto grid min-h-[calc(100svh-5.5rem)] w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-12 lg:py-16 xl:px-16"
    >
      <div className="relative z-10 max-w-2xl">
        <motion.div
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3.5 py-2 text-xs font-medium tracking-wide text-violet-100/85 sm:text-sm"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="size-1.5 rounded-full bg-violet-300 shadow-[0_0_12px_rgb(196_181_253/80%)]" />
          Hello, I&apos;m
        </motion.div>

        <motion.h1
          id="hero-title"
          className="text-5xl font-semibold leading-[1.06] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl xl:text-[5.25rem]"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
        >
          Rahul Mandal
        </motion.h1>

        <motion.p
          className="mt-4 text-xl font-medium tracking-tight text-slate-300 sm:text-2xl"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
        >
          Web Developer
        </motion.p>

        <motion.div
          className="mt-3 flex min-h-8 items-center gap-2 text-base font-medium text-transparent sm:text-lg"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          aria-label={`Also: ${roles.join(', ')}`}
        >
          <span aria-hidden="true" className="bg-gradient-to-r from-violet-300 via-purple-300 to-sky-300 bg-clip-text">
            {typedRole}
          </span>
          <AnimatePresence>
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="typing-cursor typing-cursor-heading"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        <motion.p
          className="mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
        >
          I build thoughtful web experiences, bringing ideas to life with
          creativity, care, and a love for the details.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52 }}
        >
          <a href="#projects" className="button-primary group">
            View My Work
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <button
            type="button"
            className="button-secondary"
            aria-describedby={resumeNotice ? 'resume-notice' : undefined}
            onClick={() => setResumeNotice(true)}
          >
            <Download size={16} />
            Download Resume
          </button>
        </motion.div>

        <AnimatePresence>
          {resumeNotice && (
            <motion.p
              id="resume-notice"
              role="status"
              className="mt-3 text-sm text-slate-400"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
            >
              Resume coming soon.
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-400 sm:mt-10"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.62 }}
        >
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} className="text-violet-300" />
            Kolkata, West Bengal, India
          </span>
          <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <a
              className="social-link"
              href="https://github.com/rahulmandal20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rahul Mandal on GitHub (opens in a new tab)"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-[17px]"
              >
                <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.15.68-3.82-1.34-3.82-1.34-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.52-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.45-2.25 1.17-3.05-.12-.29-.51-1.45.11-3.01 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.56.23 2.72.12 3.01.73.8 1.16 1.81 1.16 3.05 0 4.35-2.65 5.3-5.18 5.59.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
              </svg>
            </a>
            <a
              className="social-link"
              href="https://www.linkedin.com/feed/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-[17px]"
              >
                <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.68H9.35V8.99h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.59 0 4.26 2.36 4.26 5.43v6.32ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V8.99h3.56v11.46ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.73V1.73C24 .77 23.19 0 22.22 0Z" />
              </svg>
            </a>
            <a
              className="social-link"
              href="mailto:rahulmandal987554@gmail.com"
              aria-label="Email Rahul Mandal"
            >
              <Mail size={17} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative z-10"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.22 }}
      >
        <CodeIllustration reducedMotion={reducedMotion} />
      </motion.div>

      <motion.a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-slate-300 lg:flex"
        animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Scroll to explore
        <ArrowDown size={13} />
      </motion.a>
    </section>
  )
}

export default Hero
