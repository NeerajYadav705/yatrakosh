import React, { useState, useEffect } from 'react';
import { packageService } from '../services/api';

const Packages = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        package_type: '',
        destination: '',
        min_duration: '',
        max_duration: '',
        priceRange: [0, 50000]
    });
    const [sortBy, setSortBy] = useState('featured');
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await packageService.getAllPackages();
            
            if (response.data.success) {
                setPackages(response.data.data);
            } else {
                setError(response.data.message || 'Failed to fetch packages');
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Failed to connect to server');
        } finally {
            setLoading(false);
        }
    };

    const getImageUrl = (imageUrl) => {
        if (!imageUrl) {
            return 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
        }
        
        if (imageUrl.startsWith('http')) {
            return imageUrl;
        }
        
        if (imageUrl.startsWith('/')) {
            return `http://localhost:8000${imageUrl}`;
        }
        
        return `http://localhost:8000/storage/${imageUrl}`;
    };

    const handleWhatsAppBooking = (pkg) => {
        const message = `Namaste! 🙏\n\nI'm interested in booking the *${pkg.name}* package.\n\n*Package Details:*\n• Package: ${pkg.name}\n• Destination: ${pkg.destination}\n• Duration: ${pkg.duration_days} Days / ${pkg.duration_nights} Nights\n• Type: ${pkg.package_type}\n• Max People: ${pkg.max_people}\n• Price: ₹${pkg.final_price ? pkg.final_price.toLocaleString() : pkg.price.toLocaleString()}${pkg.discount_price ? ` (${pkg.discount_percentage}% off)` : ''}\n\nPlease provide availability and booking procedure. Thank you!`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/9184105 32027?text=${encodedMessage}`, '_blank');
    };

    const handleQuickView = (pkg) => {
        setSelectedPackage(pkg);
    };

    const filteredPackages = packages.filter(pkg => {
        if (filters.package_type && pkg.package_type !== filters.package_type) {
            return false;
        }
        if (filters.destination && !pkg.destination.toLowerCase().includes(filters.destination.toLowerCase())) {
            return false;
        }
        if (filters.min_duration && pkg.duration_days < parseInt(filters.min_duration)) {
            return false;
        }
        if (filters.max_duration && pkg.duration_days > parseInt(filters.max_duration)) {
            return false;
        }
        const price = pkg.final_price || pkg.price;
        if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
            return false;
        }
        return true;
    });

    const sortedPackages = [...filteredPackages].sort((a, b) => {
        const priceA = a.final_price || a.price;
        const priceB = b.final_price || b.price;
        
        switch (sortBy) {
            case 'price-low':
                return priceA - priceB;
            case 'price-high':
                return priceB - priceA;
            case 'duration':
                return b.duration_days - a.duration_days;
            default:
                return 0;
        }
    });

    const packageTypes = ['family', 'honeymoon', 'adventure', 'luxury', 'budget', 'group', 'spiritual'];
    const durations = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center items-center py-20">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto mb-4"></div>
                            <p className="text-gray-600 text-lg">Discovering Amazing Tours...</p>
                            <p className="text-gray-500 text-sm mt-2">Loading exclusive travel packages</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto mt-12">
                        <div className="bg-red-50 border border-red-200 rounded-3xl p-8 text-center">
                            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-red-800 mb-2">Connection Issue</h3>
                            <p className="text-red-600 mb-6">{error}</p>
                            <button 
                                onClick={fetchPackages}
                                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105"
                            >
                                <i className="fas fa-redo mr-2"></i>
                                Try Again
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Hero Section with Image Background */}
            <section 
                className="relative py-24 text-white overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
                    <div className="absolute top-40 right-20 w-6 h-6 bg-white/30 rounded-full animate-pulse animation-delay-1000"></div>
                    <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-yellow-300 rounded-full animate-pulse animation-delay-2000"></div>
                    <div className="absolute bottom-20 right-1/3 w-5 h-5 bg-white/20 rounded-full animate-pulse animation-delay-3000"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 bg-yellow-400 mr-4"></div>
                            <span className="text-yellow-400 font-semibold tracking-widest">PREMIUM TOUR PACKAGES</span>
                            <div className="w-16 h-1 bg-yellow-400 ml-4"></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Tour Packages
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
                            Discover amazing tour packages with detailed itineraries and all-inclusive deals for your perfect getaway
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                            <button 
                                onClick={() => setShowFilters(!showFilters)}
                                className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-2xl"
                            >
                                <i className="fas fa-filter mr-3"></i>
                                {showFilters ? 'Hide Filters' : 'Show Filters'}
                            </button>
                            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                                <i className="fas fa-crown mr-3"></i>
                                Premium Collection
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto border-t border-white/20 pt-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">{packages.length}+</div>
                                <div className="text-white/80 text-sm">Tour Packages</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">4.8⭐</div>
                                <div className="text-white/80 text-sm">Average Rating</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
                                <div className="text-white/80 text-sm">Support</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">Instant</div>
                                <div className="text-white/80 text-sm">WhatsApp Booking</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters Section */}
            {showFilters && (
                <section className="bg-white/95 backdrop-blur-lg border-b border-gray-200 py-8 sticky top-0 z-40 shadow-lg">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-tag mr-2 text-yellow-500"></i>
                                    Package Type
                                </label>
                                <select
                                    className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors appearance-none bg-white"
                                    value={filters.package_type}
                                    onChange={(e) => setFilters({...filters, package_type: e.target.value})}
                                >
                                    <option value="">All Types</option>
                                    {packageTypes.map(type => (
                                        <option key={type} value={type}>
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-map-marker-alt mr-2 text-yellow-500"></i>
                                    Destination
                                </label>
                                <input
                                    type="text"
                                    placeholder="Rishikesh, Mussoorie, Nainital..."
                                    className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                                    value={filters.destination}
                                    onChange={(e) => setFilters({...filters, destination: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-indian-rupee-sign mr-2 text-yellow-500"></i>
                                    Price Range
                                </label>
                                <div className="flex items-center space-x-4">
                                    <span className="text-gray-600 text-sm">₹{filters.priceRange[0].toLocaleString()}</span>
                                    <input
                                        type="range"
                                        min="0"
                                        max="50000"
                                        step="1000"
                                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                                        value={filters.priceRange[1]}
                                        onChange={(e) => setFilters({...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)]})}
                                    />
                                    <span className="text-gray-600 text-sm">₹{filters.priceRange[1].toLocaleString()}</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-sort mr-2 text-yellow-500"></i>
                                    Sort By
                                </label>
                                <select
                                    className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors appearance-none bg-white"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="duration">Longest Duration</option>
                                </select>
                            </div>
                        </div>
                        
                        {/* Additional Filters Row */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-calendar mr-2 text-yellow-500"></i>
                                    Min Duration (Days)
                                </label>
                                <select
                                    className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                                    value={filters.min_duration}
                                    onChange={(e) => setFilters({...filters, min_duration: e.target.value})}
                                >
                                    <option value="">Any Duration</option>
                                    {durations.map(duration => (
                                        <option key={duration} value={duration}>
                                            {duration} {duration === '10+' ? 'Days+' : 'Days'}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-calendar-alt mr-2 text-yellow-500"></i>
                                    Max Duration (Days)
                                </label>
                                <select
                                    className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                                    value={filters.max_duration}
                                    onChange={(e) => setFilters({...filters, max_duration: e.target.value})}
                                >
                                    <option value="">Any Duration</option>
                                    {durations.map(duration => (
                                        <option key={duration} value={duration}>
                                            {duration} {duration === '10+' ? 'Days+' : 'Days'}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex items-end">
                                <button 
                                    onClick={() => setFilters({
                                        package_type: '',
                                        destination: '',
                                        min_duration: '',
                                        max_duration: '',
                                        priceRange: [0, 50000]
                                    })}
                                    className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                                >
                                    <i className="fas fa-times mr-2"></i>
                                    Clear All Filters
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Packages Grid */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800">
                                {filteredPackages.length} Tour Packages Found
                            </h2>
                            <p className="text-gray-600">Perfect getaways for every type of traveler</p>
                        </div>
                        <div className="text-sm text-gray-500">
                            Sorted by: <span className="font-semibold text-yellow-600">
                                {sortBy === 'featured' ? 'Featured' : 
                                 sortBy === 'price-low' ? 'Price: Low to High' :
                                 sortBy === 'price-high' ? 'Price: High to Low' : 'Longest Duration'}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {sortedPackages.map((pkg) => {
                            const price = pkg.final_price || pkg.price;
                            const discountPercentage = pkg.discount_percentage || pkg.discount;

                            return (
                                <div 
                                    key={pkg.id} 
                                    className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                                >
                                    {/* Package Image */}
                                    <div className="relative overflow-hidden">
                                        <img 
                                            src={getImageUrl(pkg.image_url)}
                                            alt={pkg.name}
                                            className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                                            onError={(e) => {
                                                e.target.src = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                                            }}
                                        />
                                        
                                        {/* Badges */}
                                        <div className="absolute top-4 right-4 flex flex-col gap-2">
                                            {discountPercentage > 0 && (
                                                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                                    {discountPercentage}% OFF
                                                </span>
                                            )}
                                            {pkg.featured && (
                                                <span className="bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                                    Featured
                                                </span>
                                            )}
                                            <span className={`px-3 py-1 rounded-full text-sm font-bold shadow-lg ${
                                                pkg.package_type === 'luxury' ? 'bg-purple-500 text-white' :
                                                pkg.package_type === 'adventure' ? 'bg-green-500 text-white' :
                                                pkg.package_type === 'honeymoon' ? 'bg-pink-500 text-white' :
                                                'bg-blue-500 text-white'
                                            }`}>
                                                {pkg.package_type}
                                            </span>
                                        </div>

                                        {/* Duration */}
                                        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-2xl backdrop-blur-sm">
                                            <div className="flex items-center">
                                                <i className="fas fa-calendar text-yellow-400 mr-2"></i>
                                                <span className="font-bold">{pkg.duration_days}D/{pkg.duration_nights}N</span>
                                            </div>
                                        </div>

                                        {/* Quick View Overlay */}
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <button 
                                                onClick={() => handleQuickView(pkg)}
                                                className="bg-white text-gray-900 px-6 py-3 rounded-2xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
                                            >
                                                <i className="fas fa-eye mr-2"></i>
                                                Quick View
                                            </button>
                                        </div>
                                    </div>
                                    
                                    {/* Package Details */}
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-800 mb-2">{pkg.name}</h3>
                                                <div className="flex items-center text-gray-600 mb-1">
                                                    <i className="fas fa-map-marker-alt text-yellow-500 mr-2"></i>
                                                    <span>{pkg.destination}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                {discountPercentage > 0 ? (
                                                    <>
                                                        <div className="text-2xl font-bold text-yellow-600">
                                                            ₹{price.toLocaleString()}
                                                        </div>
                                                        <div className="text-sm text-gray-500 line-through">
                                                            ₹{pkg.price?.toLocaleString()}
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="text-2xl font-bold text-yellow-600">
                                                        ₹{price.toLocaleString()}
                                                    </div>
                                                )}
                                                <div className="text-xs text-gray-500">per person</div>
                                            </div>
                                        </div>
                                        
                                        <p className="text-gray-600 mb-4 line-clamp-2">{pkg.description}</p>
                                        
                                        {/* Package Details */}
                                        <div className="grid grid-cols-2 gap-3 mb-4">
                                            <div className="flex items-center text-sm text-gray-600">
                                                <i className="fas fa-users text-gray-400 mr-2 w-4"></i>
                                                {pkg.max_people} People
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <i className="fas fa-tag text-gray-400 mr-2 w-4"></i>
                                                {pkg.package_type}
                                            </div>
                                        </div>
                                        
                                        {/* Inclusions */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {pkg.hotel_included && (
                                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Hotel</span>
                                            )}
                                            {pkg.meals_included && (
                                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Meals</span>
                                            )}
                                            {pkg.transport_included && (
                                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Transport</span>
                                            )}
                                            {pkg.guide_included && (
                                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Guide</span>
                                            )}
                                            {pkg.activities_included && (
                                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Activities</span>
                                            )}
                                        </div>
                                        
                                        {/* Action Buttons */}
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={() => handleWhatsAppBooking(pkg)}
                                                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 px-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                                            >
                                                <i className="fab fa-whatsapp mr-2 text-lg"></i>
                                                Instant Booking
                                            </button>
                                            
                                            <button 
                                                onClick={() => handleQuickView(pkg)}
                                                className="w-12 h-12 border-2 border-gray-300 rounded-2xl flex items-center justify-center hover:border-yellow-500 hover:text-yellow-500 transition duration-300 hover:scale-105"
                                            >
                                                <i className="fas fa-eye"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {sortedPackages.length === 0 && (
                        <div className="text-center py-16">
                            <div className="w-32 h-32 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <i className="fas fa-suitcase text-4xl text-gray-400"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No Packages Found</h3>
                            <p className="text-gray-500 mb-6">Try adjusting your filters to discover more tour packages.</p>
                            <button 
                                onClick={() => setFilters({
                                    package_type: '',
                                    destination: '',
                                    min_duration: '',
                                    max_duration: '',
                                    priceRange: [0, 50000]
                                })}
                                className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 transform hover:scale-105"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Quick View Modal */}
            {selectedPackage && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="relative">
                            <button 
                                onClick={() => setSelectedPackage(null)}
                                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center z-10 hover:bg-white transition duration-300 shadow-lg"
                            >
                                <i className="fas fa-times text-gray-600"></i>
                            </button>
                            <img 
                                src={getImageUrl(selectedPackage.image_url)}
                                alt={selectedPackage.name}
                                className="w-full h-64 object-cover"
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                                }}
                            />
                        </div>
                        <div className="p-8">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedPackage.name}</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div>
                                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">{selectedPackage.description}</p>
                                    <div className="space-y-4">
                                        <div className="flex items-center">
                                            <i className="fas fa-map-marker-alt text-yellow-500 mr-3 text-xl"></i>
                                            <span className="text-gray-700 font-semibold">{selectedPackage.destination}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <i className="fas fa-calendar text-yellow-500 mr-3 text-xl"></i>
                                            <span className="text-gray-700 font-semibold">{selectedPackage.duration_days} Days / {selectedPackage.duration_nights} Nights</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-gray-50 p-4 rounded-2xl">
                                                <div className="text-sm text-gray-500">Package Type</div>
                                                <div className="font-semibold">{selectedPackage.package_type}</div>
                                            </div>
                                            <div className="bg-gray-50 p-4 rounded-2xl">
                                                <div className="text-sm text-gray-500">Max People</div>
                                                <div className="font-semibold">{selectedPackage.max_people}</div>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedPackage.hotel_included && (
                                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Hotel Included</span>
                                            )}
                                            {selectedPackage.meals_included && (
                                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Meals Included</span>
                                            )}
                                            {selectedPackage.transport_included && (
                                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Transport Included</span>
                                            )}
                                            {selectedPackage.guide_included && (
                                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Guide Included</span>
                                            )}
                                            {selectedPackage.activities_included && (
                                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Activities Included</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                                        <div className="text-center mb-6">
                                            {selectedPackage.discount_percentage > 0 ? (
                                                <>
                                                    <div className="text-4xl font-bold text-yellow-600 mb-2">
                                                        ₹{(selectedPackage.final_price || selectedPackage.price).toLocaleString()}
                                                    </div>
                                                    <div className="text-lg text-gray-500 line-through">
                                                        ₹{selectedPackage.price?.toLocaleString()}
                                                    </div>
                                                    <div className="text-sm text-green-600 font-semibold">
                                                        Save {selectedPackage.discount_percentage}%
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-4xl font-bold text-yellow-600">
                                                    ₹{(selectedPackage.final_price || selectedPackage.price).toLocaleString()}
                                                </div>
                                            )}
                                            <div className="text-gray-500">per person</div>
                                        </div>
                                        <button
                                            onClick={() => handleWhatsAppBooking(selectedPackage)}
                                            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                                        >
                                            <i className="fab fa-whatsapp mr-3 text-xl"></i>
                                            Book on WhatsApp
                                        </button>
                                        <p className="text-center text-gray-500 text-sm mt-3">
                                            Instant confirmation • Best price guaranteed • All inclusive
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Packages;