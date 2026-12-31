import { useRef, useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { contactLinks } from '../data/site'
import Reveal from './Reveal'
import SectionNumber from './SectionNumber'

// EmailJS credentials: the public key is meant to sit in the client bundle.
const SERVICE_ID = 'service_y48upka'
const TEMPLATE_ID = 'template_0lwajxw'
const PUBLIC_KEY = 'Ehnn57XrDAXnWcau-'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formRef.current) return

    setStatus('sending')

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY })
      setStatus('sent')
      formRef.current.reset()
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    }
  }

  const fieldClass =
    'mt-2 block w-full resize-y rounded-xl border border-line bg-bg p-[14px] text-[13px] text-ink outline-none transition duration-200 focus:border-accent focus:shadow-[0_0_0_4px_var(--accent-soft)]'

  return (
    <section id="contact" className="relative pb-[40px] pt-[70px] w800:py-[85px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%_-_48px))] grid-cols-2 items-start gap-[90px] w800:w-[min(100%_-_32px,620px)] w800:grid-cols-1 w800:gap-[45px]">
        <Reveal>
          <SectionNumber>06 / CONTACT</SectionNumber>

          <h2 className="mb-6 mt-[17px] text-[clamp(48px,5vw,70px)] font-bold leading-[0.98] tracking-[-0.05em]">
            Have an idea?
            <br />
            Let&apos;s build it
          </h2>

          <p className="max-w-[500px] text-[14px] leading-[1.8] text-muted">
            Open to junior front-end roles, internships and freelance projects. Email is the fastest
            way to reach me.
          </p>

          <div className="mt-10 grid gap-[15px]">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="flex justify-between border-b border-line pb-[13px] text-[13px]"
              >
                <span className="text-[10px] tracking-[0.14em] text-muted">{link.label}</span>
                {link.value}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-line bg-surface p-7 shadow-soft"
          >
            <label className="mb-5 block text-[11px] font-bold">
              Your name
              <input type="text" name="name" placeholder="John Doe" required className={fieldClass} />
            </label>

            <label className="mb-5 block text-[11px] font-bold">
              Your email
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                required
                className={fieldClass}
              />
            </label>

            <label className="mb-5 block text-[11px] font-bold">
              Tell me about your project
              <textarea
                name="message"
                rows={5}
                placeholder="I need a modern website..."
                required
                className={fieldClass}
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex min-h-14 w-full items-center justify-center gap-5 rounded-[13px] border-0 bg-accent px-6 text-[14px] font-bold text-white transition-[transform,box-shadow,background] duration-[250ms] hover:-translate-y-[3px] hover:shadow-[0_16px_35px_rgba(52,120,246,0.25)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message ↗'}
            </button>

            <p
              className={`mt-3 min-h-[15px] text-center text-[11px] ${
                status === 'sent'
                  ? 'text-green-700'
                  : status === 'error'
                    ? 'text-red-600'
                    : 'text-accent'
              }`}
            >
              {status === 'sent' && "Message sent successfully! I'll get back to you soon."}
              {status === 'error' &&
                'The form did not send. Please email me at mahmoud.elsayed.frontend@gmail.com.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
