import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { format, addDays } from 'date-fns';

const SHOWTIMES = [
    "10:00 AM", "01:00 PM", "04:00 PM", "07:00 PM", "10:00 PM"
];

const ShowTimePage = () => {
    const { movieId, theatreId } = useParams();
    const navigate = useNavigate();
    const { movies, user, addBooking, cinemas, selectedState, loadCinemas, loadMovies } = useStore();

    useEffect(() => {
        // Ensure data is loaded if accessed directly
        if (cinemas.length === 0 && selectedState) {
            loadCinemas(selectedState);
        }
        if (movies.length === 0) {
            loadMovies();
        }
    }, [selectedState, cinemas.length, loadCinemas, movies.length, loadMovies]);

    // Find movie and theatre
    const movie = movies.find(m => m.id == movieId) || { title: "Loading...", poster: "" };
    const theatre = cinemas.find(t => t.id == theatreId) || { name: "Loading...", location: "" };

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);
    const [ticketCount, setTicketCount] = useState(1);
    const [showTimer, setShowTimer] = useState(false);
    const [countdown, setCountdown] = useState(5);

    const dates = Array.from({ length: 5 }, (_, i) => addDays(new Date(), i));
    const PRICE_PER_TICKET = 300;

    // Countdown timer effect
    useEffect(() => {
        if (showTimer && countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (showTimer && countdown === 0) {
            // Complete the booking after countdown
            completeBooking();
        }
    }, [showTimer, countdown]);

    const handleBooking = () => {
        if (!selectedTime || ticketCount < 1) return;

        if (!user) {
            navigate('/login');
            return;
        }

        // Start the countdown timer
        setShowTimer(true);
        setCountdown(5);
    };

    const completeBooking = () => {
        const booking = {
            id: Date.now(),
            user: user.email,
            movie: movie,
            theatre: theatre,
            date: selectedDate.toISOString(),
            time: selectedTime,
            seats: [], // No specific seats anymore
            ticketCount: ticketCount,
            status: 'Confirmed',
            totalAmount: ticketCount * PRICE_PER_TICKET
        };

        addBooking(booking);
        navigate('/booking-success', { state: { booking } });
    };

    const cancelBooking = () => {
        setShowTimer(false);
        setCountdown(5);
    };

    const incrementTickets = () => {
        if (ticketCount < 10) setTicketCount(ticketCount + 1);
    };

    const decrementTickets = () => {
        if (ticketCount > 1) setTicketCount(ticketCount - 1);
    };

    if (!selectedState) {
        // Fallback if state lost
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <i className="fas fa-map-marker-alt text-6xl text-gray-700 mb-4"></i>
                <h2 className="text-2xl font-bold text-white mb-2">Location Required</h2>
                <p className="mb-6 text-gray-400">Please select a state to view showtimes.</p>
                <button 
                    onClick={() => navigate('/')} 
                    className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-500 transition shadow-lg shadow-green-600/30"
                >
                    Go to Home
                </button>
            </div>
        );
    }
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-2 text-white">Select Date & Time</h1>
            <p className="text-gray-400 mb-8">{movie.title} @ {theatre.name}</p>

            {/* Date Selection */}
            <h3 className="font-bold mb-4 flex items-center text-white"><i className="fas fa-calendar mr-2 text-green-500"></i> Select Date</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 mb-8 custom-scrollbar">
                {dates.map(date => (
                    <button
                        key={date.toString()}
                        onClick={() => {
                            setSelectedDate(date);
                        }}
                        className={`min-w-[100px] p-4 rounded-xl border-2 transition-all flex flex-col items-center ${format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
                            ? 'bg-gradient-to-r from-green-600 to-green-500 text-white border-green-600 shadow-lg shadow-green-500/20'
                            : 'bg-gray-800 hover:border-green-500 border-gray-700 text-gray-300 hover:bg-gray-750'
                            }`}
                    >
                        <span className="text-sm opacity-80">{format(date, 'EEE')}</span>
                        <span className="text-xl font-bold">{format(date, 'd')}</span>
                        <span className="text-sm opacity-80">{format(date, 'MMM')}</span>
                    </button>
                ))}
            </div>

            {/* Time Selection */}
            <h3 className="font-bold mb-4 flex items-center text-white"><i className="fas fa-clock mr-2 text-green-500"></i> Select Time</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {SHOWTIMES.map(time => (
                    <button
                        key={time}
                        onClick={() => {
                            setSelectedTime(time);
                        }}
                        className={`p-4 rounded-lg border font-medium transition-all ${selectedTime === time
                            ? 'bg-green-600 text-white border-green-600 shadow-lg shadow-green-600/20'
                            : 'bg-gray-800 hover:border-green-500 border-gray-700 text-gray-300 hover:text-white'
                            }`}
                    >
                        {time}
                    </button>
                ))}
            </div>

            {/* Ticket Count Selection - Only show when time is selected */}
            {selectedTime && (
                <div className="mb-8 p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-800 animate-fade-in-up">
                    <h3 className="font-bold mb-6 flex items-center text-white text-lg">
                        <i className="fas fa-ticket-alt mr-2 text-green-500"></i> How many tickets?
                    </h3>
                    
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-4 bg-gray-800 p-2 rounded-full border border-gray-700">
                            <button 
                                onClick={decrementTickets}
                                disabled={ticketCount <= 1}
                                className="w-10 h-10 rounded-full bg-gray-700 shadow-sm border border-gray-600 flex items-center justify-center text-gray-300 hover:text-green-400 hover:border-green-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                <i className="fas fa-minus"></i>
                            </button>
                            <span className="text-2xl font-bold w-12 text-center text-white">{ticketCount}</span>
                            <button 
                                onClick={incrementTickets}
                                disabled={ticketCount >= 10}
                                className="w-10 h-10 rounded-full bg-gray-700 shadow-sm border border-gray-600 flex items-center justify-center text-gray-300 hover:text-green-400 hover:border-green-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            >
                                <i className="fas fa-plus"></i>
                            </button>
                        </div>

                        <div className="flex flex-col items-end">
                            <span className="text-gray-400 text-sm">Total Amount</span>
                            <div className="flex items-baseline gap-1">
                                <span className="text-lg text-gray-500">₹</span>
                                <span className="text-4xl font-bold text-green-500">{ticketCount * PRICE_PER_TICKET}</span>
                            </div>
                            <span className="text-xs text-gray-500 mt-1">{ticketCount} x ₹{PRICE_PER_TICKET}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirm Action */}
            <div className="flex justify-end pb-12">
                <button
                    onClick={handleBooking}
                    disabled={!selectedTime}
                    className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3.5 rounded-full font-bold flex items-center disabled:opacity-50 disabled:cursor-not-allowed hover:from-green-700 hover:to-green-600 transition-all shadow-lg shadow-green-500/30 hover:scale-105 active:scale-95"
                >
                    Confirm Booking <i className="fas fa-arrow-right ml-2"></i>
                </button>
            </div>

            {/* Countdown Timer Modal */}
            {showTimer && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-gray-900 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-green-500/50 animate-in fade-in zoom-in duration-300 scale-100">
                        <div className="text-center">
                            <div className="mb-6">
                                <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-600 to-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50 relative">
                                    <span className="text-5xl font-bold text-white relative z-10">{countdown}</span>
                                    <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Processing...</h3>
                            <p className="text-gray-400 mb-6">
                                Confirming your seats in {countdown} second{countdown !== 1 ? 's' : ''}
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={cancelBooking}
                                    className="flex-1 bg-gray-800 text-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 hover:text-white transition border border-gray-700"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ShowTimePage;
