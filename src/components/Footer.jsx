import { ArrowUpRight, Mail } from 'lucide-react'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const year = new Date().getFullYear()

function GithubMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-[17px]"
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.15.68-3.82-1.34-3.82-1.34-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.52-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.45-2.25 1.17-3.05-.12-.29-.51-1.45.11-3.01 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.56.23 2.72.12 3.01.73.8 1.16 1.81 1.16 3.05 0 4.35-2.65 5.3-5.18 5.59.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  )
}

function LinkedinMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-[17px]"
    >
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.68H9.35V8.99h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.59 0 4.26 2.36 4.26 5.43v6.32ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V8.99h3.56v11.46ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.73V1.73C24 .77 23.19 0 22.22 0Z" />
    </svg>
  )
}

function Footer() {
  return (
    <footer className="portfolio-footer border-t border-white/[0.07] px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.25fr_0.85fr_0.9fr] lg:gap-16 lg:py-16">
          <div className="max-w-sm">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white transition-colors hover:text-violet-200"
            >
              Rahul Mandal<span className="text-violet-400">.</span>
            </a>
            <p className="mt-2 text-sm font-medium text-slate-400">
              Web Developer
            </p>
            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
              Building modern and meaningful digital experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {navigationLinks.map(({ label, href }) => (
                <li key={label}>
                  <a className="footer-link" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              Connect
            </h2>
            <a
              href="mailto:rahulmandal987554@gmail.com"
              className="footer-contact-link mt-4"
            >
              <Mail size={16} aria-hidden="true" />
              <span>rahulmandal987554@gmail.com</span>
            </a>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href="https://github.com/rahulmandal20"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="GitHub (opens in a new tab)"
              >
                <GithubMark />
              </a>
              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn (opens in a new tab)"
              >
                <LinkedinMark />
              </a>
              <a
                href="mailto:rahulmandal987554@gmail.com"
                className="footer-social-link"
                aria-label="Email Rahul Mandal"
              >
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/[0.07] py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rahul Mandal. All rights reserved.</p>
          <a className="footer-back-home" href="#home">
            Back to home
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
