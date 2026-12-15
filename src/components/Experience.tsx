import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { experience } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Experience() {
  return (
    <>
      <SectionHeading kicker="Work & Internship" title="Experience" />

      <div className="gutter">
        <div className="max-w-3xl space-y-5">
          {experience.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={2.5}>
                <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-2 p-5 shadow-xl transition hover:border-white/20 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {(item.logo || item.image) && (
                        <img
                          src={item.logo ?? item.image}
                          alt={`${item.company} logo`}
                          loading="lazy"
                          className="h-16 w-16 shrink-0 rounded-xl bg-white object-contain p-1.5 shadow-md ring-1 ring-white/20"
                        />
                      )}
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson-2">
                          {item.company}
                        </p>
                        <h3 className="mt-1 font-sans text-lg font-bold leading-snug text-bone sm:text-xl">
                          {item.role}
                        </h3>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-crimson-2/30 bg-crimson/15 px-3 py-1 text-[11px] font-semibold text-crimson-2">
                      {item.type}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-mist">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-crimson-2" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-crimson-2" />
                        {item.place}
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-xs leading-relaxed text-mist sm:text-[13px]">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-mist"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-bone transition hover:bg-crimson hover:text-white"
                      >
                        Visit Official Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
