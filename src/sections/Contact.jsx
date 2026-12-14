import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'

const emailAddress = 'rahulmandal987554@gmail.com'
const phoneNumber = '+91 6205067814'

const contactDetails = [
  {
    label: 'Email',
    value: emailAddress,
    href: `mailto:${emailAddress}`,
    icon: Mail,
  },
  {
    label: 'Phone',
    value: phoneNumber,
    href: 'tel:+916205067814',
    icon: Phone,
  },
  {
    label: 'Location',
    value: 'Kolkata, West Bengal, India',
    icon: MapPin,
  },
]

function ContactDetailCard({ label, value, href, icon: Icon }) {
  const content = (
    <>
      <span className="contact-detail-icon" aria-hidden="true">
        <Icon size={18} strokeWidth={1.7} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium text-slate-500">{label}</span>
        <span className="mt-1 block break-words text-sm font-medium leading-6 text-slate-200">
          {value}
        </span>
      </span>
      {href && (
        <ArrowUpRight
          size={15}
          className="ml-auto shrink-0 text-slate-500 transition-colors group-hover:text-violet-300"
          aria-hidden="true"
        />
      )}
    </>
  )

  return (
    <div className="contact-detail-card glass-panel">
      {href ? (
        <a
          href={href}
          className="group flex min-w-0 items-center gap-3.5 rounded-2xl focus-visible:outline-2 focus-visible:outline-violet-300"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-w-0 items-center gap-3.5">{content}</div>
      )}
    </div>
  )
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-social-link"
      aria-label={`${label} (opens in a new tab)`}
    >
      {children}
      <span>{label}</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}

function Contact() {
  const reducedMotion = useReducedMotion()
  const [draftRequested, setDraftRequested] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const fullName = String(formData.get('fullName') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const subject = String(formData.get('subject') || '').trim()
    const message = String(formData.get('message') || '').trim()
    const body = `Name: ${fullName}\nEmail: ${email}\n\n${message}`
    const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl
    setDraftRequested(true)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="contact-section relative scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="contact-section-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.55 }}
        >
          <span className="contact-eyebrow">Have a question or an idea?</span>
          <h2
            id="contact-heading"
            className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl"
          >
            Get In <span className="contact-heading-accent">Touch</span>
          </h2>
          <p className="mt-4 text-sm tracking-wide text-slate-400 sm:text-base">
            Let&apos;s connect and build something amazing together.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <motion.div
            className="flex flex-col"
            initial={reducedMotion ? false : { opacity: 0, x: -18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-intro">
              <span className="contact-intro-mark" aria-hidden="true">
                <Mail size={18} />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Let&apos;s start a conversation
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-slate-400 sm:text-[15px]">
                Have a question, an idea, or an opportunity to collaborate?
                I&apos;d be glad to hear from you. Send a note using the form and
                it will open as a draft in your email app.
              </p>
            </div>

            <div className="mt-7 grid gap-3">
              {contactDetails.map((detail) => (
                <ContactDetailCard key={detail.label} {...detail} />
              ))}
            </div>

            <div className="mt-7">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Find me online
              </p>
              <div className="flex flex-wrap gap-2.5">
                <SocialLink
                  href="https://github.com/rahulmandal20"
                  label="GitHub"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-[17px]"
                  >
                    <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.15.68-3.82-1.34-3.82-1.34-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.52-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.45-2.25 1.17-3.05-.12-.29-.51-1.45.11-3.01 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.56.23 2.72.12 3.01.73.8 1.16 1.81 1.16 3.05 0 4.35-2.65 5.3-5.18 5.59.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                  </svg>
                </SocialLink>
                <SocialLink
                  href="https://www.linkedin.com/feed/"
                  label="LinkedIn"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-[17px]"
                  >
                    <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.68H9.35V8.99h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.59 0 4.26 2.36 4.26 5.43v6.32ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V8.99h3.56v11.46ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.73V1.73C24 .77 23.19 0 22.22 0Z" />
                  </svg>
                </SocialLink>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card glass-panel"
            initial={reducedMotion ? false : { opacity: 0, x: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.08 }}
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                Send me a message
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Fill in the details below to prepare an email.
              </p>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <div className="mt-1">
                <button type="submit" className="contact-submit-button">
                  Send Message
                  <Send size={16} />
                </button>
                <p className="mt-3 text-xs leading-5 text-slate-500">
                  This opens your email app with a draft. The message is not
                  sent by this website.
                </p>
              </div>
            </form>

            {draftRequested && (
              <p className="contact-draft-notice" role="status">
                Your email app should open with a pre-filled draft. Review and
                send it there. If it didn&apos;t open,{' '}
                <a href={`mailto:${emailAddress}`}>email me directly</a>.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
