import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, MapPin } from 'lucide-react';
import { experience } from '../data/portfolio';
import { PosterBackdrop } from './Poster';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Experience() {
  return (
    <>
      <SectionHeading kicker="Work & Internship" title="Experience" />

      <div className="gutter grid gap-6">
          {experience.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={3}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-2">
                  <div className="grid gap-0 lg:grid-cols-[380px_1fr]">
                    <div className="relative min-h-[240px] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
                      <PosterBackdrop palette={item.palette} className="h-full w-full">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={`${item.company} official website project`}
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center p-8">
                            <Briefcase className="h-14 w-14 text-white/30" />
                          </div>
                        )}
                      </PosterBackdrop>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2/90 via-ink-2/20 to-transparent" />
                      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-crimson px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-lg">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {item.type}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 md:p-8 lg:p-10">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-start gap-3.5">
                            {item.logo && (
                              <img
                                src={item.logo}
                                alt={`${item.company} logo`}
                                loading="lazy"
                                className="mt-0.5 h-11 w-11 shrink-0 rounded-full bg-white object-contain p-0.5 shadow-md ring-1 ring-white/20"
                              />
                            )}
                            <div>
                              <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">
                                {item.company}
                              </div>
                              <h3 className="mt-1 font-display text-3xl uppercase tracking-wide text-bone md:text-4xl">
                                {item.role}
                              </h3>
                            </div>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-right">
                            <div className="font-mono text-xs font-semibold text-bone">{item.period}</div>
                            <div className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-smoke">
                              <MapPin className="h-3 w-3 text-crimson-2" />
                              {item.place}
                            </div>
                          </div>
                        </div>

                        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist md:text-base">
                          {item.summary}
                        </p>

                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                          {item.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] p-3.5 text-sm leading-relaxed text-mist"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                        <div className="flex flex-wrap gap-2">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-mist"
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
                            className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-bone transition hover:bg-crimson hover:text-white"
                          >
                            Visit Official Website
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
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
