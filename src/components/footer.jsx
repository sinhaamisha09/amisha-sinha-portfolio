import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer = ({ resumeData }) => {
  return (
    <footer className="py-12 bg-gray-900 border-t border-gray-800 text-center">
      <div className="container mx-auto px-4">
        <div className="flex justify-center gap-8 mb-8">
          {resumeData.socialLinks && resumeData.socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1"
            >
              <i className={item.className}></i> {/* Backward compatibility for existing resumeData icons if needed, but we should use nice react-icons if possible. For now keeping existing logic or mapping map */}
              {/* Since resumeData uses class names like 'fa fa-facebook', we can render i tag or perform mapping. The data still has fa classes. */}
              {/* Let's try to map dynamically for cleaner look or just render the i class if we load fontawesome css. 
                     Wait, header used reaction-icons manually. Let's stick to consistent FontAwesome via React Icons or just use the class if index.html loads it.
                     Actually, better to map them again for consistency with Header. */}
            </a>
          ))}
        </div>

        <p className="text-gray-500 font-mono text-sm mb-4">
          Always open to building meaningful things.
        </p>

        <div className="text-gray-600 text-xs flex items-center justify-center gap-1">
          Made with <FaHeart className="text-red-500 animate-pulse" /> by {resumeData.name}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
