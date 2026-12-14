import { useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail } from 'lucide-react';
import { siFacebook, siGithub, siInstagram, siTiktok } from 'simple-icons';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.6em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(16px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const ctas: { label: string; href: string; primary?: boolean; cursor: string; icon?: ReactNode; color?: string }[] = [
    {
      label: "Let's Build",
      href: `mailto:${profile.email}?subject=${encodeURIComponent('Internship Opportunity — Dishmi Dahara')}`,
      primary: true,
      cursor: 'play',
    },
    { label: 'LinkedIn', href: profile.links.linkedin, cursor: 'link', icon: <LinkedInMark />, color: '#0A66C2' },
    { label: 'GitHub', href: profile.links.github, cursor: 'link', icon: <SimpleLogo path={siGithub.path} />, color: '#f4f1ec' },
    { label: 'Facebook', href: profile.links.facebook, cursor: 'link', icon: <SimpleLogo path={siFacebook.path} />, color: '#0866FF' },
    { label: 'Instagram', href: profile.links.instagram, cursor: 'link', icon: <SimpleLogo path={siInstagram.path} />, color: '#FF0069' },
    { label: 'TikTok', href: profile.links.tiktok, cursor: 'link', icon: <SimpleLogo path={siTiktok.path} />, color: '#f4f1ec' },
    { label: 'Email', href: `mailto:${profile.email}`, cursor: 'link', icon: <Mail size={16} />, color: '#ff3d5a' },
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />
      <Particles count={36} />

      <motion.p
        className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        The Next Episode
      </motion.p>
      <motion.h2
        className="relative font-display leading-[0.85] text-bone"
        style={{ fontSize: 'clamp(3.4rem, 13vw, 12rem)', letterSpacing: spacing, filter: blur, opacity }}
      >
        TO BE CONTINUED…
      </motion.h2>

      <motion.div
        className="relative mt-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        <p className="font-sans text-2xl font-semibold tracking-[0.2em] text-bone sm:text-3xl">{profile.displayName.toUpperCase()}</p>
        <p className="mt-2 text-xs font-semibold tracking-[0.35em] text-mist sm:text-sm">{profile.role.toUpperCase()}</p>
        <button
          type="button"
          onClick={copyEmail}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-mist transition hover:border-white/30 hover:text-bone"
        >
          <span>{profile.email}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-crimson-2">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </motion.div>

      <motion.div
        className="relative mt-10 flex max-w-3xl flex-wrap justify-center gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.06, delayChildren: 0.3 }}
      >
        {ctas.map((c) => (
          <motion.div key={c.label} variants={{ hidden: { opacity: 0, y: 20, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
            <Magnetic>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                data-cursor={c.cursor}
                className={`group flex min-h-12 items-center gap-2.5 rounded-full px-6 text-sm font-bold tracking-[0.12em] transition ${
                  c.primary
                    ? 'bg-crimson text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] hover:bg-crimson-2'
                    : 'border border-white/20 bg-white/[0.03] text-bone hover:border-white/50 hover:bg-white/10'
                }`}
              >
                {c.primary && <span>▶</span>}
                {c.icon && (
                  <span style={{ color: c.color }} className="flex items-center transition-transform duration-300 group-hover:scale-110">
                    {c.icon}
                  </span>
                )}
                <span>{c.label.toUpperCase()}</span>
                {!c.primary && <span className="text-smoke transition group-hover:text-bone">↗</span>}
              </a>
            </Magnetic>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative mt-16 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
        <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="hover:text-bone">
          ↺ WATCH AGAIN
        </button>
        <button type="button" onClick={onReplay} className="hover:text-bone">
          ▶ REPLAY OPENING
        </button>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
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
