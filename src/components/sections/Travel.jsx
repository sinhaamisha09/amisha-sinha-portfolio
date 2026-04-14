import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const TravelCard = ({ item, onClick, isActive }) => {
  const ref = useRef(null);

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3] group shrink-0"
      style={{ width: 'clamp(260px, 30vw, 360px)' }}
      onClick={() => onClick(item)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image */}
      <img
        src={item.image}
        alt={item.location}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextElementSibling.style.display = 'flex';
        }}
      />

      {/* Fallback */}
      <div
        className="w-full h-full items-center justify-center font-heading font-bold text-4xl"
        style={{ display: 'none', background: 'linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,217,192,0.2))' }}
      >
        {item.location.charAt(0)}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-base opacity-0 group-hover:opacity-40 transition-opacity duration-300" />

      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="text-xs font-mono text-text-muted mb-1">{item.country}</div>
        <div className="font-heading font-bold text-xl text-white">{item.location}</div>
      </div>

      {/* Active ring */}
      {isActive && (
        <div className="absolute inset-0 rounded-2xl ring-2 ring-violet pointer-events-none" />
      )}
    </motion.div>
  );
};

const Travel = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [selectedItem, setSelectedItem] = useState(null);
  const scrollRef = useRef(null);

  const travel = data?.travelCountries
    ? data.travelCountries.flatMap((c) =>
        c.places.map((p) => ({
          location: p.location,
          country: c.name,
          story: p.story,
          image: p.images?.[0] || '',
        }))
      )
    : data?.travel || [];

  return (
    <section id="travel" ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 20% 60%, rgba(108,99,255,0.07) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-violet" />
          <span className="text-violet text-sm font-mono tracking-widest uppercase">Beyond Code</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
          <motion.h2
            className="font-heading font-bold text-4xl md:text-5xl text-text-primary leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Life happens{' '}
            <span className="gradient-text">outside the IDE</span>.
          </motion.h2>

          {/* Story panel */}
          <motion.div
            className="glass-card rounded-2xl p-6 min-h-[120px]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {selectedItem ? (
                <motion.div
                  key={selectedItem.location}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="text-xs font-mono text-violet mb-2 uppercase tracking-widest">
                    {selectedItem.country} · {selectedItem.location}
                  </div>
                  <p className="text-text-secondary leading-relaxed italic">
                    "{selectedItem.story}"
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-text-muted leading-relaxed">
                    I believe travel is the best debugging session for the mind.{' '}
                    <span className="text-violet">Tap a photo</span> to hear a story from the road.
                  </p>
                  <div className="mt-4 text-sm font-mono text-text-faint">
                    6+ countries · India · France · Spain · Portugal · Thailand · Sri Lanka
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Horizontal scroll of images */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div
            ref={scrollRef}
            className="horizontal-scroll flex gap-4 pb-4"
          >
            {travel.map((item, i) => (
              <TravelCard
                key={i}
                item={item}
                isActive={selectedItem?.location === item.location}
                onClick={(it) => setSelectedItem(it === selectedItem ? null : it)}
              />
            ))}
          </div>
        </motion.div>

        {/* Drag hint */}
        <motion.div
          className="mt-4 flex items-center gap-2 text-text-faint text-xs font-mono"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.span
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ←→
          </motion.span>
          Drag to explore
        </motion.div>
      </div>
    </section>
  );
};

export default Travel;
