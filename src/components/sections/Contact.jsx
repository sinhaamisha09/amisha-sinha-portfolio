import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const MagneticLink = ({ href, children, external, className }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * 0.3,
      y: (e.clientY - rect.top - rect.height / 2) * 0.3,
    });
  };
  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.a>
  );
};

const Contact = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const email = data?.email || 'sinhaamisha09@gmail.com';
  const linkedin = data?.socials?.linkedin || 'https://www.linkedin.com/in/amisha-sinha-09';
  const github = data?.socials?.github || 'https://github.com/sinhaamisha09';

  return (
    <footer>
      <section id="contact" ref={sectionRef} className="relative section-padding overflow-hidden">
        {/* Big violet glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(108,99,255,0.18) 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 40% 40% at 50% 80%, rgba(0,217,192,0.08) 0%, transparent 60%)' }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <span className="w-8 h-px bg-violet" />
            <span className="text-violet text-sm font-mono tracking-widest uppercase">Contact</span>
            <span className="w-8 h-px bg-violet" />
          </motion.div>

          {/* Main headline */}
          <motion.h2
            className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-text-primary leading-tight mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Let's build something{' '}
            <span className="gradient-text">great</span>.
          </motion.h2>

          <motion.p
            className="text-text-muted text-xl max-w-xl mx-auto mb-14 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Whether it's a frontend challenge, a systems problem, or just a good conversation — I'm always open.
          </motion.p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-block mb-10"
          >
            <MagneticLink
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-bg-base font-heading font-bold text-lg"
              style={{ background: 'linear-gradient(135deg, #6c63ff, #00d9c0)' }}
            >
              Say Hello
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </MagneticLink>
          </motion.div>

          {/* Secondary links */}
          <motion.div
            className="flex items-center justify-center gap-8 flex-wrap mb-20"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            {[
              { label: 'LinkedIn', href: linkedin, icon: '↗' },
              { label: 'GitHub', href: github, icon: '↗' },
              { label: 'Email', href: `mailto:${email}`, icon: '✉' },
            ].map((link) => (
              <MagneticLink
                key={link.label}
                href={link.href}
                external
                className="flex items-center gap-2 text-text-muted hover:text-white transition-colors font-mono text-sm group"
              >
                <span className="group-hover:text-violet transition-colors">{link.icon}</span>
                {link.label}
              </MagneticLink>
            ))}
          </motion.div>

          {/* Bottom bar */}
          <motion.div
            className="border-t border-bg-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-text-faint text-xs font-mono"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
          >
            <span>© 2025 Amisha Sinha · Crafted with intention.</span>
            <div className="flex items-center gap-6">
              <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-white transition-colors">
                Back to top ↑
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </footer>
  );
};

export default Contact;
