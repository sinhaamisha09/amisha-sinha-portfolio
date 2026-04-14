import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const sizeConfig = {
  large: 'md:col-span-2 md:row-span-2',
  medium: 'md:col-span-1 md:row-span-1',
  small: 'md:col-span-1 md:row-span-1',
};

const AchievementCard = ({ item, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const isLarge = item.size === 'large';

  return (
    <motion.div
      ref={ref}
      className={`glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between group hover:border-violet/20 transition-all duration-300 ${sizeConfig[item.size]}`}
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      {/* Icon */}
      <motion.div
        className={`${isLarge ? 'text-5xl mb-6' : 'text-3xl mb-4'}`}
        animate={isInView ? { rotate: [0, -10, 10, 0] } : {}}
        transition={{ duration: 0.6, delay: index * 0.07 + 0.2 }}
      >
        {item.icon}
      </motion.div>

      <div>
        {item.link ? (
          <a href={item.link} target="_blank" rel="noopener noreferrer" className={`font-heading font-bold text-text-primary mb-1 hover:text-violet transition-colors block ${isLarge ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
            {item.title} ↗
          </a>
        ) : (
          <h3 className={`font-heading font-bold text-text-primary mb-1 ${isLarge ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
            {item.title}
          </h3>
        )}
        <div className="text-violet text-sm font-mono mb-3">{item.subtitle}</div>
        <p className="text-text-muted text-sm leading-relaxed">{item.detail}</p>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="mt-4 h-0.5 rounded-full"
        style={{ background: 'linear-gradient(90deg, #6c63ff, transparent)' }}
        initial={{ width: 0 }}
        animate={isInView ? { width: '40%' } : {}}
        transition={{ duration: 1, delay: index * 0.07 + 0.4 }}
      />
    </motion.div>
  );
};

const Achievements = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const achievements = data?.achievements || [];

  return (
    <section id="achievements" ref={sectionRef} className="section-padding relative">
      {/* Right glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,217,192,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">Achievements</span>
        </motion.div>

        <motion.h2
          className="font-heading font-bold text-4xl md:text-5xl text-text-primary mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A few things I'm{' '}
          <span className="gradient-text">proud of</span>.
        </motion.h2>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-4">
          {achievements.map((item, i) => (
            <AchievementCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
