import { useRef } from 'react';
import { profile, projects, type Project } from '../data/portfolio';
import { RevealText } from './fx';
import ProjectCard from './ProjectCard';

export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleStep = (delta: number) => {
    scrollContainerRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden py-16 lg:flex lg:min-h-[88vh] lg:flex-col lg:justify-center lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(229,19,43,0.10),transparent_70%)]"
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
        <Intro onPrev={() => handleStep(-360)} onNext={() => handleStep(360)} />

        <div ref={scrollContainerRef} className="projects-carousel-container min-w-0 flex-1 px-[var(--gutter)] py-4 lg:pl-4">
          <div className="projects-carousel-track" data-cursor="drag">
            {projects.map((p) => (
              <ProjectCard key={`set1-${p.id}`} project={p} onOpen={() => onOpen(p)} />
            ))}
            <Outro key="set1-outro" />

            {projects.map((p) => (
              <ProjectCard key={`set2-${p.id}`} project={p} onOpen={() => onOpen(p)} duplicate />
            ))}
            <Outro key="set2-outro" duplicate />
          </div>
        </div>
      </div>

      <div className="gutter relative mt-8 flex items-center gap-4 lg:mt-10">
        <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">PROJECTS &amp; QA</span>
        <div className="h-[2px] flex-1 overflow-hidden rounded bg-white/10">
          <div className="h-full w-24 rounded bg-crimson" />
        </div>
      </div>
    </div>
  );
}

function Intro({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <div className="gutter flex w-full shrink-0 flex-col justify-center lg:w-[34vw] lg:pr-0">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
        <span className="h-px w-8 bg-crimson-2" /> {projects.length} Featured Works
      </p>
      <RevealText as="h2" text="PROJECTS & QA" className="font-display text-[clamp(3.2rem,8.2vw,7.2rem)] leading-[0.85] text-bone" />
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">
        Corporate QA on CEYPETCO’s official website, your 3 public GitHub repositories (Vadu Maduwa, MindSpace, QA Management Suite), and this portfolio build.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Scroll projects left"
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-sm font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
        >
          &lt;
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Scroll projects right"
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-sm font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
        >
          &gt;
        </button>
        <span className="ml-1 text-[11px] tracking-[0.22em] text-smoke">HOVER TO PAUSE</span>
      </div>
    </div>
  );
}

function Outro({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <a
      href={profile.links.github}
      target="_blank"
      rel="noreferrer"
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      data-cursor="link"
      className="projects-carousel-card group flex aspect-[3/4] w-[70vw] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 text-center sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">↗</span>
      <span className="font-display text-3xl tracking-wide text-bone">More on GitHub</span>
      <span className="text-xs text-mist">github.com/DishmiDahara</span>
    </a>
  );
}
