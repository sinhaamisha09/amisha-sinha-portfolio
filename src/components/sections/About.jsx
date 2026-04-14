import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const Counter = ({ value, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="font-heading font-bold text-4xl md:text-5xl mb-1"
        style={{ background: 'linear-gradient(135deg, #6c63ff, #00d9c0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        {value}
      </motion.div>
      <div className="text-text-muted text-sm font-body">{label}</div>
    </motion.div>
  );
};

const About = ({ data }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const blobY1 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const paragraphs = data?.about?.paragraphs || [];
  const stats = data?.about?.stats || [];

  return (
    <section id="about" ref={sectionRef} className="relative section-padding overflow-hidden">
      {/* Background Blobs */}
      <motion.div
        className="absolute -left-40 top-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          y: blobY1,
          background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <motion.div
        className="absolute -right-40 bottom-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          y: blobY2,
          background: 'radial-gradient(circle, rgba(0,217,192,0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">About</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Headline + Quote */}
          <div>
            <motion.h2
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-text-primary leading-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              I build{' '}
              <span className="gradient-text">systems</span>,<br />
              not just screens.
            </motion.h2>

            {/* Floating stat card */}
            <motion.div
              className="glass-card-violet rounded-2xl p-6 inline-block"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-text-muted text-xs font-mono uppercase tracking-widest mb-2">Current Role</div>
              <div className="text-text-primary font-semibold">Senior Software Engineer (UI)</div>
              <div className="text-violet text-sm mt-1">@ Optym · Bangalore</div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {stats.map((stat, i) => (
                <Counter key={i} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>

          {/* Right — Story paragraphs */}
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className="text-text-secondary text-lg leading-relaxed font-body"
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              >
                {p}
              </motion.p>
            ))}

            {/* Skill highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-2 pt-4"
            >
              {['React', 'Next.js', 'TypeScript', 'Performance', 'Micro-Frontends', 'Systems Design'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full text-xs font-mono text-violet border border-violet/20 bg-violet/5"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
            >
              <a
                href="#experience"
                onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 text-violet hover:text-violet-light transition-colors font-medium mt-4"
              >
                See full journey
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
