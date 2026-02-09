import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Toaster } from 'react-hot-toast';

const Layout = ({ children }) => {
    const [isCollapsed, setIsCollapsed] = useState(() => {
        const saved = localStorage.getItem('sidebarCollapsed');
        return saved === 'true';
    });

    const toggleSidebar = () => {
        const newState = !isCollapsed;
        setIsCollapsed(newState);
        localStorage.setItem('sidebarCollapsed', newState);
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100 flex overflow-x-hidden">
            <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />
            
            <div 
                className={`flex-1 flex flex-col transition-all duration-300 ease-in-out relative
                    ${isCollapsed ? 'ml-0 md:ml-20' : 'ml-0 md:ml-64'} 
                    w-full
                `}
            >
                <main className="flex-grow w-full">
                    {children}
                </main>

                <footer className="bg-gray-900 border-t border-gray-800 py-8 mt-auto">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <p className="text-gray-500 hover:text-green-500 transition-colors cursor-pointer">
                            &copy; {new Date().getFullYear()} LPUMoviesPoint. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
            <Toaster 
                position="top-center"
                toastOptions={{
                    style: {
                        background: '#1f2937',
                        color: '#fff',
                        border: '1px solid #374151',
                    },
                }}
            />
        </div>
    );
};

export default Layout;
