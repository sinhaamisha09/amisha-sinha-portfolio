import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';

const Portfolio = ({ resumeData }) => {
  return (
    <section id="projects" className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="text-primary">03.</span> Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumeData.portfolio && resumeData.portfolio.map((item, index) => (
              <motion.div
                key={index}
                className="group bg-gray-800 p-6 rounded-lg shadow-xl hover:-translate-y-2 transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between items-center mb-6">
                  <FaFolder className="text-4xl text-primary/80 group-hover:text-primary transition-colors" />
                  <div className="flex gap-4 text-gray-400">
                    {item.url.includes('github') && (
                      <a href={item.url} target="_blank" rel="noreferrer" className="hover:text-white"><FaGithub size={20} /></a>
                    )}
                    <a href={item.url} target="_blank" rel="noreferrer" className="hover:text-white"><FaExternalLinkAlt size={18} /></a>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-primary transition-colors">
                  <a href={item.url} target="_blank" rel="noreferrer">{item.name}</a>
                </h3>

                <p className="text-gray-400 text-sm mb-6 leading-relaxed h-20 overflow-hidden">
                  {item.description}
                </p>

                {item.tech && (
                  <div className="flex flex-wrap gap-3 mt-auto">
                    {item.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-mono text-gray-500">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;