import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const SkillGroup = ({ group, index, activeGroup, setActiveGroup }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isActive = activeGroup === index;
  const colors = group.color === 'violet'
    ? { accent: '#6c63ff', bg: 'rgba(108,99,255,0.08)', border: 'rgba(108,99,255,0.25)', tag: 'border-violet/25 text-violet bg-violet/5' }
    : { accent: '#00d9c0', bg: 'rgba(0,217,192,0.06)', border: 'rgba(0,217,192,0.2)', tag: 'border-cyan/25 text-cyan bg-cyan/5' };

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300"
      style={{
        background: isActive ? colors.bg : 'rgba(255,255,255,0.02)',
        border: `1px solid ${isActive ? colors.border : 'rgba(255,255,255,0.06)'}`,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => setActiveGroup(isActive ? null : index)}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      {/* Group header */}
      <div className="flex items-center justify-between mb-5">
        <span
          className="font-heading font-bold text-lg"
          style={{ color: isActive ? colors.accent : '#f0f0fa' }}
        >
          {group.label}
        </span>
        <motion.span
          className="text-text-faint text-sm"
          animate={{ rotate: isActive ? 45 : 0 }}
          transition={{ duration: 0.25 }}
        >
          +
        </motion.span>
      </div>

      {/* Skills */}
      <motion.div className="flex flex-wrap gap-2">
        {group.skills.map((skill, i) => (
          <motion.span
            key={skill}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all duration-200 ${
              isActive ? colors.tag : 'border-bg-border text-text-muted bg-transparent'
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.1 + i * 0.05 + 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
};

const Skills = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeGroup, setActiveGroup] = useState(0);

  const skillGroups = data?.skillGroups || [];

  return (
    <section id="skills" ref={sectionRef} className="section-padding relative">
      {/* Background noise-like pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(108,99,255,0.4) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">Skills</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — headline */}
          <div>
            <motion.h2
              className="font-heading font-bold text-4xl md:text-5xl text-text-primary leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              The tools I{' '}
              <span className="gradient-text">think in</span>.
            </motion.h2>
            <motion.p
              className="text-text-muted text-lg mt-5 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Mostly frontend, occasionally full stack. I care about code quality, but I care more about shipping things that work well and feel right.
            </motion.p>

            {/* Central philosophy */}
            <motion.div
              className="mt-8 p-6 rounded-2xl glass-card-violet"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-xs font-mono text-text-faint uppercase tracking-widest mb-3">Philosophy</div>
              <p className="text-text-secondary leading-relaxed italic">
                "Performance is a feature. Architecture is empathy at scale."
              </p>
            </motion.div>

            {/* Proficiency rings (decorative) */}
            <motion.div
              className="mt-8 flex gap-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              {[
                { label: 'Frontend', value: 95, color: '#6c63ff' },
                { label: 'Perf', value: 85, color: '#00d9c0' },
                { label: 'Testing', value: 75, color: '#6c63ff' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2">
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                    <motion.circle
                      cx="30" cy="30" r="24"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 24}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 24 }}
                      animate={isInView ? { strokeDashoffset: 2 * Math.PI * 24 * (1 - item.value / 100) } : {}}
                      transition={{ duration: 1.5, delay: 0.6, ease: 'easeOut' }}
                      transform="rotate(-90 30 30)"
                    />
                    <text x="30" y="35" textAnchor="middle" fill="#f0f0fa" fontSize="11" fontFamily="JetBrains Mono">
                      {item.value}%
                    </text>
                  </svg>
                  <span className="text-xs text-text-muted font-mono">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Skill groups */}
          <div className="space-y-4">
            {skillGroups.map((group, i) => (
              <SkillGroup
                key={i}
                group={group}
                index={i}
                activeGroup={activeGroup}
                setActiveGroup={setActiveGroup}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
