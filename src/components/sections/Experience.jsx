import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const TimelineDot = ({ isActive, isCurrent }) => (
  <div className="relative flex items-center justify-center">
    <motion.div
      className={`w-4 h-4 rounded-full border-2 z-10 ${
        isCurrent ? 'border-violet bg-violet' : isActive ? 'border-violet bg-bg-elevated' : 'border-bg-border bg-bg-base'
      }`}
      animate={isCurrent ? { boxShadow: ['0 0 0 0 rgba(108,99,255,0.4)', '0 0 0 8px rgba(108,99,255,0)', '0 0 0 0 rgba(108,99,255,0.4)'] } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    />
  </div>
);

const ExperienceCard = ({ item, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      ref={ref}
      className="relative pl-8 md:pl-12"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Timeline dot positioned absolutely */}
      <div className="absolute left-0 top-6 -translate-x-1/2" style={{ left: 0 }}>
        <TimelineDot isActive={isInView} isCurrent={item.isCurrent} />
      </div>

      <motion.div
        className={`glass-card rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300 ${
          expanded ? 'border-violet/20 shadow-violet-glow/20' : 'hover:border-white/10'
        }`}
        onClick={() => setExpanded(!expanded)}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-heading font-bold text-xl text-text-primary">{item.role}</h3>
              {item.isCurrent && (
                <span className="px-2 py-0.5 rounded-full text-xs font-mono border border-cyan/30 text-cyan bg-cyan/5">
                  Current
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-violet font-semibold text-sm">{item.company}</span>
              <span className="text-text-faint">·</span>
              <span className="text-text-muted text-sm font-mono">{item.period}</span>
            </div>
          </div>
          <motion.div
            className="text-text-faint shrink-0 mt-1"
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            ↓
          </motion.div>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {item.tech.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-md text-xs font-mono text-text-muted bg-bg-elevated border border-bg-border">
              {t}
            </span>
          ))}
        </div>

        {/* Highlights (expandable) */}
        <motion.div
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <ul className="space-y-2.5 pt-2 border-t border-bg-border">
            {item.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-text-secondary text-sm leading-relaxed">
                <span className="text-violet mt-0.5 shrink-0">▹</span>
                {h}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const Experience = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true });

  const experience = data?.experience || [];

  return (
    <section id="experience" ref={sectionRef} className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">Experience</span>
        </motion.div>

        <motion.h2
          className="font-heading font-bold text-4xl md:text-5xl text-text-primary mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Where I've{' '}
          <span className="gradient-text">shipped</span>.
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            ref={lineRef}
            className="absolute left-0 top-6 bottom-0 w-px overflow-hidden"
          >
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ background: 'linear-gradient(to bottom, #6c63ff, rgba(108,99,255,0.1))' }}
              initial={{ height: '0%' }}
              animate={lineInView ? { height: '100%' } : {}}
              transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
            />
          </div>

          {/* Cards */}
          <div className="space-y-6">
            {experience.map((item, i) => (
              <ExperienceCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
