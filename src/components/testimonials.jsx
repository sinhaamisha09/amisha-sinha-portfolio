import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = ({ resumeData }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Simulate "No DB structure" Async API Retrieval
    useEffect(() => {
        const fetchTestimonials = async () => {
            // Using setTimeout to simulate network latency
            await new Promise(resolve => setTimeout(resolve, 1500));

            // "Fetching" from our data prop, treating it as the source of truth
            if (resumeData.testimonials) {
                setData(resumeData.testimonials);
            }
            setLoading(false);
        };

        fetchTestimonials();
    }, [resumeData]);

    useEffect(() => {
        if (data.length > 0) {
            const timer = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % data.length);
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [data.length]);

    return (
        <section id="testimonials" className="py-20 bg-gray-900 border-t border-gray-800">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold text-white mb-16">
                        <span className="text-primary">05.</span> Peer Reviews
                    </h2>

                    <div className="relative min-h-[300px] flex items-center justify-center">
                        {loading ? (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-gray-500 font-mono text-sm animate-pulse">Retrieving encrypted testimonials...</p>
                            </div>
                        ) : (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    transition={{ duration: 0.5 }}
                                    className="max-w-2xl"
                                >
                                    <FaQuoteLeft className="text-4xl text-gray-700 mx-auto mb-6" />
                                    <p className="text-2xl md:text-3xl text-gray-300 font-light leading-relaxed mb-8 italic">
                                        "{data[currentIndex]?.quote}"
                                    </p>

                                    <div>
                                        <h4 className="text-white font-bold text-lg">{data[currentIndex]?.name}</h4>
                                        <p className="text-primary font-mono text-sm">{data[currentIndex]?.role}</p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        )}
                    </div>

                    {/* Pagination Dots */}
                    {!loading && data.length > 0 && (
                        <div className="flex justify-center gap-2 mt-8">
                            {data.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-primary' : 'bg-gray-700 hover:bg-gray-600'}`}
                                />
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
