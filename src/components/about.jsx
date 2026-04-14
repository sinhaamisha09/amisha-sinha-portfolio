
import React from 'react';
import { motion } from 'framer-motion';

const About = ({ resumeData }) => {
  return (
    <section id="about" className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-12 gap-12 items-center"
        >
          {/* Profile Image */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gray-800 shadow-2xl">
              {/* Using placeholder if no profile pic defined in resumeData, or use a default one */}
              {/* Note: User usage of 'logo1.png' in previous hero suggests we might need a better image here. 
                   For now, we use a generic placeholder or the logo.*/}
              <img
                className="w-full h-full object-cover"
                src="images/profile.jpg"
                alt={resumeData.name}
                onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Amisha+Sinha&background=ff004f&color=fff&size=200' }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-8">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-primary">01.</span> About Me
            </h2>

            <div className="text-gray-400 space-y-4 text-lg leading-relaxed">
              <p>{resumeData.aboutme}</p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div>
                  <h3 className="text-white font-semibold mb-2">Location</h3>
                  <p>{resumeData.address}</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Email</h3>
                  <p className="text-secondary">{resumeData.email}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

// <div className="three columns">
//             <img className="profile-pic" src="" alt="" />
//           </div>