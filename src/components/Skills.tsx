import { useState, type MouseEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bug,
  ClipboardCheck,
  Cloud,
  Database,
  Kanban,
  LayoutTemplate,
  LockKeyhole,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPostman,
  siPython,
  siReact,
  siSelenium,
  siSocketdotio,
  siSpring,
  siSpringboot,
  siSpringsecurity,
  siTailwindcss,
  type SimpleIcon,
} from 'simple-icons';
import { skillCategories, skillEvidence, type Skill } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, SectionHeading } from './fx';

const ACCENT = '#ff3d5a';

type BrandSpec = { icon: SimpleIcon; color?: string };

const BRAND_LOGOS: Record<string, BrandSpec> = {
  Postman: { icon: siPostman },
  Selenium: { icon: siSelenium },
  'JWT Authentication': { icon: siJsonwebtokens, color: '#d63aff' },
  'Spring Security': { icon: siSpringsecurity },
  'React.js': { icon: siReact },
  JavaScript: { icon: siJavascript },
  'Tailwind CSS': { icon: siTailwindcss, color: '#38bdf8' },
  'Node.js': { icon: siNodedotjs },
  'Express.js': { icon: siExpress, color: '#f4f1ec' },
  'Socket.IO': { icon: siSocketdotio, color: '#f4f1ec' },
  'MongoDB Atlas': { icon: siMongodb },
  'Spring Data JPA': { icon: siSpring },
};

function SkillIconBadge({
  name,
  hue,
  uid = 'main',
}: {
  name: string;
  hue: string;
  uid?: string;
}): { node: ReactNode; color: string; wide?: boolean } {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '');
  const brand = BRAND_LOGOS[name];
  if (brand) {
    const color = brand.color ?? `#${brand.icon.hex}`;
    return {
      color,
      node: (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
          <path d={brand.icon.path} />
        </svg>
      ),
    };
  }

  if (name === 'Microsoft Azure Concepts') {
    return {
      color: '#38bdf8',
      node: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path fill="#0078D4" d="M5.4 20.2h13.8l-5.7-15.6L9.7 13l4.1 4.9-8.4 2.3z" />
          <path fill="#50E6FF" d="M13 3.8L7.6 18.7H2.5L9.4 4.9c.3-.7 1-1.1 1.8-1.1H13z" />
        </svg>
      ),
    };
  }

  if (name === 'HTML5 & CSS3') {
    return {
      color: '#E34F26',
      wide: true,
      node: (
        <span className="flex items-center gap-1.5" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#E34F26">
            <path d={siHtml5.path} />
          </svg>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#38bdf8">
            <path d={siCss.path} />
          </svg>
        </span>
      ),
    };
  }

  if (name === 'Java & Spring Boot') {
    return {
      color: '#6DB33F',
      wide: true,
      node: (
        <span className="flex items-center gap-1.5" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-5 w-5">
            <path
              fill="#5382A1"
              d="M8.85 17.55s-.9.52.64.7c1.86.21 2.81.18 4.86-.21 0 0 .54.34 1.29.63-4.6 1.97-10.4-.11-6.79-1.12zm-.56-2.55s-1.01.75.53.91c1.99.21 3.56.22 6.28-.3 0 0 .38.38.97.59-5.56 1.62-11.75.13-7.78-1.2zm9.3 3.74c1.31 1.15-1.04 2.13-1.04 2.13 4.02-.72 2.2-2.97 1.04-2.13zm-2.4-2.66c1.05.33 1.97-.36 1.97-.36-.62 1.25-2.68 1.08-1.97.36zm-8.57 4.74c3.33 1.4 9.75.77 11.49-.33 0 0 .58.42 1.38.68-4.74 1.56-13.23 1.18-12.87-.35z"
            />
            <path
              fill="#EA2D2E"
              d="M13.38 11.96c1.13 1.3-.3 2.47-.3 2.47s2.88-1.48 1.56-3.34c-1.24-1.74-2.19-2.6 2.95-5.59 0 0-8.06 2.01-4.21 6.46zm-2.49.71c.57-1.57 3.72-3.44 3.72-3.44s-2.06.51-3.13 1.46c-1.01.9-1.08 1.77-.59 1.98z"
            />
          </svg>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#6DB33F">
            <path d={siSpringboot.path} />
          </svg>
        </span>
      ),
    };
  }

  if (name === 'Python') {
    const gradId = `py-grad-${safeUid}`;
    return {
      color: '#FFD43B',
      node: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="48%" stopColor="#4B8BBE" />
              <stop offset="52%" stopColor="#FFD43B" />
            </linearGradient>
          </defs>
          <path fill={`url(#${gradId})`} d={siPython.path} />
        </svg>
      ),
    };
  }

  if (name === 'MySQL') {
    const gradId = `mysql-grad-${safeUid}`;
    return {
      color: '#38bdf8',
      node: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#F29111" />
            </linearGradient>
          </defs>
          <path fill={`url(#${gradId})`} d={siMysql.path} />
        </svg>
      ),
    };
  }

  if (name === 'Google Gemini AI') {
    const gradId = `gemini-grad-${safeUid}`;
    return {
      color: '#7aa7ff',
      node: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="52%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path fill={`url(#${gradId})`} d={siGooglegemini.path} />
        </svg>
      ),
    };
  }

  if (name === 'Git & GitHub') {
    return {
      color: '#F05032',
      wide: true,
      node: (
        <span className="flex items-center gap-1.5" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#F05032">
            <path d={siGit.path} />
          </svg>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#f4f1ec">
            <path d={siGithub.path} />
          </svg>
        </span>
      ),
    };
  }

  const lucideMap: Record<string, ReactNode> = {
    'Quality Assurance Testing': <ShieldCheck size={22} />,
    'STLC & RTM': <ClipboardCheck size={22} />,
    'Defect Lifecycle': <Bug size={22} />,
    'Boundary Value Analysis': <SlidersHorizontal size={22} />,
    'API Security': <LockKeyhole size={22} />,
    'Cloud Computing': <Cloud size={22} />,
    'Web Design': <LayoutTemplate size={22} />,
    SQL: <Database size={22} />,
    'AI Ethics': <Sparkles size={22} />,
    'Project Management': <Kanban size={22} />,
  };

  return {
    color: hue,
    node: lucideMap[name] ?? <ShieldCheck size={22} />,
  };
}

const ALL_SKILLS = skillCategories.flatMap((category, catIndex) =>
  category.skills.map((skill) => ({
    skill,
    catIndex,
    hue: ACCENT,
  })),
);

export default function Skills() {
  const [cat, setCat] = useState(0);
  const reduced = useReducedMotionPref();
  const category = skillCategories[cat];
  const hue = ACCENT;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-12 right-[8%] h-72 w-72 rounded-full opacity-[0.09] blur-[110px]"
        style={{ background: ACCENT }}
      />
      <SectionHeading
        kicker="Genres"
        title="My Skill Universe"
        aside={
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
            className="max-w-xs text-sm text-mist"
          >
            Hover or tap a skill to see where it appears across projects and certifications.
          </motion.p>
        }
      />

      <div className="gutter grid gap-8 lg:grid-cols-[296px_minmax(0,1fr)] lg:gap-12">
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -20 }}
          whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0"
          role="tablist"
          aria-label="Skill categories"
        >
          {skillCategories.map((c, i) => (
            <motion.button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === cat}
              onClick={() => setCat(i)}
              initial={reduced ? false : { opacity: 0, x: -12 }}
              whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
              whileHover={reduced ? undefined : { x: i === cat ? 0 : 4 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              className={`group relative shrink-0 rounded-lg px-4 py-3 text-left transition-colors duration-300 lg:px-5 ${
                i === cat ? 'text-bone' : 'text-smoke hover:text-bone'
              }`}
            >
              {i === cat && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-lg bg-[linear-gradient(90deg,rgba(229,19,43,0.16),rgba(255,255,255,0.04))] ring-1 ring-crimson-2/40 shadow-[0_8px_28px_-10px_rgba(229,19,43,0.45)]"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              {i === cat && (
                <motion.span
                  layoutId="skill-bar"
                  className="absolute bottom-2 left-0 top-2 hidden w-[3px] rounded bg-crimson-2 shadow-[0_0_14px_rgba(255,61,90,0.85)] lg:block"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              {i === cat && (
                <motion.span
                  layoutId="skill-bar-mobile"
                  className="absolute inset-x-3 bottom-0 h-[2px] rounded bg-crimson-2 shadow-[0_0_10px_rgba(255,61,90,0.8)] lg:hidden"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              <span className="relative block whitespace-nowrap font-display text-2xl tracking-wide lg:text-[28px]">
                {c.title}
              </span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="min-h-[340px] overflow-x-hidden py-1"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category.id}
              initial={reduced ? false : 'hidden'}
              animate="show"
              exit={reduced ? undefined : 'exit'}
              variants={{
                hidden: { opacity: 0, x: -32 },
                show: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.35, ease: EASE, staggerChildren: 0.05, delayChildren: 0.04 },
                },
                exit: {
                  opacity: 0,
                  x: 36,
                  transition: { duration: 0.22, ease: EASE },
                },
              }}
            >
              <motion.div
                className="mb-5 flex flex-wrap items-center gap-2 text-sm text-mist"
                variants={{
                  hidden: { opacity: 0, x: -24 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.38, ease: EASE } },
                  exit: { opacity: 0, x: 24, transition: { duration: 0.18, ease: EASE } },
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-crimson-2" aria-hidden />
                <span className="font-semibold text-bone">{category.title}</span>
                <span>· {category.subtitle}</span>
              </motion.div>
              <div className="grid grid-cols-2 gap-3 py-1.5 sm:grid-cols-3 xl:grid-cols-4">
                {category.skills.map((s) => (
                  <SkillCard key={s.name} skill={s} hue={hue} reduced={reduced} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="gutter mt-10">
        <div className="skills-marquee-container py-2" aria-label="All technologies ticker">
          <div className="skills-marquee-track">
            {ALL_SKILLS.map(({ skill, catIndex, hue: itemHue }) => (
              <SkillMarqueeTile
                key={`set1-${skill.name}`}
                uid={`mq1-${skill.name}`}
                skill={skill}
                hue={itemHue}
                onSelect={() => setCat(catIndex)}
              />
            ))}
            {ALL_SKILLS.map(({ skill, catIndex, hue: itemHue }) => (
              <SkillMarqueeTile
                key={`set2-${skill.name}`}
                uid={`mq2-${skill.name}`}
                skill={skill}
                hue={itemHue}
                onSelect={() => setCat(catIndex)}
                duplicate
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillMarqueeTile({
  skill,
  hue,
  uid,
  onSelect,
  duplicate = false,
}: {
  skill: Skill;
  hue: string;
  uid: string;
  onSelect: () => void;
  duplicate?: boolean;
}) {
  const { node, color } = SkillIconBadge({ name: skill.name, hue, uid });
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      className="skills-marquee-tile focus-ring group flex h-[96px] w-[134px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-ink-2/90 px-3 text-center"
    >
      <span
        className="flex h-7 items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ color }}
        aria-hidden
      >
        {node}
      </span>
      <span className="line-clamp-2 text-[11px] font-medium leading-tight text-mist transition-colors group-hover:text-bone">
        {skill.name}
      </span>
    </button>
  );
}

function SkillCard({ skill, hue, reduced }: { skill: Skill; hue: string; reduced: boolean }) {
  const [open, setOpen] = useState(false);
  const evidence = skillEvidence[skill.name];
  const { node, color, wide } = SkillIconBadge({ name: skill.name, hue, uid: `card-${skill.name}` });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.button
      type="button"
      onMouseMove={handleMouseMove}
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      variants={{
        hidden: { opacity: 0, x: -42, scale: 0.98 },
        show: {
          opacity: 1,
          x: 0,
          scale: 1,
          transition: { duration: 0.42, ease: EASE },
        },
        exit: {
          opacity: 0,
          x: 32,
          scale: 0.98,
          transition: { duration: 0.2, ease: EASE },
        },
      }}
      whileHover={reduced ? undefined : { y: -6, scale: 1.015, transition: { type: 'spring', stiffness: 360, damping: 22 } }}
      whileTap={reduced ? undefined : { scale: 0.985 }}
      className="group relative flex min-h-[148px] flex-col overflow-hidden rounded-xl bg-ink-2 p-4 text-left ring-1 ring-white/10 transition-[box-shadow,border-color,background-color] duration-300 hover:bg-ink-2/90 hover:ring-white/25"
      style={{ boxShadow: open ? `0 22px 50px -14px ${color}4d, 0 0 0 1px ${color}66` : undefined }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(220px circle at var(--mx, 50%) var(--my, 35%), ${color}24, transparent 70%)` }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-60"
        style={{ background: color }}
      />
      <motion.span
        className={`relative flex h-12 items-center justify-center rounded-lg ${wide ? 'w-fit px-3' : 'w-12'}`}
        style={{ background: `${color}1f`, color, boxShadow: `inset 0 0 0 1px ${color}55` }}
        animate={open && !reduced ? { rotate: [0, -7, 6, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        aria-hidden
      >
        {node}
      </motion.span>
      <span className="relative mt-4 flex flex-wrap items-center gap-2 text-[15px] font-semibold text-bone">
        {skill.name}
        {skill.note && (
          <span className="rounded px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-ink" style={{ background: hue }}>
            {skill.note}
          </span>
        )}
      </span>
      <AnimatePresence initial={false}>
        {open && evidence && (
          <motion.span
            className="relative mt-2 block text-[11px] leading-snug text-mist"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {evidence.join(' · ')}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
