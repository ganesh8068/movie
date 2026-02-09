import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useStore from '../store/useStore';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
    const { user, logout } = useStore();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    const NavItem = ({ to, icon, label, active }) => (
        <Link
            to={to}
            className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                active
                    ? 'bg-green-600 text-white shadow-lg shadow-green-600/20'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
        >
            <i className={`fas ${icon} text-lg w-6 text-center ${active ? 'text-white' : 'text-gray-500 group-hover:text-green-400 transition-colors'}`}></i>
            {!isCollapsed && (
                <span className="font-medium tracking-wide">{label}</span>
            )}
            {active && !isCollapsed && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white/20 rounded-l-full"></div>
            )}
        </Link>
    );

    return (
        <>
            {/* Mobile Overlay */}
            <div 
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
                    !isCollapsed ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={toggleSidebar}
            />

            <aside 
                className={`fixed md:sticky top-0 left-0 h-screen bg-gray-900 border-r border-gray-800 shadow-2xl z-50 transition-all duration-300 flex flex-col
                    ${isCollapsed ? 'w-0 md:w-20' : 'w-64'} 
                    ${isCollapsed ? '-translate-x-full md:translate-x-0' : 'translate-x-0'}
                `}
            >
                {/* Logo Section */}
                <div className="h-20 flex items-center justify-center border-b border-gray-800">
                    <Link to="/" className="flex items-center gap-3 px-4 overflow-hidden">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-green-500/20 flex-shrink-0">
                            <i className="fas fa-film text-white text-lg"></i>
                        </div>
                        
                        {!isCollapsed && (
                            <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent whitespace-nowrap">
                                LPUMovies
                            </span>
                        )}
                    </Link>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 py-8 px-3 space-y-2 overflow-y-auto custom-scrollbar">
                    <div className="mb-2 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {!isCollapsed ? 'Menu' : '...'}
                    </div>
                    
                    <NavItem 
                        to="/" 
                        icon="fa-home" 
                        label="Home" 
                        active={isActive('/')} 
                    />

                    {user && (
                        <NavItem 
                            to="/my-bookings" 
                            icon="fa-ticket-alt" 
                            label="My Bookings" 
                            active={isActive('/my-bookings')} 
                        />
                    )}
                </nav>

                {/* User Section / Auth Buttons */}
                <div className="border-t border-gray-800 p-4 bg-gray-900/50">
                    {user ? (
                        <div className="space-y-3">
                            <div className={`flex items-center gap-3 px-3 py-2.5 bg-gray-800/50 rounded-xl border border-gray-700/50 ${isCollapsed ? 'justify-center' : ''}`}>
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-500 to-green-300 flex items-center justify-center text-gray-900 font-bold text-sm">
                                    {user.name[0].toUpperCase()}
                                </div>
                                {!isCollapsed && (
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-white truncate">{user.name}</p>
                                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={handleLogout}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group ${isCollapsed ? 'justify-center' : ''}`}
                            >
                                <i className="fas fa-sign-out-alt w-6 text-center group-hover:scale-110 transition-transform"></i>
                                {!isCollapsed && <span className="font-medium">Logout</span>}
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <Link
                                to="/login"
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition font-medium ${isCollapsed ? 'justify-center' : ''}`}
                            >
                                <i className="fas fa-sign-in-alt w-6 text-center"></i>
                                {!isCollapsed && <span>Login</span>}
                            </Link>
                            <Link
                                to="/register"
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-green-600 text-white hover:bg-green-500 transition font-medium shadow-lg shadow-green-600/20 ${isCollapsed ? 'justify-center' : ''}`}
                            >
                                <i className="fas fa-user-plus w-6 text-center"></i>
                                {!isCollapsed && <span>Sign Up</span>}
                            </Link>
                        </div>
                    )}
                </div>

                {/* Toggle Button */}
                <button
                    onClick={toggleSidebar}
                    className="absolute -right-3 top-24 w-6 h-6 bg-green-600 rounded-full items-center justify-center text-white shadow-lg hover:scale-110 transition-transform cursor-pointer hidden md:flex"
                >
                    <i className={`fas fa-chevron-${isCollapsed ? 'right' : 'left'} text-xs`}></i>
                </button>
            </aside>
        </>
    );
};

export default Sidebar;
