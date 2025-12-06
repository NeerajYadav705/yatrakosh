// src/components/Customer/Bookings.jsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { customerService } from '../../services/api';

const CustomerBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { customer } = useContext(AuthContext);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const response = await customerService.getBookings();
            if (response.data.success) {
                setBookings(response.data.data);
            } else {
                setError(response.data.message || 'Failed to fetch bookings');
            }
        } catch (err) {
            setError('Failed to fetch bookings');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-8 flex justify-center items-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading your bookings...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 mb-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Bookings</h1>
                        <p className="text-gray-600">Manage and view all your hotel bookings</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
                            <div className="flex items-center">
                                <i className="fas fa-exclamation-triangle text-red-500 text-xl mr-3"></i>
                                <p className="text-red-700">{error}</p>
                            </div>
                        </div>
                    )}

                    {bookings.length === 0 ? (
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-12 text-center">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i className="fas fa-hotel text-gray-400 text-3xl"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No Bookings Yet</h3>
                            <p className="text-gray-500 mb-6">You haven't made any bookings yet.</p>
                            <a 
                                href="/hotels" 
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-semibold transition duration-200 inline-block"
                            >
                                Explore Hotels
                            </a>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {bookings.map((booking) => (
                                <div key={booking.id} className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
                                    <div className="p-6">
                                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-start justify-between mb-4">
                                                    <div>
                                                        <h3 className="text-xl font-bold text-gray-800 mb-1">
                                                            {booking.hotel.name}
                                                        </h3>
                                                        <p className="text-gray-600 flex items-center">
                                                            <i className="fas fa-map-marker-alt text-blue-500 mr-2"></i>
                                                            {booking.hotel.location}
                                                        </p>
                                                    </div>
                                                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                                        booking.status === 'confirmed' 
                                                            ? 'bg-green-100 text-green-800'
                                                            : booking.status === 'cancelled'
                                                            ? 'bg-red-100 text-red-800'
                                                            : 'bg-blue-100 text-blue-800'
                                                    }`}>
                                                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                    </span>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                    <div>
                                                        <p className="text-sm text-gray-500">Booking Reference</p>
                                                        <p className="font-semibold text-gray-800">{booking.booking_reference}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">Check-in / Check-out</p>
                                                        <p className="font-semibold text-gray-800">
                                                            {new Date(booking.check_in).toLocaleDateString()} - {new Date(booking.check_out).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">Guests & Rooms</p>
                                                        <p className="font-semibold text-gray-800">
                                                            {booking.number_of_guests} guests, {booking.number_of_rooms} rooms
                                                        </p>
                                                    </div>
                                                </div>

                                                {booking.special_requests && (
                                                    <div className="mb-4">
                                                        <p className="text-sm text-gray-500">Special Requests</p>
                                                        <p className="text-gray-800">{booking.special_requests}</p>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="lg:text-right mt-4 lg:mt-0 lg:ml-6">
                                                <div className="text-2xl font-bold text-green-600 mb-2">
                                                    ${parseFloat(booking.total_amount).toFixed(2)}
                                                </div>
                                                <p className="text-sm text-gray-500">Total Amount</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerBookings;