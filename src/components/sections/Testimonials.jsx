import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TestimonialCard = ({ item, index }) => (
  <motion.div
    className="glass-card rounded-2xl p-8 shrink-0"
    style={{ width: 'clamp(300px, 35vw, 420px)' }}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -4, transition: { duration: 0.2 } }}
  >
    {/* Quote mark */}
    <div className="font-heading text-6xl text-violet/30 leading-none mb-4 select-none">"</div>
    <p className="text-text-secondary leading-relaxed mb-6 italic">{item.quote}</p>
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-sm text-white"
        style={{ background: 'linear-gradient(135deg, #6c63ff, #00d9c0)' }}
      >
        {item.initials}
      </div>
      <div>
        <div className="text-text-primary font-semibold text-sm">{item.name}</div>
        <div className="text-text-muted text-xs font-mono">{item.role}</div>
      </div>
    </div>
  </motion.div>
);

const Testimonials = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const testimonials = data?.testimonials || [];

  if (!testimonials.length) return null;

  // Double for marquee
  const doubled = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">Testimonials</span>
          <span className="w-8 h-px bg-violet" />
        </div>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary">
          What colleagues <span className="gradient-text">say</span>.
        </h2>
      </motion.div>

      {/* Marquee track */}
      <div className="relative">
        {/* Fade gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #080810, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #080810, transparent)' }} />

        <div className="flex gap-5 animate-marquee" style={{ width: 'max-content' }}>
          {doubled.map((item, i) => (
            <TestimonialCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
