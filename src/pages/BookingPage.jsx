import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';


const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const booking = location.state?.booking;

    if (!booking) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <i className="fas fa-ticket-alt text-6xl text-gray-700 mb-4"></i>
                <h2 className="text-2xl font-bold text-white mb-4">No Booking Found</h2>
                <p className="text-gray-400 mb-8">It seems you haven't selected a ticket yet.</p>
                <Link
                    to="/"
                    className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-500 transition shadow-lg shadow-green-600/30"
                >
                    Browse Movies
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto px-4 py-16">
            <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden text-center p-8 border border-gray-800 relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 to-emerald-500"></div>
                
                <div className="flex justify-center mb-6">
                    <div className="bg-green-500/10 rounded-full p-6 ring-4 ring-green-500/20">
                        <i className="fas fa-check text-5xl text-green-500"></i>
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h1>
                <p className="text-gray-400 mb-8">Your ticket has been successfully booked.</p>

                <div className="bg-gray-800/50 rounded-xl p-6 mb-8 text-left border border-gray-700/50 backdrop-blur-sm">
                    <div className="flex gap-4 mb-6">
                        <img
                            src={booking.movie.poster}
                            alt="Poster"
                            className="w-20 h-28 object-cover rounded-lg shadow-md border border-gray-700"
                        />
                        <div>
                            <h3 className="font-bold text-lg text-white mb-2">{booking.movie.title}</h3>
                            <div className="text-sm text-gray-400 space-y-2">
                                <p className="flex items-center">
                                    <i className="fas fa-map-marker-alt mr-2 text-green-500 w-4 text-center"></i>
                                    {booking.theatre.name}
                                </p>
                                <p className="flex items-center">
                                    <i className="fas fa-calendar mr-2 text-green-500 w-4 text-center"></i>
                                    {new Date(booking.date).toLocaleDateString()}
                                </p>
                                <p className="flex items-center">
                                    <i className="fas fa-clock mr-2 text-green-500 w-4 text-center"></i>
                                    {booking.time}
                                </p>
                                <p className="flex items-center mt-3">
                                    <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/20">
                                        {booking.ticketCount || (booking.seats ? booking.seats.length : 1)} Tickets
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-dashed border-gray-700 pt-4 flex justify-between items-center">
                        <span className="text-gray-400 font-medium">Total Paid</span>
                        <span className="text-2xl font-bold text-green-400">₹{booking.totalAmount}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => navigate('/my-bookings')}
                        className="bg-green-600 text-white py-3.5 rounded-xl font-bold hover:bg-green-500 transition shadow-lg shadow-green-600/20"
                    >
                        View My Bookings
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="text-gray-400 font-medium py-2 hover:text-white transition"
                    >
                        Book Another Ticket
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
