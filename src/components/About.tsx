import { motion } from 'framer-motion';
import { education, experience, profile } from '../data/portfolio';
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
    {
      k: 'Education',
      v: `${education[0].shortSchool} · IT`,
      s: education[0].period,
      logo: '/assets/sliate-logo.jpg',
      logoAlt: 'SLIATE logo',
    },
    {
      k: 'Professional Focus',
      v: 'Quality Assurance & Software Development',
      s: 'Building reliable and user-friendly web applications.',
    },
    { k: 'Based in', v: profile.location, s: 'On-site Colombo' },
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
            className="font-display text-[clamp(2rem,4.2vw,3.3rem)] leading-[0.9] tracking-wide text-bone"
          />
        </div>
      </div>

      <div className="gutter grid items-center gap-6 lg:grid-cols-[minmax(0,3.8fr)_minmax(0,7.2fr)] lg:gap-10">
        <motion.div
          className="mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:mx-0 lg:max-w-[380px]"
          initial={{ opacity: 0, scale: 0.88, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative aspect-[4/5] max-h-[62svh] w-full overflow-hidden rounded-2xl ring-1 ring-white/10">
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
            className="font-serif text-[clamp(1.15rem,1.75vw,1.5rem)] italic leading-[1.28] text-bone"
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            “{profile.intro}”
          </motion.p>
          <p className="mt-2.5 text-[13px] leading-relaxed text-mist">{profile.aboutLong}</p>
          <p className="mt-1.5 text-[11px] font-semibold tracking-wider text-smoke">{profile.fullName}</p>

          <motion.dl
            className="mt-4 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="bg-ink-2 p-3.5 sm:p-4"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.26em] text-smoke">{f.k}</dt>
                    <dd className="mt-1 text-sm font-semibold leading-snug text-bone">{f.v}</dd>
                    <dd className="mt-0.5 text-[11px] text-mist">{f.s}</dd>
                  </div>
                  {f.logo && (
                    <img
                      src={f.logo}
                      alt={f.logoAlt ?? f.k}
                      loading="lazy"
                      className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-4">
            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.26em] text-smoke">Currently Strengthening</p>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.map((i) => (
                <span key={i} className="glass rounded-full px-2.5 py-1 text-[11px] font-medium text-bone">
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
