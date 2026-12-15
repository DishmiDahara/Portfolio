import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { certifications, type Certification } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Achievements() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const issuers = Array.from(new Set(certifications.map((c) => c.issuer)));

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedCert(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  return (
    <>
      <SectionHeading
        kicker="Verified Credentials"
        title="Certifications"
        aside={`${certifications.length} verified · ${issuers.join(' · ')}`}
      />

      <div className="gutter grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.55, delay: Math.min(i, 6) * 0.05, ease: EASE }}
          >
            <Tilt max={5} className="h-full rounded-xl">
              <button
                type="button"
                data-cursor="view"
                onClick={() => setSelectedCert(c)}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-ink-2 text-left ring-1 ring-white/10 transition hover:ring-crimson-2/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                  <img
                    src={c.image}
                    alt={`${c.name} certificate`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">
                        {c.issuer}
                      </span>
                      <span className="text-[10px] text-smoke">{c.date}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-bone">{c.name}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.skills.slice(0, 3).map((s) => (
                      <span key={s} className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-mist">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.name}
          >
            <motion.div
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-ink-2 p-5 ring-1 ring-white/15 sm:p-7"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                  <h4 className="mt-1 font-display text-2xl tracking-wide text-bone sm:text-3xl">{selectedCert.name}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  data-cursor="close"
                  aria-label="Close certificate"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
                >
                  ✕
                </button>
              </div>
              <div className="overflow-hidden rounded-xl bg-black/40 ring-1 ring-white/10">
                <img src={selectedCert.image} alt={selectedCert.name} className="max-h-[65vh] w-full object-contain" />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((s) => (
                    <span key={s} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-mist">
                      {s}
                    </span>
                  ))}
                </div>
                {selectedCert.link && (
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink transition hover:bg-white"
                  >
                    Verify on Credly ↗
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
