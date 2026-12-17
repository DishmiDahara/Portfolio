import { motion } from 'framer-motion';
import { experience, profile } from '../data/portfolio';
import { EASE, RevealText, Tilt } from './fx';

export default function About() {
  const facts: Array<{
    k: string;
    v: string;
    s: string;
    logo?: string;
    logoAlt?: string;
  }> = [
    {
      k: 'Current Role',
      v: experience[0].role,
      s: `CEYPETCO · ${experience[0].period}`,
      logo: '/assets/ceypetco-logo.png',
      logoAlt: 'CEYPETCO logo',
    },
  ];

  return (
    <>
      <div className="gutter mb-4 flex flex-wrap items-end justify-between gap-3 md:mb-5">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-1.5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2"
          >
            <span className="h-px w-8 bg-crimson-2" />
            The Pilot
          </motion.div>
          <RevealText
            as="h2"
            text="About Me"
            className="font-display text-[clamp(2.35rem,4.8vw,4rem)] leading-[0.9] tracking-wide text-bone"
          />
        </div>
      </div>

      <div className="gutter grid items-center gap-8 lg:grid-cols-[minmax(0,4.5fr)_minmax(0,6.5fr)] lg:gap-12">
        <motion.div
          className="mx-auto w-full max-w-[400px] sm:max-w-[430px] lg:mx-0 lg:max-w-[460px]"
          initial={{ opacity: 0, scale: 0.88, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative aspect-[4/5] max-h-[72svh] w-full overflow-hidden rounded-2xl ring-1 ring-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,#5a0b1b,#14060a_60%,#07070a)]" />
              <div className="absolute inset-0 opacity-50 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_28px)]" />
              <img
                src="/assets/about-portrait.jpg"
                alt={profile.portrait.alt}
                className="absolute inset-0 z-10 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 z-20 h-1/3 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-end justify-between">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.3em] text-crimson-2">STARRING</p>
                  <p className="font-display text-2xl leading-none text-bone sm:text-3xl">{profile.displayName}</p>
                </div>
                <span className="rounded border border-white/30 px-1.5 text-[10px] font-bold text-bone">S01–S04</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <motion.p
            className="font-serif text-[clamp(1.3rem,2.1vw,1.8rem)] italic leading-[1.24] text-bone"
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            “{profile.intro}”
          </motion.p>
          <p className="mt-3 text-sm leading-relaxed text-mist">{profile.aboutLong}</p>
          <p className="mt-1.5 text-xs font-semibold tracking-wider text-smoke">{profile.fullName}</p>

          <motion.dl
            className="mt-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="group relative overflow-hidden rounded-xl border border-crimson-2/40 bg-[linear-gradient(120deg,rgba(229,19,43,0.16),rgba(14,14,19,0.96)_58%)] p-4 shadow-[0_14px_38px_-14px_rgba(229,19,43,0.42)] transition duration-300 hover:-translate-y-0.5 hover:border-crimson-2/70 hover:shadow-[0_18px_46px_-12px_rgba(229,19,43,0.55)]"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <span aria-hidden className="absolute inset-y-2.5 left-0 w-[3px] rounded-r bg-crimson-2 shadow-[0_0_12px_rgba(255,61,90,0.8)]" />
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-crimson-2/80 via-crimson-2/25 to-transparent" />
                <div className="flex items-center justify-between gap-4 pl-2">
                  <div>
                    <dt className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">
                      <span className="relative flex h-2 w-2" aria-hidden>
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson-2 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson-2" />
                      </span>
                      {f.k}
                    </dt>
                    <dd className="mt-1.5 text-base font-bold leading-snug text-white">{f.v}</dd>
                    <dd className="mt-0.5 text-xs font-medium text-bone/80">{f.s}</dd>
                  </div>
                  {f.logo && (
                    <img
                      src={f.logo}
                      alt={f.logoAlt ?? f.k}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-full object-contain ring-1 ring-crimson-2/30 shadow-[0_0_24px_rgba(229,19,43,0.28)] transition duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-5">
            <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Currently Strengthening</p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <span key={i} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                  {i}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
