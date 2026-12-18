import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { viewerProfiles, type ProfileId } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE } from './fx';

export function ProfileAvatar({ id: _id, size = 'lg' }: { id: ProfileId; size?: 'sm' | 'lg' }) {
  const box = size === 'lg' ? 'h-44 w-44 sm:h-56 sm:w-56 md:h-60 md:w-60 rounded-2xl' : 'h-8 w-8 rounded-md';
  const src = size === 'lg' ? '/assets/portrait-720.webp' : '/assets/portrait-420.webp';
  return (
    <span
      className={`relative block overflow-hidden ${box}`}
      style={{ background: 'radial-gradient(circle at 50% 34%, #8e1229 0%, #3d0713 56%, #0f0408 100%)' }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_22px)]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,61,90,0.22),transparent_65%)]"
      />
      <img
        src={src}
        alt=""
        style={{ left: '50%', transform: 'translateX(-52.7%)' }}
        className={`pointer-events-none absolute max-w-none select-none object-top ${size === 'lg' ? 'top-[4%] w-[112%]' : 'top-[3%] w-[112%]'}`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
      />
    </span>
  );
}

export default function ProfileSelector({ onPick }: { onPick: (id: ProfileId) => void }) {
  const reduced = useReducedMotionPref();
  const mainProfile = viewerProfiles[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onPick('dishmi');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPick]);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-y-auto bg-ink px-5 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)' }}
      transition={{ duration: 0.7, ease: EASE }}
      role="dialog"
      aria-label="Enter Dishmi's portfolio"
    >
      {/* Ambient pulsing spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,19,43,0.28)_0%,rgba(229,19,43,0.08)_42%,transparent_72%)] blur-2xl"
        animate={reduced ? undefined : { scale: [1, 1.09, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_50%_at_50%_0%,rgba(229,19,43,0.16),transparent_70%)]" />

      <motion.div
        className="relative flex flex-col items-center"
        initial={reduced ? false : { opacity: 0, y: 28, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <motion.button
          type="button"
          onClick={() => onPick(mainProfile.id)}
          data-cursor="play"
          whileHover={reduced ? undefined : { y: -6, scale: 1.02 }}
          whileTap={reduced ? undefined : { scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="focus-ring group relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl border border-crimson-2/40 bg-[linear-gradient(155deg,rgba(229,19,43,0.16),rgba(14,14,19,0.92)_60%)] px-10 py-9 text-center shadow-[0_28px_90px_-18px_rgba(229,19,43,0.5)] backdrop-blur-md transition-colors duration-300 hover:border-crimson-2/80 hover:shadow-[0_34px_110px_-16px_rgba(229,19,43,0.68)] sm:px-14 sm:py-11"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2 to-transparent opacity-80"
          />

          <div className="relative">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-crimson/25 blur-xl"
              animate={reduced ? undefined : { opacity: [0.45, 0.85, 0.45], scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="relative block rounded-2xl ring-2 ring-crimson-2/60 shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition duration-300 group-hover:ring-bone">
              <ProfileAvatar id={mainProfile.id} />
              <span className="absolute -right-2.5 -top-2.5 flex items-center gap-1.5 rounded-full bg-crimson px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-white shadow-[0_0_20px_rgba(229,19,43,0.85)]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                MAIN
              </span>
            </span>
          </div>

          <div className="relative space-y-1.5">
            <span className="block font-display text-4xl tracking-wider text-bone transition group-hover:text-white sm:text-5xl md:text-6xl">
              {mainProfile.name}
            </span>
            <span className="block text-sm font-medium text-mist sm:text-base">{mainProfile.blurb}</span>
          </div>

          <span className="relative mt-1 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-bone transition duration-300 group-hover:border-crimson-2 group-hover:bg-crimson group-hover:text-white">
            <span>▶</span> Enter Portfolio
          </span>
        </motion.button>

        <motion.div
          className="relative mt-9 flex flex-col items-center gap-3 text-center"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
        >
          <span aria-hidden className="h-px w-16 bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
          <p className="max-w-lg font-serif text-lg italic leading-relaxed text-bone/90 sm:text-xl md:text-2xl">
            Every journey has a story. This is mine - one chapter at a time.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
