import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';

const Travel = ({ resumeData }) => {
    const scrollRef = useRef(null);

    // This would ideally use useScroll linked to the container for a horizontal parallax effect
    // For simplicity and robustness, we'll implement a clean horizontal scroll snap card layout

    return (
        <section id="travel" className="py-20 bg-gray-900 border-t border-gray-800 overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
                        <span className="text-secondary">04.</span> Beyond Code
                    </h2>
                    <p className="text-gray-400 mb-12 max-w-2xl">
                        When I'm not debugging, I'm exploring. Here are some moments from my travels that keep me inspired.
                    </p>

                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {/* Flatten the hierarchical data for the list view */}
                        {resumeData.travelCountries?.flatMap(country => country.places).map((story, index) => (
                            <motion.div
                                key={index}
                                className="flex-none w-[300px] md:w-[400px] snap-center"
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="relative group rounded-xl overflow-hidden aspect-[4/5]">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                                    <img
                                        src={story.images ? story.images[0] : story.imgurl}
                                        alt={story.location}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                    />

                                    <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                                        <div className="flex items-center gap-2 text-primary mb-2">
                                            <FaMapMarkerAlt />
                                            <span className="text-sm font-bold uppercase tracking-wider">{story.location}</span>
                                        </div>
                                        <p className="text-gray-200 text-lg font-light leading-snug">
                                            "{story.story}"
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Add a generic card if array is small to show scroll effect */}
                        <div className="flex-none w-[300px] md:w-[400px] snap-center flex items-center justify-center bg-gray-800 rounded-xl aspect-[4/5] border-2 border-dashed border-gray-700">
                            <span className="text-gray-500">More adventures coming soon...</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Travel;
