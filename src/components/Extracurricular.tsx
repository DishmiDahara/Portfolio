import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { extracurricularActivities } from '../data/portfolio';
import { PosterBackdrop } from './Poster';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Extracurricular() {
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; alt: string; title: string } | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedPhoto(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhoto]);

  return (
    <>
      <SectionHeading kicker="Beyond Academics" title="Extracurricular Activities" />

      <div className="gutter grid gap-6 md:grid-cols-2">
        {extracurricularActivities.map((item, idx) => {
          const hasGallery = Boolean(item.images && item.images.length > 0);
          return (
            <motion.div
              key={item.id}
              className={hasGallery ? 'md:col-span-2' : ''}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={hasGallery ? 2.5 : 4} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2">
                  <PosterBackdrop palette={item.palette} className="border-b border-white/10 px-6 py-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
                        <span className="inline-flex items-center gap-1.5">
                          {hasGallery ? <Building2 className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                          {item.organization}
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1 text-mist/90">
                            <MapPin className="h-3 w-3 text-crimson-2" />
                            {item.location}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-mist">{item.period}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-2xl uppercase tracking-wide text-bone md:text-3xl">
                        {item.title}
                      </h3>
                      {item.roleBadge && (
                        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-semibold text-bone">
                          {item.roleBadge}
                        </span>
                      )}
                    </div>
                  </PosterBackdrop>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className={hasGallery ? 'grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-center' : ''}>
                      <div className="space-y-4">
                        <div className={item.outcome ? 'rounded-xl border border-white/10 bg-white/[0.03] p-4' : ''}>
                          {item.outcome && (
                            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">
                              Role &amp; Contribution
                            </p>
                          )}
                          <p className="text-sm leading-relaxed text-mist">{item.description}</p>
                        </div>

                        {item.outcome && (
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">
                              Key Outcome
                            </p>
                            <p className="text-sm leading-relaxed text-mist">{item.outcome}</p>
                          </div>
                        )}
                      </div>

                      {item.images && item.images.length > 0 && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[0.82fr_1.18fr]">
                          {item.images.map((img, i) => (
                            <button
                              key={img.src}
                              type="button"
                              data-cursor="view"
                              onClick={() => setSelectedPhoto({ ...img, title: item.title })}
                              className="group relative h-60 overflow-hidden rounded-xl border border-white/10 bg-black/40 text-left sm:h-64"
                            >
                              <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                                  i === 0 ? 'object-top' : 'object-center'
                                }`}
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                              <span className="pointer-events-none absolute bottom-2.5 right-3 rounded bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-bone opacity-0 transition duration-300 group-hover:opacity-100">
                                View
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-mist"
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
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-crimson-2 transition hover:text-white"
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

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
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
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
                >
                  ✕
                </button>
              </div>
              <div className="overflow-hidden rounded-xl bg-black/40 ring-1 ring-white/10">
                <img src={selectedPhoto.src} alt={selectedPhoto.alt} className="max-h-[72vh] w-full object-contain" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
