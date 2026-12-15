import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { extracurricularActivities } from '../data/portfolio';
import { PosterBackdrop } from './Poster';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Extracurricular() {
  return (
    <>
      <SectionHeading kicker="Beyond Academics" title="Extracurricular Activities" />

      <div className="gutter grid gap-6 md:grid-cols-2">
          {extracurricularActivities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={4} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2">
                  <PosterBackdrop palette={item.palette} className="border-b border-white/10 px-6 py-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
                        <Sparkles className="h-3.5 w-3.5" />
                        {item.organization}
                      </span>
                      <span className="font-mono text-xs text-mist">{item.period}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-bone md:text-3xl">
                      {item.title}
                    </h3>
                  </PosterBackdrop>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <p className="text-sm leading-relaxed text-mist">{item.description}</p>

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
          ))}
        </div>
    </>
  );
}
