import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import emailjs from '@emailjs/browser'

type FormState = {
  name: string
  email: string
  message: string
}

const SOCIALS = [
  {
    label: 'GitHub', href: 'https://github.com/zaidyargatti',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.09.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>,
  },
  {
    label: 'LinkedIn', href: 'https://www.linkedin.com/in/zaid-yargatti-5098ab290/',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  },
]

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  })

  const [sent, setSent] = useState<boolean>(false)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  // ✅ EMAIL LOGIC ADDED (NO UI CHANGE)
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      await emailjs.send(
        'service_aw4lng5',       
        'template_qe92obj',      
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        '5-Y8k5uoofa6eO9GF'        
      )

      setSent(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 4000)

    } catch (error: unknown) {
      console.error('Email failed:', error)
        console.log('FULL ERROR:', error)
    }
  }

  return (
    <section id="contact" className="border-t border-border bg-bg-2 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-blue-500 text-xs tracking-widest uppercase mb-12">// contact</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left */}
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-5 text-white">
              Let's build something{' '}
              <span className="text-blue-500">together</span>
            </h2>
            <p className="font-body text-text-2 leading-relaxed mb-8">
              Have a project in mind? Looking for a developer to join your team?
              Or just want to say hi? My inbox is always open.
            </p>

            <a
              href="mailto:zaidyargatti1@gmail.com"
              className="inline-flex items-center gap-2 text-blue-500 font-body font-semibold
                text-base mb-8 hover:opacity-70 transition-opacity duration-200"
            >
              zaidyargatti1@gmail.com
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1.5 12.5L12.5 1.5M12.5 1.5H7M12.5 1.5V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="flex items-center justify-center w-11 h-11 rounded-lg border border-border-light
                    text-text-2 hover:text-white hover:border-blue-500 hover:bg-accent/10
                    hover:-translate-y-0.5 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {sent ? (
              <div className="flex flex-col items-center justify-center text-center gap-4
                bg-surface border border-black rounded-xl py-16 px-10 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-black border border-black
                  flex items-center justify-center text-white text-xl">
                  ✓
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Message sent!</h3>
                <p className="font-body text-text-2 text-sm">I'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Name">
                    <input
                      name="name" value={form.name} onChange={onChange}
                      placeholder="Your name" required
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      name="email" type="email" value={form.email} onChange={onChange}
                      placeholder="your@email.com" required
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field label="Message">
                  <textarea
                    name="message" value={form.message} onChange={onChange}
                    placeholder="Tell me about your project..." rows={5} required
                    className={`${inputCls} resize-none`}
                  />
                </Field>
                <button type="submit" className="self-start flex items-center gap-2 bg-blue-500 text-black font-heading font-bold text-sm px-8 py-3.5 rounded-lg hover:opacity-85 hover:-translate-y-0.5 transition-all duration-200">
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

const inputCls = `w-full bg-surface border border-border-light rounded-lg text-white font-body text-sm
  px-4 py-3 outline-none placeholder:text-text-3
  focus:border-blue-500 focus:bg-surface-2 transition-all duration-200`

type FieldProps = {
  label: string
  children: ReactNode
}

function Field({ label, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-[11px] uppercase tracking-widest text-text-3">{label}</label>
      {children}
    </div>
  )
}