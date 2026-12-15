import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, ChevronDown, ChevronUp, ExternalLink, MapPin } from 'lucide-react';
import { extracurricularActivities } from '../data/portfolio';
import { PosterBackdrop } from './Poster';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Extracurricular() {
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; alt: string; title: string } | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(extracurricularActivities[0]?.id ?? null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedPhoto(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhoto]);

  return (
    <>
      <SectionHeading kicker="Beyond Academics" title="Extracurricular Activities" />

      <div className="gutter">
        <div className="max-w-3xl space-y-6">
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
                <Tilt max={3} className="h-full">
                  <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2">
                    <div className="relative overflow-hidden border-b border-white/10 px-5 py-4 sm:px-6">
                      <PosterBackdrop palette={item.palette} className="pointer-events-none" />
                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">
                            <Building2 className="h-3.5 w-3.5" />
                            {item.organization}
                          </span>
                          <span className="font-mono text-[11px] text-mist">{item.period}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl leading-tight uppercase tracking-wide text-bone sm:text-3xl">
                          {item.title}
                        </h3>
                        {item.location && (
                          <div className="mt-1 flex items-center gap-1 text-xs text-mist/90">
                            <MapPin className="h-3.5 w-3.5 text-crimson-2" />
                            {item.location}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="relative z-10 space-y-4 p-5 sm:p-6">
                      {item.images && item.images.length > 0 && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[0.75fr_1.25fr]">
                          {item.images.map((img, i) => (
                            <button
                              key={img.src}
                              type="button"
                              data-cursor="view"
                              onClick={() => setSelectedPhoto({ ...img, title: item.title })}
                              className="group relative h-44 cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black/40 text-left sm:h-48"
                            >
                              <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                                  i === 0 ? 'object-top' : 'object-center'
                                }`}
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition duration-300 group-hover:opacity-90" />
                              <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-bone ring-1 ring-white/15">
                                View Photo
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
                          Role &amp; Contribution
                        </p>
                        {item.roleBadge && (
                          <span className="mt-1.5 inline-block rounded-md border border-crimson-2/30 bg-crimson/15 px-2.5 py-0.5 text-xs font-semibold text-bone">
                            {item.roleBadge}
                          </span>
                        )}
                        <p className="mt-2 text-xs leading-relaxed text-mist sm:text-sm">{item.description}</p>
                      </div>

                      {item.outcome && (
                        <>
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25, ease: EASE }}
                                className="overflow-hidden"
                              >
                                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
                                    Key Outcome
                                  </p>
                                  <p className="mt-1.5 text-xs leading-relaxed text-mist sm:text-sm">{item.outcome}</p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : item.id)}
                            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2 text-xs font-semibold text-crimson-2 transition hover:bg-white/[0.08] hover:text-bone"
                          >
                            {isExpanded ? (
                              <>
                                Show Less <ChevronUp className="h-3.5 w-3.5" />
                              </>
                            ) : (
                              <>
                                Show More <ChevronDown className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-mist"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-crimson-2 transition hover:text-white"
                          >
                            View Profile
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            data-lenis-prevent
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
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
      </AnimatePresence>
    </>
  );
}
