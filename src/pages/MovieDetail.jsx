import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { fetchMovieById } from '../api/movieApi';

const MovieDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const { selectedState, cinemas, loadCinemas, loadingCinemas } = useStore();

    useEffect(() => {
        const loadMovie = async () => {
            try {
                const data = await fetchMovieById(id);
                setMovie(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        loadMovie();
    }, [id]);

    useEffect(() => {
        if (selectedState) {
            loadCinemas(selectedState);
        }
    }, [selectedState, loadCinemas]);

    if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;
    if (!movie) return <div className="text-center py-20 text-gray-400">Movie not found</div>;

    const handleCinemaClick = (theatreId) => {
        navigate(`/movies/${id}/theatres/${theatreId}`);
    };

    return (
        <div className="bg-gray-950 min-h-screen pb-12">
            {/* Movie Header */}
            <div className="relative">
                {/* Background Banner with Overlay */}
                 <div className="absolute inset-0 bg-primary/10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                
                <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 shadow-xl border-b border-gray-800">
                    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center md:items-start group">
                        <div className="relative flex-shrink-0">
                            <img
                                src={movie.poster}
                                alt={movie.title}
                                className="w-64 rounded-xl shadow-2xl shadow-primary/20 border-2 border-gray-700 bg-gray-800"
                                onError={(e) => { e.target.src = 'https://placehold.co/300x450/202020/white?text=No+Poster'; }}
                            />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white text-shadow">{movie.title}</h1>
                            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-gray-300 mb-6 font-medium">
                                <span className="flex items-center bg-gray-800/80 px-4 py-1.5 rounded-full border border-gray-700">
                                    <i className="fas fa-star text-yellow-400 mr-2"></i>
                                    <span className="text-white">{movie.rating}</span>
                                </span>
                                <span className="bg-gray-800/80 px-4 py-1.5 rounded-full border border-gray-700">{movie.year}</span>
                                <span className="bg-gray-800/80 px-4 py-1.5 rounded-full border border-gray-700">{movie.language}</span>
                            </div>
                            <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">{movie.plot || "No description available."}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cinema Listing */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h2 className="text-3xl font-bold mb-8 text-white flex items-center gap-2">
                    <i className="fas fa-map-marker-alt text-primary"></i>
                    Available Cinemas <span className="text-gray-500 text-xl font-normal ml-2">{selectedState ? `in ${selectedState}` : ''}</span>
                </h2>

                {loadingCinemas ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : cinemas.length === 0 ? (
                    <div className="text-center py-20 bg-gray-900 rounded-2xl border border-gray-800">
                        <i className="fas fa-film text-gray-700 text-6xl mb-4"></i>
                        <p className="text-gray-400 text-lg">No cinemas found in this location.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cinemas.map(theatre => (
                            <div
                                key={theatre.id}
                                onClick={() => handleCinemaClick(theatre.id)}
                                className="bg-gray-900/50 hover:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-primary/50 hover:shadow-primary/10 transition-all cursor-pointer group backdrop-blur-sm"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="font-bold text-xl text-white group-hover:text-primary transition-colors">
                                            {theatre.name}
                                        </h3>
                                        <p className="text-sm text-gray-400 flex items-center mt-2 group-hover:text-gray-300">
                                            <i className="fas fa-location-arrow mr-2 text-primary/70"></i>
                                            {theatre.location}, {theatre.city}
                                        </p>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <i className="fas fa-chevron-right text-gray-500 group-hover:text-primary"></i>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-sm">
                                    <span className="text-gray-500">Next Show: <span className="text-primary font-mono">10:00 AM</span></span>
                                    <span className="text-primary font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                        Book Tickets <i className="fas fa-ticket-alt"></i>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MovieDetail;
