import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const colorMap = {
  violet: {
    accent: '#6c63ff',
    border: 'rgba(108,99,255,0.25)',
    bg: 'rgba(108,99,255,0.06)',
    tag: 'text-violet border-violet/20 bg-violet/5',
    metric: 'gradient-text',
  },
  cyan: {
    accent: '#00d9c0',
    border: 'rgba(0,217,192,0.25)',
    bg: 'rgba(0,217,192,0.06)',
    tag: 'text-cyan border-cyan/20 bg-cyan/5',
    metric: '',
  },
};

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState(false);
  const colors = colorMap[project.color] || colorMap.violet;

  return (
    <motion.div
      ref={ref}
      className="relative rounded-3xl p-8 md:p-10 overflow-hidden group"
      style={{
        background: `linear-gradient(135deg, ${colors.bg} 0%, rgba(255,255,255,0.01) 100%)`,
        border: `1px solid ${hovered ? colors.border : 'rgba(255,255,255,0.06)'}`,
        transition: 'border-color 0.3s',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
    >
      {/* Index number watermark */}
      <div
        className="absolute top-6 right-8 font-heading font-bold text-7xl md:text-8xl select-none pointer-events-none"
        style={{ color: `${colors.accent}08`, lineHeight: 1 }}
      >
        {project.index}
      </div>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        animate={hovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
        style={{ boxShadow: `inset 0 0 60px ${colors.bg}` }}
      />

      <div className="relative z-10 grid md:grid-cols-5 gap-8 md:gap-12">
        {/* Left column */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-xs font-mono tracking-widest uppercase"
                style={{ color: colors.accent }}
              >
                {project.subtitle}
              </span>
            </div>
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-text-primary mb-6 leading-tight">
              {project.title}
            </h3>

            {/* Impact metric — BIG */}
            <div className="glass-card rounded-2xl p-5 inline-block">
              <div className="text-xs text-text-faint font-mono mb-1 uppercase tracking-wider">Impact</div>
              <div className={`font-heading font-bold text-2xl ${project.color === 'violet' ? 'gradient-text' : 'text-cyan'}`}>
                {project.metric}
              </div>
            </div>
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mt-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className={`px-2.5 py-1 rounded-full text-xs font-mono border ${colors.tag}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right column — case study */}
        <div className="md:col-span-3 space-y-6">
          <div>
            <div className="text-xs font-mono text-text-faint uppercase tracking-widest mb-2">Problem</div>
            <p className="text-text-secondary leading-relaxed">{project.problem}</p>
          </div>
          <div className="h-px bg-bg-border" />
          <div>
            <div className="text-xs font-mono text-text-faint uppercase tracking-widest mb-2">Approach</div>
            <p className="text-text-secondary leading-relaxed">{project.approach}</p>
          </div>
          <div className="h-px bg-bg-border" />
          <div>
            <div className="text-xs font-mono text-text-faint uppercase tracking-widest mb-2">Outcome</div>
            <p className="text-text-secondary leading-relaxed">{project.impact}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const projects = data?.projects || [];

  return (
    <section id="projects" ref={sectionRef} className="section-padding relative">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 80% 50%, rgba(108,99,255,0.06) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">Projects</span>
        </motion.div>

        <motion.h2
          className="font-heading font-bold text-4xl md:text-5xl text-text-primary mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Work that{' '}
          <span className="gradient-text">moved the needle</span>.
        </motion.h2>

        <motion.p
          className="text-text-muted text-lg mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Deep-dives into problems I've solved — not just what I built, but why and how.
        </motion.p>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <a
            href="https://github.com/sinhaamisha09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-text-muted hover:text-white transition-colors font-mono text-sm underline underline-offset-4"
          >
            More on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
