import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import toast from 'react-hot-toast';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(formData.email, formData.password);
            toast.success('Logged in successfully');
            navigate('/');
        } catch (err) {
            toast.error(err.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark">
            <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl shadow-primary/10 w-full max-w-md border border-gray-800">
                {/* Logo and Title */}
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-xl shadow-lg shadow-primary/20">
                            <i className="fas fa-film text-white text-3xl"></i>
                        </div>
                    </div>
                    <h2 className="text-3xl font-bold text-white">
                        Welcome Back
                    </h2>
                    <p className="text-gray-400 mt-2">Sign in to continue booking</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
                        <div className="relative">
                            <i className="fas fa-envelope absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                            <input
                                type="email"
                                className="w-full pl-10 pr-4 py-3 bg-gray-800 border-2 border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition placeholder-gray-500"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2 font-medium">Password</label>
                        <div className="relative">
                            <i className="fas fa-lock absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                            <input
                                type="password"
                                className="w-full pl-10 pr-4 py-3 bg-gray-800 border-2 border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition placeholder-gray-500"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-bold hover:from-violet-600 hover:to-pink-600 transition shadow-lg shadow-primary/30 transform hover:scale-[1.02]"
                    >
                        Login
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-400">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-primary font-bold hover:text-violet-400 transition">
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
