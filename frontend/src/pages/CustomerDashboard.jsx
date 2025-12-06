// src/pages/CustomerDashboard.jsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { bookingService, hotelService } from '../services/api';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
    const { customer, logout, updateProfile, changePassword } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [activeTab, setActiveTab] = useState('profile');
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    
    const [profileForm, setProfileForm] = useState({
        name: '',
        phone: '',
        identity_type: '',
        identity_number: '',
    });
    
    const [passwordForm, setPasswordForm] = useState({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        if (!customer) {
            navigate('/login');
            return;
        }

        // Initialize profile form with customer data
        setProfileForm({
            name: customer.name || '',
            phone: customer.phone || '',
            identity_type: customer.identity_type || '',
            identity_number: customer.identity_number || '',
        });

        // Load bookings if that tab is active
        if (activeTab === 'bookings') {
            fetchBookings();
        }
    }, [customer, activeTab, navigate]);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const response = await bookingService.getMyBookings();
            if (response.data.success) {
                setBookings(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch bookings:', error);
            setMessage({ 
                type: 'error', 
                text: error.response?.data?.message || 'Failed to load bookings' 
            });
        } finally {
            setLoading(false);
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const result = await updateProfile(profileForm);
            if (result.success) {
                setMessage({ type: 'success', text: result.message });
            } else {
                setMessage({ type: 'error', text: result.error });
            }
        } catch (error) {
            setMessage({ 
                type: 'error', 
                text: 'Failed to update profile. Please try again.' 
            });
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const result = await changePassword(passwordForm);
            if (result.success) {
                setMessage({ type: 'success', text: result.message });
                setPasswordForm({
                    current_password: '',
                    password: '',
                    password_confirmation: '',
                });
            } else {
                setMessage({ type: 'error', text: result.error });
            }
        } catch (error) {
            setMessage({ 
                type: 'error', 
                text: 'Failed to change password. Please try again.' 
            });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'confirmed': return 'bg-green-100 text-green-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'completed': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (!customer) {
        return null; // Will redirect to login
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Header */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <div className="flex items-center space-x-4 mb-4 md:mb-0">
                            <div className="bg-blue-100 p-4 rounded-full">
                                <i className="fas fa-user text-blue-600 text-2xl"></i>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">Welcome back, {customer.name}!</h1>
                                <p className="text-gray-600">{customer.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-200"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Dashboard Tabs */}
                <div className="bg-white rounded-xl shadow-md p-4 mb-8">
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`px-4 py-2 rounded-lg font-semibold transition duration-200 ${activeTab === 'profile' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            <i className="fas fa-user mr-2"></i>
                            Profile
                        </button>
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className={`px-4 py-2 rounded-lg font-semibold transition duration-200 ${activeTab === 'bookings' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            <i className="fas fa-calendar-alt mr-2"></i>
                            My Bookings
                        </button>
                        <button
                            onClick={() => setActiveTab('password')}
                            className={`px-4 py-2 rounded-lg font-semibold transition duration-200 ${activeTab === 'password' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            <i className="fas fa-lock mr-2"></i>
                            Change Password
                        </button>
                    </div>
                </div>

                {/* Message Display */}
                {message.text && (
                    <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'}`}>
                        {message.text}
                    </div>
                )}

                {/* Dashboard Content */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 mb-6">Profile Information</h2>
                            <form onSubmit={handleProfileSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={profileForm.name}
                                            onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            disabled
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50"
                                            value={customer.email}
                                        />
                                        <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={profileForm.phone}
                                            onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Identity Type *</label>
                                        <select
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={profileForm.identity_type}
                                            onChange={(e) => setProfileForm({...profileForm, identity_type: e.target.value})}
                                        >
                                            <option value="">Select Identity Type</option>
                                            <option value="aadhar">Aadhar Card</option>
                                            <option value="pan">PAN Card</option>
                                            <option value="passport">Passport</option>
                                            <option value="driving_license">Driving License</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Identity Number *</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={profileForm.identity_number}
                                            onChange={(e) => setProfileForm({...profileForm, identity_number: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50"
                                    >
                                        {loading ? 'Updating...' : 'Update Profile'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Bookings Tab */}
                    {activeTab === 'bookings' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">My Bookings</h2>
                                <button
                                    onClick={fetchBookings}
                                    className="text-blue-600 hover:text-blue-800"
                                >
                                    <i className="fas fa-sync-alt mr-2"></i>
                                    Refresh
                                </button>
                            </div>
                            
                            {loading ? (
                                <div className="text-center py-12">
                                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                                    <p className="mt-4 text-gray-600">Loading bookings...</p>
                                </div>
                            ) : bookings.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="bg-gray-100 p-6 rounded-full inline-block mb-4">
                                        <i className="fas fa-calendar-times text-gray-400 text-4xl"></i>
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No Bookings Yet</h3>
                                    <p className="text-gray-600 mb-6">Start your journey by booking a hotel!</p>
                                    <button
                                        onClick={() => navigate('/hotels')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
                                    >
                                        Browse Hotels
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {bookings.map((booking) => (
                                        <div key={booking.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
                                            <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-start justify-between mb-4">
                                                        <div>
                                                            <h3 className="text-lg font-bold text-gray-800">{booking.hotel?.name}</h3>
                                                            <p className="text-sm text-gray-600 mt-1">
                                                                <i className="fas fa-map-marker-alt mr-2"></i>
                                                                {booking.hotel?.location}
                                                            </p>
                                                        </div>
                                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                        </span>
                                                    </div>
                                                    
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                        <div>
                                                            <p className="text-sm text-gray-500">Booking ID</p>
                                                            <p className="font-medium text-gray-800">{booking.booking_reference}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm text-gray-500">Dates</p>
                                                            <p className="font-medium text-gray-800">
                                                                {formatDate(booking.check_in)} → {formatDate(booking.check_out)}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm text-gray-500">Guests & Rooms</p>
                                                            <p className="font-medium text-gray-800">
                                                                {booking.number_of_guests} guests • {booking.number_of_rooms} rooms
                                                            </p>
                                                        </div>
                                                    </div>
                                                    
                                                    {booking.special_requests && (
                                                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4">
                                                            <p className="text-sm font-medium text-blue-800 mb-1">Special Requests:</p>
                                                            <p className="text-sm text-blue-700">{booking.special_requests}</p>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                <div className="lg:ml-6 mt-4 lg:mt-0 text-right">
                                                    <p className="text-2xl font-bold text-gray-800 mb-2">
                                                        ₹{parseFloat(booking.total_amount).toLocaleString('en-IN')}
                                                    </p>
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => bookingService.getInvoice(booking.id)}
                                                            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition duration-200"
                                                        >
                                                            Invoice
                                                        </button>
                                                        {booking.status === 'confirmed' && (
                                                            <button
                                                                onClick={() => {
                                                                    if (window.confirm('Are you sure you want to cancel this booking?')) {
                                                                        bookingService.cancelBooking(booking.id)
                                                                            .then(() => fetchBookings())
                                                                            .catch(err => console.error('Cancel error:', err));
                                                                    }
                                                                }}
                                                                className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition duration-200"
                                                            >
                                                                Cancel
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Change Password Tab */}
                    {activeTab === 'password' && (
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 mb-6">Change Password</h2>
                            <form onSubmit={handlePasswordSubmit} className="max-w-md">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Current Password *</label>
                                        <input
                                            type="password"
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={passwordForm.current_password}
                                            onChange={(e) => setPasswordForm({...passwordForm, current_password: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">New Password *</label>
                                        <input
                                            type="password"
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={passwordForm.password}
                                            onChange={(e) => setPasswordForm({...passwordForm, password: e.target.value})}
                                        />
                                        <p className="text-xs text-gray-500 mt-1">Password must be at least 8 characters long</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password *</label>
                                        <input
                                            type="password"
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            value={passwordForm.password_confirmation}
                                            onChange={(e) => setPasswordForm({...passwordForm, password_confirmation: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50"
                                    >
                                        {loading ? 'Changing Password...' : 'Change Password'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;