import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import HeroBanner from '../components/HeroBanner';
import MovieCard from '../components/MovieCard';

const Home = () => {
    const {
        movies, loadMovies, loadingMovies,
        selectedState, setState,
        states, loadStates,
        loadingStates
    } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const categories = ['Bollywood', 'Marvel', 'DC', 'Hollywood', 'Animation', 'Tollywood'];

    // Load data
    useEffect(() => {
        loadMovies();
        loadStates();
    }, [loadMovies, loadStates]);

    // Set default state
    useEffect(() => {
        if (!selectedState && states.length > 0) {
            setState(states[0].code);
        }
    }, [selectedState, setState, states]);

    const handleMovieClick = (movieId) => {
        if (!selectedState) {
            alert("Please select a state first"); // Can use toast here later
            return;
        }
        navigate(`/movies/${movieId}`);
    };

    // Group movies
    const moviesByCategory = categories.reduce((acc, category) => {
        acc[category] = movies.filter(movie => movie.category === category);
        return acc;
    }, {});

    const searchResults = searchTerm
        ? movies.filter(movie => movie.title.toLowerCase().includes(searchTerm.toLowerCase()))
        : null;

    const MovieRow = ({ title, movies }) => {
        const scrollRef = useRef(null);

        const scroll = (direction) => {
            if (scrollRef.current) {
                const scrollAmount = direction === 'left' ? -800 : 800;
                scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        };

        if (!movies || movies.length === 0) return null;

        return (
            <div className="mb-12 relative group">
                <div className="flex items-center justify-between mb-4 px-4 md:px-8">
                    <h2 className="text-2xl font-bold text-white relative pl-4 after:content-[''] after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2 after:w-1 after:h-6 after:bg-primary after:rounded-full">
                        {title}
                    </h2>
                    <button className="text-sm text-primary hover:text-violet-400 font-medium cursor-pointer transition-colors">
                        View All <i className="fas fa-chevron-right ml-1 text-xs"></i>
                    </button>
                </div>

                {/* Scroll Buttons */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-full bg-gradient-to-r from-gray-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-start pl-2 text-white hover:text-primary"
                >
                    <i className="fas fa-chevron-left text-3xl drop-shadow-lg"></i>
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-full bg-gradient-to-l from-gray-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end pr-2 text-white hover:text-primary"
                >
                    <i className="fas fa-chevron-right text-3xl drop-shadow-lg"></i>
                </button>

                {/* Movie Cards Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 scroll-smooth pb-4"
                >
                    {movies.map((movie) => (
                        <MovieCard 
                            key={movie.id} 
                            movie={movie} 
                            onClick={handleMovieClick} 
                        />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen pb-12">
                {/* Header / Top Bar - Adjusted top to 20 (80px) to sit below fixed Navbar */}
                <div className="sticky top-20 z-30 bg-dark/80 backdrop-blur-md border-b border-gray-800 shadow-sm w-full transition-all duration-300">
                    <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex gap-4 items-center justify-between">
                        
                        {/* Search Bar */}
                        <div className="relative flex-1 max-w-xl">
                            <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                            <input
                                type="text"
                                placeholder="Search for movies, events, plays, sports and activities"
                                className="w-full pl-12 pr-4 py-2.5 bg-gray-900 border border-gray-700 rounded-full text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* State Selector */}
                        <div className="hidden md:flex items-center gap-2">
                            <span className="text-gray-400 text-sm">Location:</span>
                            <div className="relative group">
                                <select
                                    value={selectedState || ''}
                                    onChange={(e) => setState(e.target.value)}
                                    className="appearance-none bg-transparent text-white font-medium pl-2 pr-6 cursor-pointer focus:outline-none border-b border-transparent hover:border-primary transition-colors"
                                >
                                    <option value="" disabled>Select</option>
                                    {states.map(state => (
                                        <option key={state.code} value={state.code} className="bg-gray-900">{state.name}</option>
                                    ))}
                                </select>
                                <i className="fas fa-caret-down absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none group-hover:text-primary transition-colors"></i>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hero Banner (Only if not searching) */}
                {!searchTerm && (
                    <HeroBanner movies={movies} onBookNow={handleMovieClick} />
                )}

                {/* Main Content */}
                <div className="max-w-[1600px] mx-auto pt-8">
                    {/* Search Results */}
                    {searchTerm ? (
                        <div className="px-4 md:px-8 fade-in">
                            <h2 className="text-2xl font-bold text-white mb-6">
                                Search Results for <span className="text-primary">"{searchTerm}"</span>
                            </h2>
                            {searchResults.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                                    {searchResults.map((movie) => (
                                        <MovieCard 
                                            key={movie.id} 
                                            movie={movie} 
                                            onClick={handleMovieClick} 
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                                    <i className="fas fa-search text-6xl mb-4 opacity-20"></i>
                                    <p className="text-xl">No movies found matching your search.</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Categories */
                        <div className="space-y-4 animate-fade-in-up">
                            {categories.map(category => (
                                <MovieRow
                                    key={category}
                                    title={category}
                                    movies={moviesByCategory[category]}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Loading State Overlay */}
                {(loadingMovies || loadingStates) && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-primary font-medium">Loading entertainment...</p>
                        </div>
                    </div>
                )}
        </div>
    );
};

export default Home;
