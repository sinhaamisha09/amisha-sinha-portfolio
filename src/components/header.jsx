import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaSun, FaMoon } from 'react-icons/fa';
import Typewriter from 'typewriter-effect';
import { useTheme } from './ThemeContext';

const Header = ({ resumeData }) => {
  const { theme, toggleTheme, cursorEffect, changeCursorEffect } = useTheme();

  return (
    <header id="home" className="relative h-[85vh] flex items-center justify-center bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-500">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 pt-4 pb-2 bg-transparent transition-all duration-300 pointer-events-none">

        {/* Left Controls - Cursor Effect */}
        <div className="pointer-events-auto">
          <div className="relative group">
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-gray-800 dark:text-gray-200 hover:scale-110 transition-all">
              <span className="text-lg">✨</span>
            </button>

            {/* Dropdown (Mini Icons) */}
            <div className="absolute left-0 top-full mt-2 p-1.5 rounded-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-left z-50 flex gap-1 min-w-max">
              {[
                { id: 'confetti', icon: '🎉', label: 'Confetti' },
                { id: 'fire', icon: '🔥', label: 'Fire' },
                { id: 'fog', icon: '🌫️', label: 'Fog' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => changeCursorEffect(opt.id)}
                  title={opt.label}
                  className={`p-2 rounded-xl transition-all ${cursorEffect === opt.id ? 'scale-110' : 'opacity-60 hover:opacity-100 hover:scale-105'}`}
                >
                  <span className="text-base block leading-none">{opt.icon}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center Nav Links */}
        <div className="pointer-events-auto">
          <ul className="flex space-x-8 text-sm font-bold text-gray-800 dark:text-gray-200 px-8 py-2.5 rounded-full">
            {['Home', 'About', 'Experience', 'Projects', 'Travel', 'Contact'].map(item => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="hover:text-primary dark:hover:text-white transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Controls - Theme Toggle */}
        <div className="pointer-events-auto">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full text-gray-800 dark:text-yellow-400 hover:scale-110 transition-all"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
          </button>
        </div>

      </nav >

      <div className="z-10 text-center px-4 max-w-4xl relative">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary font-mono font-bold text-base mb-2 block tracking-wide dark:drop-shadow-neon-cyan">Hi, I'm</span>
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-primary to-gray-600 dark:from-white dark:via-gray-200 dark:to-gray-500 mb-3 drop-shadow-sm dark:drop-shadow-neon-pink transition-all duration-300">
            {resumeData.name}.
          </h1>

          <div className="text-lg md:text-2xl text-gray-800 dark:text-gray-200 font-bold mb-4 h-16">
            <Typewriter
              options={{
                strings: ['Software Engineer.', 'Builder.', 'Traveler.', 'Storyteller.'],
                autoStart: true,
                loop: true,
                delay: 75,
                deleteSpeed: 50,
                cursorClassName: 'text-primary'
              }}
            />
          </div>

          <p className="text-gray-800 dark:text-gray-200 max-w-2xl mx-auto mb-6 text-base leading-snug font-semibold">
            {resumeData.roleDescription}
          </p>

          <div className="flex justify-center gap-4">
            <a href="#projects" className="px-6 py-2 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:scale-105 active:scale-95 dark:shadow-neon-pink dark:hover:shadow-[0_0_30px_#ff004f]">
              View Work
            </a>
            <a
              href="https://drive.google.com/file/d/1Ay7MkpY3_qWe3XOW0_Wawe0gO9MCAbps/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 backdrop-blur-sm"
            >
              Resume
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-6 text-xl text-gray-400 dark:text-gray-500">
            {resumeData.socialLinks && resumeData.socialLinks.map(item => {
              const Icon = getIcon(item.name);
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary hover:-translate-y-1 transition-all"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-6"
      >
        <a href="#about" className="text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </header >
  );
};

const getIcon = (name) => {
  switch (name.toLowerCase()) {
    case 'github': return FaGithub;
    case 'linkedin': return FaLinkedin;
    case 'instagram': return FaInstagram;
    case 'gmail': return FaEnvelope;
    default: return FaEnvelope;
  }
};

export default Header;
