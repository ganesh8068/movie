import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useStore from '../store/useStore';

const Navbar = () => {
    const { user, logout } = useStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setIsMenuOpen(false);
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled 
                    ? 'bg-dark/80 backdrop-blur-md border-b border-white/5 shadow-lg shadow-primary/5' 
                    : 'bg-gradient-to-b from-black/80 to-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300">
                            <i className="fas fa-film text-white text-lg"></i>
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all">
                            LPUMovies
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link 
                            to="/" 
                            className={`text-sm font-medium transition-colors hover:text-primary ${
                                isActive('/') ? 'text-primary' : 'text-gray-300'
                            }`}
                        >
                            Home
                        </Link>
                        {user && (
                            <Link 
                                to="/my-bookings" 
                                className={`text-sm font-medium transition-colors hover:text-primary ${
                                    isActive('/my-bookings') ? 'text-primary' : 'text-gray-300'
                                }`}
                            >
                                My Bookings
                            </Link>
                        )}
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-6">
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <i className="fas fa-search text-lg"></i>
                        </button>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-gray-300">
                                    {user.name}
                                </span>
                                <button 
                                    onClick={handleLogout}
                                    className="w-10 h-10 rounded-full bg-dark-lighter border border-white/10 flex items-center justify-center text-gray-400 hover:text-red-400 hover:border-red-500/30 transition-all"
                                    title="Logout"
                                >
                                    <i className="fas fa-sign-out-alt"></i>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link 
                                    to="/login"
                                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                                >
                                    Login
                                </Link>
                                <Link 
                                    to="/register"
                                    className="px-5 py-2.5 rounded-xl bg-primary hover:bg-violet-600 text-white text-sm font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-0.5"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        className="md:hidden text-white text-xl"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-20 left-0 right-0 bg-dark/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 origin-top ${
                isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
            }`}>
                <div className="p-4 space-y-4">
                    <Link 
                        to="/" 
                        className="block px-4 py-3 rounded-lg hover:bg-white/5 text-gray-300"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Home
                    </Link>
                    {user && (
                        <Link 
                            to="/my-bookings" 
                            className="block px-4 py-3 rounded-lg hover:bg-white/5 text-gray-300"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            My Bookings
                        </Link>
                    )}
                    <div className="border-t border-white/10 pt-4 mt-4">
                        {user ? (
                            <div className="px-4">
                                <div className="mb-4 text-sm text-gray-400">Signed in as {user.name}</div>
                                <button 
                                    onClick={handleLogout}
                                    className="w-full py-3 rounded-lg bg-red-500/10 text-red-400 font-medium border border-red-500/20"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4 px-4">
                                <Link 
                                    to="/login"
                                    className="py-3 text-center rounded-lg bg-white/5 text-white"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link 
                                    to="/register"
                                    className="py-3 text-center rounded-lg bg-primary text-white"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
