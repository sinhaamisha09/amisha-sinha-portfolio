import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaTimes, FaCamera, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Map, { Marker, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

const GalleryModal = ({ story, onClose }) => {
    const [currentImage, setCurrentImage] = useState(0);
    const images = story.images || (story.imgurl ? [story.imgurl] : []);

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl relative flex flex-col md:flex-row h-[80vh] md:h-[600px]"
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/60 dark:bg-black/60 text-black dark:text-white hover:bg-violet hover:text-white transition-colors backdrop-blur-sm"
                >
                    <FaTimes />
                </button>

                {/* Image Section (Left/Top) */}
                <div className="relative w-full md:w-2/3 h-1/2 md:h-full bg-gray-100 dark:bg-black flex items-center justify-center overflow-hidden group">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentImage}
                            src={images[currentImage]}
                            alt={story.location}
                            className="w-full h-full object-cover"
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        />
                    </AnimatePresence>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {images.length > 1 && (
                        <>
                            <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 dark:bg-black/50 text-white hover:bg-violet transition-colors opacity-0 group-hover:opacity-100"><FaChevronLeft /></button>
                            <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 dark:bg-black/50 text-white hover:bg-violet transition-colors opacity-0 group-hover:opacity-100"><FaChevronRight /></button>

                            {/* Dots */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                {images.map((_, idx) => (
                                    <div key={idx} className={`w-2 h-2 rounded-full transition-all ${idx === currentImage ? 'bg-violet w-4' : 'bg-white/50'} `} />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Content Section (Right/Bottom) */}
                <div className="w-full md:w-1/3 p-8 flex flex-col justify-center bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800">
                    <div className="mb-6">
                        <div className="flex items-center gap-2 text-violet font-bold tracking-wider uppercase text-sm mb-2">
                            <FaMapMarkerAlt />
                            <span>Travel Log</span>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 font-serif">{story.location}</h3>
                        <div className="w-12 h-1 bg-violet rounded-full mt-2 mb-6"></div>
                    </div>

                    <div className="overflow-y-auto pr-2 custom-scrollbar">
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed italic font-light">
                            "{story.story}"
                        </p>
                    </div>

                    <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-gray-400 dark:text-gray-500 text-xs font-mono">
                        <span className="flex items-center gap-2"><FaCamera /> {images.length} Photos</span>
                        <span>Coordinates: {story.coordinates?.lat?.toFixed(4)}, {story.coordinates?.lng?.toFixed(4)}</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const TravelMap = ({ resumeData }) => {
    const [viewState, setViewState] = useState('world'); // 'world' | 'country'
    const [activeCountryId, setActiveCountryId] = useState(null);
    const [activeStory, setActiveStory] = useState(null);
    const mapRef = useRef(null);

    const activeCountry = resumeData.travelCountries?.find(c => c.id === activeCountryId);

    const handleCountryClick = (country) => {
        setViewState('country');
        setActiveCountryId(country.id);
        
        if (mapRef.current) {
            mapRef.current.flyTo({
                center: [country.coordinates.lng, country.coordinates.lat],
                zoom: 4.5,
                duration: 1500,
                essential: true
            });
        }
    };

    const handleBackToWorld = () => {
        setViewState('world');
        setActiveCountryId(null);
        
        if (mapRef.current) {
            mapRef.current.flyTo({
                center: [20, 30], // Approximate global center
                zoom: 1.5,
                duration: 1500,
                essential: true
            });
        }
    };

    // Use dark style for the map to fit the aesthetic
    const mapStyle = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

    return (
        <section id="travel-map" className="py-0 bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-900 overflow-hidden relative selection:bg-violet selection:text-white min-h-screen flex flex-col transition-colors duration-500">
            <div className="flex flex-col lg:flex-row flex-grow w-full max-w-[100vw] mx-auto h-full relative">
                
                {/* Map Container */}
                <div className="relative w-full h-[85vh] lg:h-[100vh] bg-black">
                    <Map
                        ref={mapRef}
                        style={{ width: '100%', height: '100%' }}
                        initialViewState={{
                            longitude: 20,
                            latitude: 30,
                            zoom: 1.5,
                            bearing: 0,
                            pitch: 0
                        }}
                        mapStyle={mapStyle}
                        attributionControl={false}
                        scrollZoom={false}
                        cooperativeGestures={true}
                        interactiveLayerIds={[]}
                    >
                        <NavigationControl position="bottom-left" />

                        {/* Title Overlay */}
                        <div className="absolute top-8 left-8 z-30 pointer-events-none">
                            <motion.h2
                                className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-2 drop-shadow-lg"
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                            >
                                Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet to-purple-500">Footprint</span>
                            </motion.h2>
                            <p className="text-gray-500 dark:text-gray-300 max-w-xl text-lg font-light drop-shadow-md backdrop-blur-sm bg-black/20 p-2 rounded-lg inline-block">
                                {viewState === 'country'
                                    ? `Exploring ${activeCountry?.name}`
                                    : "Select a destination to explore."
                                }
                            </p>
                        </div>

                        {/* Back Button Overlay */}
                        <AnimatePresence>
                            {viewState === 'country' && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    onClick={handleBackToWorld}
                                    className="absolute top-8 right-8 lg:right-[27%] z-30 px-6 py-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-full flex items-center gap-2 transition-all shadow-lg border border-gray-200 dark:border-gray-700 pointer-events-auto"
                                >
                                    <FaTimes /> Reset View
                                </motion.button>
                            )}
                        </AnimatePresence>

                        {/* Render Pins for ALL countries (World View) */}
                        <AnimatePresence>
                            {viewState === 'world' && resumeData.travelCountries?.map((country) => (
                                <Marker
                                    key={country.id}
                                    longitude={country.coordinates.lng}
                                    latitude={country.coordinates.lat}
                                    anchor="center"
                                    onClick={(e) => {
                                        e.originalEvent.stopPropagation();
                                        handleCountryClick(country);
                                    }}
                                >
                                    <motion.div
                                        className="relative cursor-pointer group flex flex-col items-center justify-center p-2"
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        whileHover={{ scale: 1.2 }}
                                    >
                                        <div className="absolute w-4 h-4 bg-violet/50 rounded-full animate-ping"></div>
                                        <div className="relative w-3 h-3 bg-violet rounded-full shadow-[0_0_15px_rgba(139,92,246,0.8)] border-2 border-white/80"></div>
                                        <div className="absolute top-full mt-1 bg-white/95 dark:bg-black/90 text-gray-900 dark:text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-gray-200 dark:border-gray-800 font-medium">
                                            {country.name}
                                        </div>
                                    </motion.div>
                                </Marker>
                            ))}
                        </AnimatePresence>

                        {/* Render Place Pins for THIS country (Country View) */}
                        <AnimatePresence>
                            {viewState === 'country' && activeCountry?.places?.map((place, idx) => (
                                <Marker
                                    key={`${activeCountry.id}-place-${idx}`}
                                    longitude={place.coordinates.lng}
                                    latitude={place.coordinates.lat}
                                    anchor="bottom"
                                    onClick={(e) => {
                                        e.originalEvent.stopPropagation();
                                        setActiveStory(place);
                                    }}
                                >
                                    <motion.div
                                        className="relative cursor-pointer group flex flex-col items-center"
                                        initial={{ scale: 0, y: 20 }}
                                        animate={{ scale: 1, y: 0 }}
                                        exit={{ scale: 0, y: 20 }}
                                        transition={{ delay: idx * 0.1, type: "spring" }}
                                        whileHover={{ scale: 1.2, y: -5 }}
                                    >
                                        <FaMapMarkerAlt size={32} className="text-violet drop-shadow-[0_5px_10px_rgba(139,92,246,0.5)]" />
                                        <div className="absolute top-full bg-white/95 dark:bg-black/90 px-2 py-1 rounded-md text-xs text-gray-900 dark:text-white font-medium opacity-0 group-hover:opacity-100 whitespace-nowrap shadow-xl border border-gray-200 dark:border-gray-800 mt-1 z-50">
                                            {place.location}
                                        </div>
                                    </motion.div>
                                </Marker>
                            ))}
                        </AnimatePresence>

                    </Map>
                </div>

                {/* Side Panel (Visible in Country View) */}
                <AnimatePresence>
                    {viewState === 'country' && activeCountry && (
                        <motion.div
                            className="absolute right-0 top-0 bottom-0 w-full lg:w-1/4 min-w-[320px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-l border-gray-200 dark:border-gray-800 flex flex-col h-full z-40 shadow-2xl"
                            initial={{ x: "100%", opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: "100%", opacity: 0 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // smooth ease-out
                        >
                            <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 tracking-tight">{activeCountry?.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{activeCountry?.places?.length} locations visited</p>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                                {activeCountry?.places?.map((place, idx) => (
                                    <div
                                        key={idx}
                                        className="group cursor-pointer p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-lg"
                                        onClick={() => {
                                            if (mapRef.current) {
                                                // Center map on the specific place when clicked in sidebar
                                                mapRef.current.flyTo({
                                                    center: [place.coordinates.lng, place.coordinates.lat],
                                                    zoom: 6,
                                                    duration: 1000
                                                });
                                            }
                                            setActiveStory(place);
                                        }}
                                    >
                                        <div className="flex gap-4">
                                            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
                                                <img src={place.images[0]} alt={place.location} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            </div>
                                            <div className="flex flex-col justify-center">
                                                <h4 className="text-gray-900 dark:text-white font-bold text-sm mb-1 flex items-center gap-2">
                                                    {place.location} <FaChevronRight className="text-[10px] text-gray-400 group-hover:text-violet transition-colors" />
                                                </h4>
                                                <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 leading-relaxed">{place.story}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Modal Overlay */}
            <AnimatePresence>
                {activeStory && <GalleryModal story={activeStory} onClose={() => setActiveStory(null)} />}
            </AnimatePresence>
        </section >
    );
};

export default TravelMap;
