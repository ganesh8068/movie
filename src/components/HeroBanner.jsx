import React, { useState, useEffect } from 'react';

const HeroBanner = ({ movies, onBookNow }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    // Sort logic handled in parent or here? Assuming passed in 'featured' movies
    // If we just get all movies, we should probably slice them here if not done already
    const featuredMovies = movies.slice(0, 5);
    const activeMovie = featuredMovies[currentSlide] || movies[0];

    useEffect(() => {
        if (featuredMovies.length > 1) {
            const interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
            }, 6000);
            return () => clearInterval(interval);
        }
    }, [featuredMovies.length]);

    if (!activeMovie) return null;

    return (
        <div className="relative w-full h-[55vh] md:h-[70vh] bg-gray-900 overflow-hidden group">
            {/* Background Slideshow */}
            {featuredMovies.map((movie, index) => (
                <div
                    key={movie.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent z-10" />
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-full object-cover object-top opacity-60"
                        loading={index === 0 ? "eager" : "lazy"}
                    />
                </div>
            ))}

            {/* Content Container */}
            <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center">
                <div className="max-w-3xl animate-fade-in-up">
                    <div className="flex items-center gap-3 mb-4 text-primary font-medium tracking-wide text-sm md:text-base">
                        <span className="bg-primary/20 px-3 py-1 rounded-full border border-primary/30 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                            Now Showing
                        </span>
                        <span className="flex items-center gap-1 text-yellow-400">
                            <i className="fas fa-star text-xs"></i> {activeMovie.rating}
                        </span>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-300">{activeMovie.language}</span>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-300">{activeMovie.year}</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight text-shadow">
                        {activeMovie.title}
                    </h1>

                    <p className="text-gray-300 text-sm md:text-lg mb-8 line-clamp-2 md:line-clamp-3 max-w-2xl leading-relaxed">
                        {activeMovie.plot}
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={() => onBookNow(activeMovie.id)}
                            className="bg-primary hover:bg-violet-600 text-white px-8 py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-105 active:scale-95"
                        >
                            <i className="fas fa-ticket-alt"></i>
                            Book Ticket
                        </button>
                        <button
                            onClick={() => onBookNow(activeMovie.id)}
                            className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/10 px-8 py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 hover:scale-105 active:scale-95 hover:border-white/20"
                        >
                            <i className="fas fa-info-circle"></i>
                            Details
                        </button>
                    </div>
                </div>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-8 right-8 z-30 flex gap-2">
                {featuredMovies.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                            index === currentSlide 
                                ? 'w-8 bg-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]' 
                                : 'w-2 bg-gray-600 hover:bg-gray-400'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroBanner;
