import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { certifications, type Certification } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, SectionHeading } from './fx';

export default function Achievements() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [showAll, setShowAll] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useScrollLock(Boolean(selectedCert));

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedCert(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const stepScroll = (delta: number) => {
    scrollContainerRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <>
      <SectionHeading
        kicker="Verified Credentials"
        title="Certifications"
        aside={
          <div className="flex flex-wrap items-center gap-2.5">
            {!showAll && (
              <>
                <button
                  type="button"
                  onClick={() => stepScroll(-360)}
                  aria-label="Scroll certifications left"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-sm font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
                >
                  &lt;
                </button>
                <button
                  type="button"
                  onClick={() => stepScroll(360)}
                  aria-label="Scroll certifications right"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-sm font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
                >
                  &gt;
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className={`focus-ring inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                showAll
                  ? 'border-crimson-2/70 bg-crimson/20 text-bone hover:bg-crimson/30'
                  : 'border-white/20 bg-white/[0.04] text-bone hover:border-crimson-2 hover:text-crimson-2'
              }`}
            >
              {showAll ? 'Show Carousel' : `View All (${certifications.length})`}
            </button>
          </div>
        }
      />

      {showAll ? (
        <div className="gutter grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <CertCard key={c.name} cert={c} onOpen={() => setSelectedCert(c)} grid />
          ))}
        </div>
      ) : (
        <div className="gutter">
          <div ref={scrollContainerRef} className="projects-carousel-container py-3" aria-label="Certifications carousel">
            <div className="projects-carousel-track items-stretch">
              {certifications.map((c) => (
                <CertCard key={`cert1-${c.name}`} cert={c} onOpen={() => setSelectedCert(c)} />
              ))}
              {certifications.map((c) => (
                <CertCard key={`cert2-${c.name}`} cert={c} onOpen={() => setSelectedCert(c)} duplicate />
              ))}
            </div>
          </div>
        </div>
      )}

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                data-lenis-prevent
                className="fixed inset-0 z-[220] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                role="dialog"
                aria-modal="true"
                aria-label={selectedCert.name}
              >
                <motion.div
                  className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-ink-2 p-5 ring-1 ring-white/15 sm:p-7"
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
                      <h4 className="mt-1 font-display text-2xl tracking-wide text-bone sm:text-3xl">
                        {selectedCert.name}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      data-cursor="close"
                      aria-label="Close certificate"
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl bg-black/40 p-3 ring-1 ring-white/10">
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.name}
                      className="max-h-[65vh] w-auto max-w-full rounded object-contain"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {selectedCert.skills.map((s) => (
                      <span key={s} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-mist">
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function CertCard({
  cert,
  onOpen,
  duplicate = false,
  grid = false,
}: {
  cert: Certification;
  onOpen: () => void;
  duplicate?: boolean;
  grid?: boolean;
}) {
  return (
    <button
      type="button"
      data-cursor="view"
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      onClick={onOpen}
      className={`projects-carousel-card group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-2 text-left ${
        grid ? 'h-full w-full' : 'w-[80vw] shrink-0 sm:w-[320px] lg:w-[360px]'
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-black/50 p-2">
        <img
          src={cert.image}
          alt={duplicate ? '' : `${cert.name} certificate`}
          loading="lazy"
          className="projects-carousel-card-art h-full w-full rounded-md object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">
              {cert.issuer}
            </span>
            <span className="text-[10px] text-smoke">{cert.date}</span>
          </div>
          <h3 className="mt-2 text-base font-semibold leading-snug text-bone">{cert.name}</h3>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {cert.skills.slice(0, 3).map((s) => (
            <span key={s} className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-mist">
              {s}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
