import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

const MyBookings = () => {
    const { user, bookings, loadBookings } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        loadBookings();
    }, [user, navigate, loadBookings]);

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">My Bookings</h1>
                <p className="text-gray-400">View and manage your movie bookings</p>
            </div>

            <div className="space-y-4">
                {bookings.length === 0 ? (
                    <div className="text-center py-16 bg-gray-900 rounded-2xl shadow-lg border border-gray-800">
                        <i className="fas fa-ticket-alt text-6xl mx-auto text-gray-700 mb-4"></i>
                        <p className="text-gray-400 mb-8 text-lg">No bookings found.</p>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3 rounded-full font-bold hover:from-green-700 hover:to-green-600 transition shadow-lg shadow-green-500/30"
                        >
                            Book a Ticket
                        </button>
                    </div>
                ) : (
                    bookings.map(booking => (
                        <div key={booking.id} className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-green-500/50 transition-all flex flex-col md:flex-row gap-6 group">
                            <div className="w-24 h-36 flex-shrink-0 bg-gray-800 rounded-lg overflow-hidden shadow-md border border-gray-700">
                                <img 
                                    src={booking.movie.poster} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                                    alt="Poster" 
                                />
                            </div>
                            <div className="flex-grow">
                                <h3 className="font-bold text-xl mb-1 text-white group-hover:text-green-400 transition-colors">{booking.movie.title}</h3>
                                <p className="text-gray-400 mb-4 flex items-center text-sm">
                                    <i className="fas fa-map-marker-alt mr-2 text-green-600"></i> {booking.theatre.name}, {booking.theatre.city}
                                </p>

                                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                                    <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                                        <p className="font-medium text-gray-500 mb-1">Date & Time</p>
                                        <p className="flex items-center text-gray-300">
                                            <i className="fas fa-calendar mr-2 text-green-600"></i> {new Date(booking.date).toLocaleDateString()}
                                            <span className="mx-2 text-gray-600">|</span>
                                            <i className="fas fa-clock mr-2 text-green-600"></i> {booking.time}
                                        </p>
                                    </div>
                                    <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                                        <p className="font-medium text-gray-500 mb-1">Tickets</p>
                                        <p className="font-bold text-white">
                                            <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs mr-2">
                                                {booking.ticketCount || (booking.seats ? booking.seats.length : 'N/A')}
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                                    <span className="bg-green-900/30 text-green-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border border-green-500/20">
                                        {booking.status}
                                    </span>
                                    <p className="text-right">
                                        <span className="text-gray-500 text-xs uppercase tracking-wider mr-2">Total Amount</span>
                                        <span className="font-bold text-2xl text-green-500">₹{booking.totalAmount}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyBookings;
