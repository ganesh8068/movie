import React from 'react';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-dark text-gray-100 font-sans selection:bg-primary/30 selection:text-white">
            <Navbar />
            
            <div className="flex flex-col min-h-screen pt-20"> 
                <main className="flex-grow w-full relative z-10">
                    {children}
                </main>

                <footer className="bg-dark-lighter border-t border-white/5 py-12 mt-auto">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="flex justify-center gap-6 mb-8">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all duration-300">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all duration-300">
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition-all duration-300">
                                <i className="fab fa-instagram"></i>
                            </a>
                        </div>
                        <p className="text-gray-500 hover:text-primary transition-colors cursor-pointer text-sm">
                            &copy; {new Date().getFullYear()} LPUMoviesPoint. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
            <Toaster 
                position="top-center"
                toastOptions={{
                    style: {
                        background: '#1e293b',
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.1)',
                    },
                }}
            />
        </div>
    );
};

export default Layout;
