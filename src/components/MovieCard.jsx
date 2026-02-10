import React from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie, onClick }) => {
    return (
        <div
            onClick={() => onClick(movie.id)}
            className="group relative cursor-pointer flex-shrink-0 w-[160px] md:w-[200px] transition-all duration-300 hover:z-10 hover:scale-105"
        >
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-800 shadow-lg shadow-black/40 border border-gray-800 group-hover:border-primary/50 transition-all duration-300">
                <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                    <div className="flex items-center gap-2 mb-1">
                        <i className="fas fa-star text-yellow-500 text-xs"></i>
                        <span className="text-white text-sm font-bold">{movie.rating}</span>
                    </div>
                    <h3 className="text-white font-semibold text-base leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                        {movie.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{movie.year}</span>
                        <span className="border border-gray-600 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
                            {movie.language?.substring(0, 3)}
                        </span>
                    </div>
                </div>

                {/* Play Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-xl shadow-primary/30 backdrop-blur-sm">
                    <i className="fas fa-play text-white ml-1 text-lg"></i>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
