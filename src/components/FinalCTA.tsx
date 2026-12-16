import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { siGithub, siInstagram } from 'simple-icons';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SimpleLogo({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden>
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
  const [website, setWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.4em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(12px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const ctas: { label: string; href: string; cursor: string; icon: ReactNode; color: string }[] = [
    { label: 'LinkedIn', href: profile.links.linkedin, cursor: 'link', icon: <LinkedInMark />, color: '#0A66C2' },
    { label: 'GitHub', href: profile.links.github, cursor: 'link', icon: <SimpleLogo path={siGithub.path} />, color: '#f4f1ec' },
    { label: 'Instagram', href: profile.links.instagram, cursor: 'link', icon: <SimpleLogo path={siInstagram.path} />, color: '#FF0069' },
    { label: 'Email', href: `mailto:${profile.email}`, cursor: 'link', icon: <Mail size={14} />, color: '#ff3d5a' },
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (res.ok && data?.ok) {
        setSubmitted(true);
      } else {
        setErrorMsg(data?.error || 'Unable to send right now. Please try again or use your email app below.');
      }
    } catch {
      setErrorMsg('Network error while sending. Please check your connection or use your email app below.');
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setWebsite('');
    setSubmitted(false);
    setErrorMsg(null);
  };

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`)}`;

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden border-t border-white/10 pt-16 md:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_35%,rgba(229,19,43,0.14),transparent_70%)]" />
      <Particles count={28} />

      <div className="relative z-10 mx-auto max-w-4xl px-5">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-6 bg-crimson-2" />
            Contact
            <span className="h-px w-6 bg-crimson-2" />
          </div>
          <h2 className="mt-2 font-display text-4xl uppercase tracking-wide text-bone sm:text-5xl">
            Let&apos;s Build Something Together
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-mist sm:text-sm">
            Open to QA &amp; full-stack engineering collaborations, internship inquiries, or a quick hello.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr] md:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-ink-2/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-6"
          >
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-sans text-base font-bold tracking-tight text-bone sm:text-lg">Send a Message</h3>
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                Available
              </span>
            </div>

            {submitted ? (
              <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-5 text-left">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-semibold">Message Sent!</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-mist">
                  Thank you! Your message has been sent directly to{' '}
                  <span className="font-semibold text-bone">{profile.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-3 cursor-pointer rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-bone transition hover:bg-white/[0.12]"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-xs text-bone placeholder:text-smoke/60 transition focus:border-crimson-2/70 focus:bg-black/50 focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-xs text-bone placeholder:text-smoke/60 transition focus:border-crimson-2/70 focus:bg-black/50 focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project inquiry or discussion"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-xs text-bone placeholder:text-smoke/60 transition focus:border-crimson-2/70 focus:bg-black/50 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-xs text-bone placeholder:text-smoke/60 transition focus:border-crimson-2/70 focus:bg-black/50 focus:outline-none sm:text-sm"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 p-3 text-left text-xs leading-relaxed text-amber-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                      <div>
                        <p>{errorMsg}</p>
                        <a
                          href={mailtoFallback}
                          className="mt-1.5 inline-block font-semibold text-white underline underline-offset-2 hover:text-crimson-2"
                        >
                          Open Email App Instead ↗
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-crimson to-crimson-2 px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_8px_28px_rgba(229,19,43,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-ink-2/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-6"
          >
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Direct Contact</p>
              <h3 className="mt-1.5 font-display text-2xl uppercase tracking-wide text-bone">{profile.displayName}</h3>
              <p className="mt-1 text-xs leading-relaxed text-mist">{profile.role}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-smoke">
                <MapPin className="h-3 w-3 text-crimson-2" />
                {profile.location}
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Email</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-left text-xs text-mist transition hover:border-white/25 hover:text-bone"
                >
                  <span className="truncate font-medium text-bone">{profile.email}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-crimson-2">
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Connect Online</p>
              <div className="grid grid-cols-2 gap-2">
                {ctas.map((c) => (
                  <Magnetic key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                      data-cursor={c.cursor}
                      className="group flex h-9 items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/35 px-3 text-[11px] font-semibold tracking-wider text-bone transition hover:border-white/30 hover:bg-white/[0.08]"
                    >
                      <span className="flex items-center gap-2">
                        <span style={{ color: c.color }} className="flex items-center transition-transform duration-300 group-hover:scale-110">
                          {c.icon}
                        </span>
                        <span>{c.label}</span>
                      </span>
                      <span className="text-[10px] text-smoke transition group-hover:text-bone">↗</span>
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 mt-14 px-4 pb-10 text-center">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.45em] text-crimson-2">The Next Episode</p>
        <motion.h2
          className="font-display leading-[0.85] text-bone"
          style={{ fontSize: 'clamp(2.4rem, 7.5vw, 5.5rem)', letterSpacing: spacing, filter: blur, opacity }}
        >
          TO BE CONTINUED…
        </motion.h2>

        <div className="mt-7 flex flex-wrap justify-center gap-5 text-[11px] font-semibold tracking-[0.22em] text-smoke">
          <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="cursor-pointer hover:text-bone">
            ↺ WATCH AGAIN
          </button>
          <button type="button" onClick={onReplay} className="cursor-pointer hover:text-bone">
            ▶ REPLAY OPENING
          </button>
        </div>
      </div>

      <footer className="relative z-10 border-t border-white/5 px-4 py-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center">
        <div className="mb-1.5 text-sm">
          <SeriesMark />
        </div>
        <p className="text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} {profile.fullName}. A personal, streaming-inspired portfolio (not affiliated with any streaming service).
        </p>
      </footer>
    </section>
  );
}
