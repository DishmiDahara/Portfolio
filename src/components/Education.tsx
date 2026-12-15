import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/portfolio';
import { PosterBackdrop } from './Poster';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Education() {
  return (
    <>
      <SectionHeading kicker="Academic Background" title="Education & Qualifications" />

      <div className="gutter grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
            >
              <Tilt max={5} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2">
                  <div className="relative overflow-hidden border-b border-white/10 px-6 py-5">
                    <PosterBackdrop palette={edu.palette} className="pointer-events-none" />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bone">
                          <GraduationCap className="h-3.5 w-3.5 text-crimson-2" />
                          {edu.shortSchool}
                        </div>
                        <span className="font-mono text-xs text-mist">{edu.period}</span>
                      </div>
                      <div className="mt-4 flex items-center gap-3.5">
                        {edu.logo && (
                          <img
                            src={edu.logo}
                            alt={`${edu.school} logo`}
                            loading="lazy"
                            className="h-14 w-14 shrink-0 rounded-lg bg-white object-contain p-1 shadow-md ring-1 ring-white/20 sm:h-16 sm:w-16"
                          />
                        )}
                        <div>
                          <h3 className="font-display text-2xl leading-tight uppercase tracking-wide text-bone">
                            {edu.school}
                          </h3>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-mist/90">
                            <MapPin className="h-3.5 w-3.5 text-crimson-2" />
                            {edu.place}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="text-sm font-semibold text-bone">{edu.degree}</div>
                      <div className="mt-1 text-xs font-mono text-crimson-2">{edu.score}</div>

                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                        {edu.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-mist">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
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
