import { useState, type ReactNode } from 'react';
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
        <div className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0" role="tablist" aria-label="Skill categories">
          {skillCategories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === cat}
              onClick={() => setCat(i)}
              className={`group relative shrink-0 rounded-lg px-4 py-3 text-left transition lg:px-5 ${i === cat ? 'text-bone' : 'text-smoke hover:text-bone'}`}
            >
              {i === cat && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-lg bg-white/[0.07] ring-1 ring-white/10" transition={{ duration: 0.45, ease: EASE }} />}
              {i === cat && <motion.span layoutId="skill-bar" className="absolute bottom-2 left-0 top-2 hidden w-[3px] rounded lg:block" style={{ background: hue }} />}
              <span className="relative block font-display text-2xl tracking-wide lg:text-3xl">{c.title}</span>
              <span className="relative hidden text-xs text-smoke lg:block">
                {c.skills.length} skills · {c.subtitle}
              </span>
            </button>
          ))}
        </div>

        <div className="min-h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div key={category.id} initial="hidden" animate="show" exit="exit" transition={{ staggerChildren: 0.05 }}>
              <motion.p
                className="mb-5 text-sm text-mist"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }}
              >
                <span className="font-semibold text-bone">{category.title}</span> · {category.subtitle}
              </motion.p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {category.skills.map((s) => (
                  <SkillCard key={s.name} skill={s} hue={hue} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function SkillCard({ skill, hue }: { skill: Skill; hue: string }) {
  const [open, setOpen] = useState(false);
  const evidence = skillEvidence[skill.name];
  const { node, color } = SkillIconBadge({ name: skill.name, hue });

  return (
    <motion.button
      type="button"
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.94, filter: 'blur(6px)' },
        show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.55, ease: EASE } },
        exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
      }}
      whileHover={{ y: -6 }}
      className="group relative flex min-h-[148px] flex-col overflow-hidden rounded-xl bg-ink-2 p-4 text-left ring-1 ring-white/10 transition-shadow duration-500 hover:ring-white/20"
      style={{ boxShadow: open ? `0 18px 50px -12px ${color}55, 0 0 0 1px ${color}66` : undefined }}
    >
      <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-60" style={{ background: color }} />
      <motion.span
        className="relative flex h-12 w-12 items-center justify-center rounded-lg"
        style={{ background: `${color}1f`, color, boxShadow: `inset 0 0 0 1px ${color}55` }}
        animate={open ? { rotate: [0, -8, 8, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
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
            transition={{ duration: 0.3 }}
          >
            {evidence.join(' · ')}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
