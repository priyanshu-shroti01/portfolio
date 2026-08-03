import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

/*
 * Image slots below are placeholders — no real screenshots supplied yet.
 * Swap each <PlaceholderImage> for an <img src="..." /> once Priyanshu
 * provides dashboard/admin/deploy screenshots for each project.
 */
function PlaceholderImage({
  label,
  className,
  style,
}: {
  label: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={`rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#D7E2EA]/20 bg-[#141414] flex items-center justify-center ${className ?? ''}`}
    >
      <span className="font-mono text-[#D7E2EA]/40 text-xs sm:text-sm text-center px-4">
        {label}
      </span>
    </div>
  );
}

interface Project {
  number: string;
  category: string;
  name: string;
  description: string;
  liveHref?: string;
  col1Top: string;
  col1Bottom: string;
  col2: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Personal',
    name: 'TaskFlow',
    description:
      'Production-ready SaaS team task manager: role-based access control, analytics dashboard, Kanban workflows.',
    liveHref: 'https://task.shrotihost.in',
    col1Top: 'taskflow.dashboard — analytics view',
    col1Bottom: 'taskflow.kanban — board view',
    col2: 'taskflow.auth — login / project detail',
  },
  {
    number: '02',
    category: 'Business',
    name: 'ShrotiHost',
    description:
      'Hosting automation platform serving 450+ clients — DNS management, WHMCS-based operational tooling, payment integrations.',
    liveHref: 'https://shrotihost.in',
    col1Top: 'shrotihost.panel — client hosting panel',
    col1Bottom: 'shrotihost.whmcs — admin/module view',
    col2: 'shrotihost.infra — PM2 / uptime monitoring',
  },
  {
    number: '03',
    category: 'Personal',
    name: 'Licensing Engine',
    description:
      'Laravel-based SaaS backend for license management — activation, validation, expiration, revocation, webhook-driven lifecycle events.',
    col1Top: 'licensing.admin — license management view',
    col1Bottom: 'licensing.api — Postman / API docs',
    col2: 'licensing.flow — activation flow diagram',
  },
];

function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={ref}
      className="sticky top-24 md:top-32 h-[85vh]"
      style={{ top: `${index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col"
      >
        <div className="flex items-center justify-between flex-wrap gap-4 pb-4 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="font-black text-[#D7E2EA]/30 text-2xl sm:text-3xl">
              {project.number}
            </span>
            <span className="text-[#D7E2EA]/60 font-mono text-xs sm:text-sm uppercase tracking-widest">
              {project.category}
            </span>
            <h3 className="text-[#D7E2EA] font-medium uppercase text-xl sm:text-3xl md:text-4xl">
              {project.name}
            </h3>
          </div>
          <LiveProjectButton href={project.liveHref} />
        </div>

        <p className="text-[#D7E2EA]/70 font-light leading-relaxed max-w-2xl pb-6 sm:pb-8">
          {project.description}
        </p>

        <div className="flex-1 grid grid-cols-[40%_60%] gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <PlaceholderImage
              label={project.col1Top}
              className="w-full"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <PlaceholderImage
              label={project.col1Bottom}
              className="w-full"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          <PlaceholderImage label={project.col2} className="w-full h-full" />
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="flex flex-col gap-7">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} total={PROJECTS.length} />
        ))}
      </div>
    </section>
  );
}
