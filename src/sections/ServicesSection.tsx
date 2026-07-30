import FadeIn from '../components/FadeIn';

const SKILLS = [
  {
    name: 'SaaS Development',
    description:
      'Full-stack platforms with role-based access control, analytics dashboards, and production-grade authentication — built to real SaaS architecture, not prototypes.',
  },
  {
    name: 'Backend & APIs',
    description:
      'Scalable REST APIs and secure middleware using Node.js, Express, Laravel, and MongoDB/MySQL, with structured auth and request validation.',
  },
  {
    name: 'Automation & Integrations',
    description:
      'Cron-based workflows, webhook systems, and WhatsApp/Telegram API integrations that replace manual, repetitive operational work.',
  },
  {
    name: 'Hosting & Infrastructure',
    description:
      'VPS deployment, DNS management, NGINX/Apache configuration, and production server administration — currently running infrastructure for 450+ clients.',
  },
  {
    name: 'WHMCS & Module Development',
    description:
      'Custom billing, licensing, and notification modules built and sold commercially, not just built for a portfolio.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SKILLS.map((skill, i) => (
          <FadeIn key={skill.name} delay={i * 0.1} y={20}>
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-8 sm:py-10 md:py-12 border-t border-[rgba(12,12,12,0.15)] last:border-b"
            >
              <h3
                className="text-[#0C0C0C] font-medium uppercase shrink-0 sm:w-[42%]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {skill.name}
              </h3>
              <p
                className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl opacity-60"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
              >
                {skill.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
