import { motion } from 'framer-motion';
import { Calendar, Globe, Layers } from 'lucide-react';
import { education } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Education() {
  return (
    <>
      <SectionHeading kicker="Academic Background" title="Education & Qualifications" />

      <div className="gutter grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {education.map((edu, idx) => {
          const isCompleted = edu.score === 'Completed';
          return (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={3} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-ink-2 p-5 shadow-xl transition hover:border-white/20">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <img
                        src={edu.logo}
                        alt={`${edu.school} logo`}
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain p-1 shadow-md ring-1 ring-white/20"
                      />
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                          isCompleted
                            ? 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                            : 'border border-crimson-2/30 bg-crimson/15 text-crimson-2'
                        }`}
                      >
                        {edu.score}
                      </span>
                    </div>

                    <h3 className="mt-4 font-sans text-base font-bold leading-snug text-bone sm:text-lg">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-mist sm:text-sm">{edu.school}</p>
                  </div>

                  <div className="mt-4 space-y-2 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-mist">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-crimson-2" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-crimson-2" />
                        {edu.place}
                      </span>
                    </div>

                    <div className="flex items-start gap-2 text-xs leading-relaxed text-bone/90">
                      <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson-2" />
                      <span>{edu.highlights.join(' • ')}</span>
                    </div>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
