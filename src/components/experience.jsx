import React from 'react';
import { motion } from 'framer-motion';

const Experience = ({ resumeData }) => {
  return (
    <section id="experience" className="py-20 bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-16 flex items-center justify-center gap-3">
            <span className="text-secondary">02.</span> Experience
          </h2>

          <div className="relative">
            {/* Central Ladder Spine (Desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-800 -translate-x-1/2"></div>

            {/* Mobile Spine (Left aligned) */}
            <div className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-gray-800"></div>

            <div className="space-y-12 md:space-y-0">
              {resumeData.work && resumeData.work.map((job, index) => {
                const isIntern = job.specialization.toLowerCase().includes('intern');
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={index}
                    className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }} // Slide in from sides
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >

                    {/* Content Half */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 mb-8 md:mb-0">
                      <div className={`bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-primary/50 transition-colors ${isEven ? 'md:text-left' : 'md:text-right'}`}>

                        <div className={`flex flex-col gap-1 mb-4 ${isEven ? 'md:items-start' : 'md:items-end'}`}>
                          <h3 className="text-xl md:text-2xl font-bold text-white">{job.CompanyName}</h3>
                          <div className="flex flex-wrap gap-3 items-center text-sm md:text-base">
                            <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${isIntern ? 'bg-gray-700 text-gray-300' : 'bg-primary/20 text-primary'}`}>
                              {job.specialization}
                            </span>
                            <span className="text-gray-500 font-mono">{job.DateOfStarting} - {job.DateOfLeaving}</span>
                          </div>
                        </div>

                        <ul className={`text-gray-400 list-disc space-y-2 mb-4 text-sm md:text-base inline-block text-left ml-4 md:ml-0`}>
                          {job.Achievements.split('. ').map((achievement, i) => (
                            achievement.trim() && <li key={i}>{achievement.trim()}.</li>
                          ))}
                        </ul>

                        {job.TechnologiesUsed && (
                          <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                            {job.TechnologiesUsed.split(',').map((tech, i) => (
                              <span key={i} className="text-xs text-secondary font-mono bg-secondary/10 px-2 py-1 rounded">
                                {tech.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Central Connector / Rung */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                      {/* The Dot */}
                      <div className={`w-4 h-4 md:w-6 md:h-6 rounded-full border-4 border-gray-900 z-10 ${isIntern ? 'bg-gray-500' : 'bg-primary'}`}></div>

                      {/* Mobile Connector Line Override (horizontal line from dot to content? No, handled by padding) */}
                    </div>

                    {/* Empty Half for spacing on desktop */}
                    <div className="hidden md:block w-1/2"></div>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
