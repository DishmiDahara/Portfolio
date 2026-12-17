import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Calendar, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { extracurricularActivities } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Extracurricular() {
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; alt: string; title: string } | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useScrollLock(Boolean(selectedPhoto));

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedPhoto(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhoto]);

  return (
    <>
      <SectionHeading kicker="Beyond Academics" title="Extracurricular Activities" />

      <div className="gutter grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {extracurricularActivities.map((item, idx) => {
          const isExpanded = expandedId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={3.5} className="h-full">
                <article className="flex flex-col rounded-2xl border border-white/10 bg-ink-2 p-5 shadow-2xl">
                  {item.images && item.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-[2px] overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
                      {item.images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          data-cursor="view"
                          onClick={() => setSelectedPhoto({ ...img, title: item.title })}
                          className="group relative h-48 w-full cursor-pointer overflow-hidden bg-black/50 text-left focus:outline-none"
                          aria-label={`View photo: ${img.alt}`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                              i === 0 ? 'object-top' : 'object-center'
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-black/25 opacity-0 transition duration-300 group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-crimson-2/30 bg-crimson/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-crimson-2">
                      Industry Exposure Visit
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-mist">
                      <Calendar className="h-3.5 w-3.5 text-smoke" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-sans text-xl font-bold leading-snug tracking-tight text-bone">
                    {item.title}
                  </h3>

                  <div className="mt-2.5 space-y-1.5 text-xs text-mist">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-crimson-2" />
                      <span>{item.organization}</span>
                    </div>
                    {item.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-crimson-2" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-crimson-2/25 bg-crimson/12 py-2.5 text-xs font-semibold text-crimson-2 transition hover:bg-crimson/20 hover:text-bone"
                  >
                    {isExpanded ? (
                      <>
                        Show Less <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        See More Details <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 border-t border-dashed border-white/10 pt-4">
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-bone">
                              Role &amp; Contribution:
                            </p>
                            {item.roleBadge && (
                              <span className="mt-2 inline-block rounded-md border border-crimson-2/30 bg-crimson/15 px-2.5 py-1 text-[11px] font-semibold text-crimson-2">
                                {item.roleBadge}
                              </span>
                            )}
                            <p className="mt-2 text-xs leading-relaxed text-mist">{item.description}</p>
                          </div>

                          {item.outcome && (
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">
                                Key Outcome:
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-mist">{item.outcome}</p>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-mist"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Tilt>
            </motion.div>
          );
        })}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedPhoto && (
              <motion.div
                data-lenis-prevent
                className="fixed inset-0 z-[220] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPhoto(null)}
                role="dialog"
                aria-modal="true"
                aria-label={selectedPhoto.alt}
              >
                <motion.div
                  className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ink-2 p-5 ring-1 ring-white/15 sm:p-7"
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Extracurricular Activity</p>
                      <h4 className="mt-1 font-display text-2xl tracking-wide text-bone sm:text-3xl">{selectedPhoto.title}</h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(null)}
                      data-cursor="close"
                      aria-label="Close photo"
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="overflow-hidden rounded-xl bg-black/40 ring-1 ring-white/10">
                    <img src={selectedPhoto.src} alt={selectedPhoto.alt} className="max-h-[75vh] w-full object-contain" />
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
