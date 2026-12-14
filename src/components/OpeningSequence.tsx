import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, Magnetic } from './fx';

const TIMELINE = [
  { at: 300, beat: 1 },
  { at: 1900, beat: 2 },
  { at: 2700, beat: 3 },
  { at: 3400, beat: 4 },
  { at: 4300, beat: 5 },
  { at: 5000, beat: 6 },
];

export default function OpeningSequence({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 6 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat: b }) => window.setTimeout(() => setBeat(b), at));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-ink"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: EASE }}
      role="dialog"
      aria-label="Opening titles"
    >
      {/* Letterbox bars */}
      <motion.div className="absolute inset-x-0 top-0 z-30 h-[7vh] bg-black" initial={{ y: 0 }} animate={{ y: beat >= 6 ? '-100%' : 0 }} transition={{ duration: 1.2, ease: EASE }} />
      <motion.div className="absolute inset-x-0 bottom-0 z-30 h-[7vh] bg-black" initial={{ y: 0 }} animate={{ y: beat >= 6 ? '100%' : 0 }} transition={{ duration: 1.2, ease: EASE }} />

      {/* Crimson studio glow */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(58% 52% at 50% 48%, rgba(229,19,43,0.34), rgba(110,13,29,0.12) 45%, transparent 72%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? 1 : 0 }}
        transition={{ duration: 1.4, ease: EASE }}
      />

      {/* Crisp architectural studio background lines & streaks */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? 1 : 0 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 opacity-60 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_56px)]" />
        <div className="absolute inset-x-0 top-[26%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute inset-x-0 top-[76%] h-px bg-gradient-to-r from-transparent via-crimson-2/30 to-transparent" />
        <span className="light-streak left-[15%] top-[28%] w-[70vw]" style={{ animationDelay: '0.8s' }} />
        <span className="light-streak left-[25%] top-[62%] w-[50vw]" style={{ animationDelay: '3.2s' }} />
      </motion.div>

      {/* Studio intro card */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="font-sans text-xs font-semibold uppercase text-bone sm:text-base"
              initial={{ letterSpacing: '0.2em', opacity: 0 }}
              animate={{ letterSpacing: '0.55em', opacity: 1 }}
              transition={{ duration: 1.5, ease: EASE }}
            >
              {profile.originalLabel}
            </motion.p>
            <motion.p
              className="font-sans text-[10px] font-medium uppercase text-mist sm:text-xs"
              initial={{ letterSpacing: '0.18em', opacity: 0 }}
              animate={{ letterSpacing: '0.45em', opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.15, ease: EASE }}
            >
              {profile.originalSublabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sharp portrait centered cleanly above bottom controls */}
      <motion.div
        className="absolute inset-x-0 bottom-[16vh] z-[2] mx-auto flex h-[54vh] max-w-[820px] items-end justify-center sm:bottom-[17vh] sm:h-[58vh]"
        initial={{ opacity: 0, scale: 1.08, filter: 'blur(14px) brightness(0.4)' }}
        animate={beat >= 4 ? { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' } : {}}
        transition={{ duration: 1.4, ease: EASE }}
      >
        {/* Rim-light halo behind portrait */}
        <div
          aria-hidden
          className="absolute bottom-[6%] left-1/2 h-[82%] aspect-square -translate-x-1/2 rounded-full border border-crimson-2/25 shadow-[0_0_120px_rgba(229,19,43,0.35),inset_0_0_70px_rgba(229,19,43,0.18)]"
        />
        <img
          src={profile.portrait.src}
          srcSet={profile.portrait.srcSet}
          sizes="(max-width: 768px) 92vw, 720px"
          alt={profile.portrait.alt}
          className="relative h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)] [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
        />
      </motion.div>

      {/* Clean bottom floor scrim so tagline & PLAY never cut through the portrait */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[30vh] bg-gradient-to-t from-ink via-ink/90 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(80%_75%_at_50%_45%,transparent_45%,rgba(7,7,10,0.8)_100%)]" />

      {/* Title */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.h1
          className="font-display leading-[0.82] text-bone drop-shadow-[0_8px_40px_rgba(0,0,0,0.85)]"
          style={{ fontSize: 'clamp(4.2rem, 17vw, 13.5rem)' }}
          initial={{ opacity: 0, scale: 1.3, filter: 'blur(20px)', letterSpacing: '0.5em' }}
          animate={beat >= 2 ? { opacity: 1, scale: 1, filter: 'blur(0px)', letterSpacing: '0.04em', y: beat >= 4 ? '-32vh' : 0 } : {}}
          transition={{ duration: 1.3, ease: EASE }}
        >
          {profile.firstName}
        </motion.h1>
        <motion.p
          className="font-sans text-xs font-bold text-crimson-2 [text-shadow:0_2px_20px_rgba(0,0,0,0.95)] sm:text-base"
          initial={{ opacity: 0, letterSpacing: '1.4em' }}
          animate={beat >= 3 ? { opacity: 1, letterSpacing: '0.68em', y: beat >= 4 ? '-32vh' : 0 } : {}}
          transition={{ duration: 1.1, ease: EASE }}
        >
          {profile.seriesTag}
        </motion.p>
      </div>

      {/* Tagline + PLAY cleanly positioned on dark floor below portrait */}
      <div className="absolute inset-x-0 bottom-[5vh] z-20 flex flex-col items-center gap-4 px-4 text-center sm:bottom-[6vh] sm:gap-5">
        <motion.div
          className="flex max-w-2xl flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/90 sm:text-xs sm:tracking-[0.28em]"
          initial={{ opacity: 0, y: 14 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {profile.tagline.map((t, i) => (
            <span key={t} className="inline-flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-crimson-2" />}
              <span>{t}</span>
            </span>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.7, ease: EASE }}>
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 6 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full bg-bone px-9 py-3.5 font-sans text-sm font-bold tracking-wide text-ink shadow-[0_0_60px_rgba(229,19,43,0.45)] transition hover:bg-white sm:px-10 sm:py-4 sm:text-base"
            >
              <span className="text-base transition-transform group-hover:scale-125 sm:text-lg">▶</span> PLAY
            </button>
          </Magnetic>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="absolute right-4 top-[calc(7vh+12px)] z-40 rounded-full border border-white/20 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-mist transition hover:border-white/60 hover:text-bone"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}
