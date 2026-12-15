import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { siGithub, siInstagram } from 'simple-icons';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles, SectionHeading } from './fx';
import { SeriesMark } from './Poster';

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SimpleLogo({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d={path} />
    </svg>
  );
}

export default function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.45em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(14px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const ctas: { label: string; href: string; cursor: string; icon: ReactNode; color: string }[] = [
    { label: 'LinkedIn', href: profile.links.linkedin, cursor: 'link', icon: <LinkedInMark />, color: '#0A66C2' },
    { label: 'GitHub', href: profile.links.github, cursor: 'link', icon: <SimpleLogo path={siGithub.path} />, color: '#f4f1ec' },
    { label: 'Instagram', href: profile.links.instagram, cursor: 'link', icon: <SimpleLogo path={siInstagram.path} />, color: '#FF0069' },
    { label: 'Email', href: `mailto:${profile.email}`, cursor: 'link', icon: <Mail size={16} />, color: '#ff3d5a' },
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`;
    const mailBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden border-t border-white/10 pt-20 md:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.16),transparent_70%)]" />
      <Particles count={32} />

      <SectionHeading kicker="Contact" title="Let's Build Something Together" />

      <div className="gutter relative z-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="rounded-2xl border border-white/10 bg-ink-2 p-6 shadow-2xl sm:p-8"
        >
          <h3 className="font-sans text-xl font-bold tracking-tight text-bone sm:text-2xl">Send a Message</h3>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-6 text-left">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span className="font-semibold">Email Draft Ready</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Your email app was opened with your message addressed to{' '}
                <span className="font-semibold text-bone">{profile.email}</span>. You can also copy the email address
                or connect directly via the links alongside.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-4 cursor-pointer rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-bone transition hover:bg-white/[0.12]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-smoke">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-bone placeholder:text-smoke/70 focus:border-crimson-2/70 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-smoke">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-bone placeholder:text-smoke/70 focus:border-crimson-2/70 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-smoke">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry or discussion"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-bone placeholder:text-smoke/70 focus:border-crimson-2/70 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-smoke">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-bone placeholder:text-smoke/70 focus:border-crimson-2/70 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_12px_36px_rgba(229,19,43,0.35)] transition hover:bg-crimson-2"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
          className="space-y-5 rounded-2xl border border-white/10 bg-ink-2 p-6 sm:p-8"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">Direct Contact</p>
            <h3 className="mt-2 font-display text-3xl uppercase tracking-wide text-bone">{profile.displayName}</h3>
            <p className="mt-1 text-sm text-mist">{profile.role}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-smoke">
              <MapPin className="h-3.5 w-3.5 text-crimson-2" />
              {profile.location}
            </p>
          </div>

          <div className="border-t border-white/10 pt-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Email</p>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-2 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left text-xs text-mist transition hover:border-white/25 hover:text-bone sm:text-sm"
            >
              <span className="truncate font-medium text-bone">{profile.email}</span>
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-crimson-2">
                {copied ? 'Copied!' : 'Copy'}
              </span>
            </button>
          </div>

          <div className="border-t border-white/10 pt-5">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Connect Online</p>
            <div className="flex flex-wrap gap-2.5">
              {ctas.map((c) => (
                <Magnetic key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                    data-cursor={c.cursor}
                    className="group flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-bold tracking-[0.12em] text-bone transition hover:border-white/40 hover:bg-white/10"
                  >
                    <span style={{ color: c.color }} className="flex items-center transition-transform duration-300 group-hover:scale-110">
                      {c.icon}
                    </span>
                    <span>{c.label.toUpperCase()}</span>
                    <span className="text-smoke transition group-hover:text-bone">↗</span>
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 mt-20 px-4 pb-16 text-center sm:mt-24">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2">The Next Episode</p>
        <motion.h2
          className="font-display leading-[0.85] text-bone"
          style={{ fontSize: 'clamp(2.8rem, 10vw, 8.5rem)', letterSpacing: spacing, filter: blur, opacity }}
        >
          TO BE CONTINUED…
        </motion.h2>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
          <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="cursor-pointer hover:text-bone">
            ↺ WATCH AGAIN
          </button>
          <button type="button" onClick={onReplay} className="cursor-pointer hover:text-bone">
            ▶ REPLAY OPENING
          </button>
        </div>
      </div>

      <footer className="relative z-10 border-t border-white/5 px-4 py-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="mb-2 text-base">
          <SeriesMark />
        </div>
        <p className="text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} {profile.fullName}. A personal, streaming-inspired portfolio — not affiliated with any streaming service.
        </p>
      </footer>
    </section>
  );
}
