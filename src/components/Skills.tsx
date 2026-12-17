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
  siExpress,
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

const HUES = ['#ff3d5a', '#46e3a8', '#4cc9ff', '#ffb547', '#b98bff', '#ff8a5c'];

type BrandSpec = { icon: SimpleIcon; color?: string };

const BRAND_LOGOS: Record<string, BrandSpec> = {
  Postman: { icon: siPostman },
  Selenium: { icon: siSelenium },
  'JWT Authentication': { icon: siJsonwebtokens, color: '#d63aff' },
  'Spring Security': { icon: siSpringsecurity },
  'React.js': { icon: siReact },
  JavaScript: { icon: siJavascript },
  'Tailwind CSS': { icon: siTailwindcss },
  'HTML5 & CSS3': { icon: siHtml5 },
  'Java & Spring Boot': { icon: siSpringboot },
  'Node.js': { icon: siNodedotjs },
  'Express.js': { icon: siExpress, color: '#f4f1ec' },
  Python: { icon: siPython },
  'Socket.IO': { icon: siSocketdotio, color: '#f4f1ec' },
  MySQL: { icon: siMysql },
  'MongoDB Atlas': { icon: siMongodb },
  'Spring Data JPA': { icon: siSpring },
  'Google Gemini AI': { icon: siGooglegemini },
  'Git & GitHub': { icon: siGithub, color: '#f4f1ec' },
};

function SkillIconBadge({ name, hue }: { name: string; hue: string }): { node: ReactNode; color: string } {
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
      color: '#0078D4',
      node: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path fill="#f25022" d="M2 2h9.5v9.5H2z" />
          <path fill="#7fba00" d="M12.5 2H22v9.5h-9.5z" />
          <path fill="#00a4ef" d="M2 12.5h9.5V22H2z" />
          <path fill="#ffb900" d="M12.5 12.5H22V22h-9.5z" />
        </svg>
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

export default function Skills() {
  const [cat, setCat] = useState(0);
  const reduced = useReducedMotionPref();
  const category = skillCategories[cat];
  const hue = HUES[cat % HUES.length];

  return (
    <>
      <SectionHeading
        kicker="Genres"
        title="My Skill Universe"
        aside={<p className="max-w-xs text-sm text-mist">Hover or tap a skill to see where it appears across projects and certifications.</p>}
      />

      <div className="gutter grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -20 }}
          whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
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
              className={`group relative shrink-0 rounded-lg px-4 py-3 text-left transition-colors duration-300 lg:px-5 ${i === cat ? 'text-bone' : 'text-smoke hover:text-bone'}`}
            >
              {i === cat && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-lg bg-white/[0.07] ring-1 ring-white/10"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              {i === cat && (
                <motion.span
                  layoutId="skill-bar"
                  className="absolute bottom-2 left-0 top-2 hidden w-[3px] rounded lg:block"
                  style={{ background: hue, boxShadow: `0 0 12px ${hue}88` }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              <span className="relative block font-display text-2xl tracking-wide lg:text-3xl">{c.title}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="min-h-[340px]"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={reduced ? false : 'hidden'}
              animate="show"
              exit={reduced ? undefined : 'exit'}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.045, delayChildren: 0.04 } },
                exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
              }}
            >
              <motion.p
                className="mb-5 text-sm text-mist"
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
                  exit: { opacity: 0, y: -6, transition: { duration: 0.18 } },
                }}
              >
                <span className="font-semibold text-bone">{category.title}</span> · {category.subtitle}
              </motion.p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {category.skills.map((s) => (
                  <SkillCard key={s.name} skill={s} hue={hue} reduced={reduced} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}

function SkillCard({ skill, hue, reduced }: { skill: Skill; hue: string; reduced: boolean }) {
  const [open, setOpen] = useState(false);
  const evidence = skillEvidence[skill.name];
  const { node, color } = SkillIconBadge({ name: skill.name, hue });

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
        hidden: { opacity: 0, y: 18, scale: 0.96 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: 'spring', stiffness: 280, damping: 24 },
        },
        exit: { opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.18 } },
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
        className="relative flex h-12 w-12 items-center justify-center rounded-lg"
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
