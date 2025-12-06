import React, { useState, useEffect } from 'react';
import { hotelService } from '../services/api';

const Hotels = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        destination: '',
        priceRange: [0, 50000],
        amenities: [],
        type: ''
    });
    const [sortBy, setSortBy] = useState('featured');
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchHotels();
    }, []);

    const fetchHotels = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await hotelService.getAllHotels();
            
            if (response.data.success) {
                // Add mock data for demonstration
                const enhancedHotels = response.data.data.map(hotel => ({
                    ...hotel,
                    rating: Math.random() * 1 + 4, // 4-5 star ratings
                    reviews: Math.floor(Math.random() * 500) + 50,
                    amenities: ['Spa', 'Yoga', 'Pool', 'Restaurant', 'WiFi'].slice(0, Math.floor(Math.random() * 4) + 2),
                    badge: ['Best Seller', 'Luxury', 'Eco Friendly', 'Award Winning'][Math.floor(Math.random() * 4)],
                    discount: Math.random() > 0.5 ? Math.floor(Math.random() * 30) + 10 : 0
                }));
                setHotels(enhancedHotels);
            } else {
                setError(response.data.message || 'Failed to fetch hotels');
            }
        } catch (err) {
            console.error('Hotels fetch error:', err);
            // Mock data for demonstration
            const mockHotels = [
                {
                    id: 1,
                    name: "The Yoga Sthali Retreat",
                    location: "Rishikesh, Uttarakhand",
                    price: 12999,
                    description: "Luxury yoga retreat with panoramic mountain views and authentic Ayurvedic treatments.",
                    image_url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                    rating: 4.8,
                    reviews: 428,
                    amenities: ['Spa', 'Yoga Shala', 'Organic Cafe', 'Pool'],
                    badge: 'Best Seller',
                    discount: 20
                },
                {
                    id: 2,
                    name: "Pebbles Luxury Resort",
                    location: "Rishikesh, Uttarakhand",
                    price: 18499,
                    description: "Premium riverfront resort offering adventure sports and luxury accommodations.",
                    image_url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                    rating: 4.9,
                    reviews: 356,
                    amenities: ['River Access', 'Adventure Sports', 'Fine Dining', 'Spa'],
                    badge: 'Luxury',
                    discount: 15
                },
                {
                    id: 3,
                    name: "Ekaanta Boutique Stay",
                    location: "Haridwar, Uttarakhand",
                    price: 8999,
                    description: "Designer retreat focusing on meditation and spiritual wellness in serene surroundings.",
                    image_url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                    rating: 4.7,
                    reviews: 289,
                    amenities: ['Meditation', 'Ayurveda', 'Library', 'Garden'],
                    badge: 'Eco Luxury',
                    discount: 18
                },
                {
                    id: 4,
                    name: "Ganga View Heritage",
                    location: "Devprayag, Uttarakhand",
                    price: 14999,
                    description: "Heritage resort with traditional architecture and modern luxury amenities.",
                    image_url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                    rating: 4.6,
                    reviews: 312,
                    amenities: ['River Access', 'Cultural Shows', 'Trekking', 'Camping'],
                    badge: 'Heritage',
                    discount: 12
                },
                {
                    id: 5,
                    name: "Himalayan Serenity Resort",
                    location: "Mussoorie, Uttarakhand",
                    price: 16999,
                    description: "Mountain resort with breathtaking views and premium wellness facilities.",
                    image_url: "https://images.unsplash.com/photo-1588418076147-8e56c8f87470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                    rating: 4.8,
                    reviews: 398,
                    amenities: ['Mountain View', 'Spa', 'Fine Dining', 'Adventure'],
                    badge: 'Premium',
                    discount: 25
                },
                {
                    id: 6,
                    name: "Sacred River Sanctuary",
                    location: "Haridwar, Uttarakhand",
                    price: 10999,
                    description: "Spiritual sanctuary offering yoga, meditation and cultural experiences.",
                    image_url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                    rating: 4.7,
                    reviews: 275,
                    amenities: ['Yoga', 'Meditation', 'Temple Access', 'Cultural'],
                    badge: 'Spiritual',
                    discount: 15
                }
            ];
            setHotels(mockHotels);
        } finally {
            setLoading(false);
        }
    };

    const handleWhatsAppBooking = (hotel) => {
        const message = `Namaste! 🙏\n\nI'm interested in booking *${hotel.name}* at *${hotel.location}*.\n\n*Package Details:*\n• Hotel: ${hotel.name}\n• Location: ${hotel.location}\n• Price: ₹${hotel.price.toLocaleString()} per night\n• Rating: ${hotel.rating} ⭐\n\nPlease provide availability and booking procedure. Thank you!`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/918410532027?text=${encodedMessage}`, '_blank');
    };

    const handleQuickView = (hotel) => {
        setSelectedHotel(hotel);
    };

    const filteredHotels = hotels.filter(hotel => {
        if (filters.destination && !hotel.location.toLowerCase().includes(filters.destination.toLowerCase())) {
            return false;
        }
        if (hotel.price < filters.priceRange[0] || hotel.price > filters.priceRange[1]) {
            return false;
        }
        if (filters.type && !hotel.name.toLowerCase().includes(filters.type.toLowerCase())) {
            return false;
        }
        return true;
    });

    const sortedHotels = [...filteredHotels].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });

    const amenitiesList = ['Spa', 'Yoga', 'Pool', 'Restaurant', 'WiFi', 'Parking', 'Gym', 'Beach Access'];

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center items-center py-20">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto mb-4"></div>
                            <p className="text-gray-600 text-lg">Discovering Luxury Retreats...</p>
                            <p className="text-gray-500 text-sm mt-2">Loading exclusive Himalayan stays</p>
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
                                onClick={fetchHotels}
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
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1646860529847-678fa12089ae?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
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
                            <span className="text-yellow-400 font-semibold tracking-widest">PREMIUM HIMALAYAN RETREATS</span>
                            <div className="w-16 h-1 bg-yellow-400 ml-4"></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Luxury Stays
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
                            Discover handpicked Himalayan retreats where luxury meets spirituality in the sacred lands of Uttarakhand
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
                                <div className="text-3xl font-bold text-yellow-400 mb-2">{hotels.length}+</div>
                                <div className="text-white/80 text-sm">Luxury Stays</div>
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
                                    <i className="fas fa-search-location mr-2 text-yellow-500"></i>
                                    Destination
                                </label>
                                <input
                                    type="text"
                                    placeholder="Rishikesh, Haridwar, Mussoorie..."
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
                                    <option value="rating">Highest Rated</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <i className="fas fa-star mr-2 text-yellow-500"></i>
                                    Amenities
                                </label>
                                <select
                                    className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                                    onChange={(e) => {
                                        if (e.target.value) {
                                            setFilters({...filters, amenities: [...filters.amenities, e.target.value]});
                                            e.target.value = '';
                                        }
                                    }}
                                >
                                    <option value="">Select Amenities</option>
                                    {amenitiesList.map(amenity => (
                                        <option key={amenity} value={amenity}>{amenity}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        
                        {/* Selected Amenities */}
                        {filters.amenities.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {filters.amenities.map((amenity, index) => (
                                    <span 
                                        key={index}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm flex items-center"
                                    >
                                        {amenity}
                                        <button 
                                            onClick={() => setFilters({
                                                ...filters, 
                                                amenities: filters.amenities.filter(a => a !== amenity)
                                            })}
                                            className="ml-2 hover:text-gray-200"
                                        >
                                            <i className="fas fa-times text-xs"></i>
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Hotels Grid */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800">
                                {filteredHotels.length} Luxury Stays Found
                            </h2>
                            <p className="text-gray-600">In the serene Himalayas of Uttarakhand</p>
                        </div>
                        <div className="text-sm text-gray-500">
                            Sorted by: <span className="font-semibold text-yellow-600">
                                {sortBy === 'featured' ? 'Featured' : 
                                 sortBy === 'price-low' ? 'Price: Low to High' :
                                 sortBy === 'price-high' ? 'Price: High to Low' : 'Highest Rated'}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {sortedHotels.map((hotel) => (
                            <div 
                                key={hotel.id} 
                                className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                            >
                                {/* Hotel Image */}
                                <div className="relative overflow-hidden">
                                    <img 
                                        src={hotel.image_url?.startsWith('/') ? `http://localhost:8000${hotel.image_url}` : hotel.image_url}
                                        alt={hotel.name}
                                        className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                                        }}
                                    />
                                    
                                    {/* Badges */}
                                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                                        {hotel.discount > 0 && (
                                            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                                {hotel.discount}% OFF
                                            </span>
                                        )}
                                        <span className={`px-3 py-1 rounded-full text-sm font-bold shadow-lg ${
                                            hotel.badge === 'Best Seller' ? 'bg-green-500 text-white' :
                                            hotel.badge === 'Luxury' ? 'bg-purple-500 text-white' :
                                            hotel.badge === 'Eco Luxury' ? 'bg-emerald-500 text-white' :
                                            'bg-orange-500 text-white'
                                        }`}>
                                            {hotel.badge}
                                        </span>
                                    </div>

                                    {/* Rating */}
                                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-2xl backdrop-blur-sm">
                                        <div className="flex items-center">
                                            <span className="text-yellow-400 mr-1 font-bold">{hotel.rating}</span>
                                            <i className="fas fa-star text-yellow-400 mr-2"></i>
                                            <span className="text-sm">({hotel.reviews} reviews)</span>
                                        </div>
                                    </div>

                                    {/* Quick View Overlay */}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <button 
                                            onClick={() => handleQuickView(hotel)}
                                            className="bg-white text-gray-900 px-6 py-3 rounded-2xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
                                        >
                                            <i className="fas fa-eye mr-2"></i>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                
                                {/* Hotel Details */}
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-gray-800 mb-2">{hotel.name}</h3>
                                            <div className="flex items-center text-gray-600 mb-1">
                                                <i className="fas fa-map-marker-alt text-yellow-500 mr-2"></i>
                                                <span>{hotel.location}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {hotel.discount > 0 ? (
                                                <>
                                                    <div className="text-2xl font-bold text-yellow-600">
                                                        ₹{(hotel.price * (1 - hotel.discount/100)).toLocaleString()}
                                                    </div>
                                                    <div className="text-sm text-gray-500 line-through">
                                                        ₹{hotel.price.toLocaleString()}
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-2xl font-bold text-yellow-600">
                                                    ₹{hotel.price.toLocaleString()}
                                                </div>
                                            )}
                                            <div className="text-xs text-gray-500">per night</div>
                                        </div>
                                    </div>
                                    
                                    <p className="text-gray-600 mb-4 line-clamp-2">{hotel.description}</p>
                                    
                                    {/* Amenities */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {hotel.amenities?.slice(0, 3).map((amenity, index) => (
                                            <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                                {amenity}
                                            </span>
                                        ))}
                                        {hotel.amenities?.length > 3 && (
                                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                                +{hotel.amenities.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                    
                                    {/* Action Buttons */}
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => handleWhatsAppBooking(hotel)}
                                            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 px-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                                        >
                                            <i className="fab fa-whatsapp mr-2 text-lg"></i>
                                            Instant Booking
                                        </button>
                                        
                                        <button 
                                            onClick={() => handleQuickView(hotel)}
                                            className="w-12 h-12 border-2 border-gray-300 rounded-2xl flex items-center justify-center hover:border-yellow-500 hover:text-yellow-500 transition duration-300 hover:scale-105"
                                        >
                                            <i className="fas fa-eye"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {sortedHotels.length === 0 && (
                        <div className="text-center py-16">
                            <div className="w-32 h-32 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <i className="fas fa-hotel text-4xl text-gray-400"></i>
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No Retreats Found</h3>
                            <p className="text-gray-500 mb-6">Try adjusting your filters to discover more luxury stays.</p>
                            <button 
                                onClick={() => setFilters({ destination: '', priceRange: [0, 50000], amenities: [], type: '' })}
                                className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 transform hover:scale-105"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Quick View Modal */}
            {selectedHotel && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="relative">
                            <button 
                                onClick={() => setSelectedHotel(null)}
                                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center z-10 hover:bg-white transition duration-300 shadow-lg"
                            >
                                <i className="fas fa-times text-gray-600"></i>
                            </button>
                            <img 
                                src={selectedHotel.image_url?.startsWith('/') ? `http://localhost:8000${selectedHotel.image_url}` : selectedHotel.image_url}
                                alt={selectedHotel.name}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                        <div className="p-8">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedHotel.name}</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div>
                                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">{selectedHotel.description}</p>
                                    <div className="space-y-4">
                                        <div className="flex items-center">
                                            <i className="fas fa-map-marker-alt text-yellow-500 mr-3 text-xl"></i>
                                            <span className="text-gray-700 font-semibold">{selectedHotel.location}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <i className="fas fa-star text-yellow-400 mr-3 text-xl"></i>
                                            <span className="text-gray-700 font-semibold">{selectedHotel.rating} Rating ({selectedHotel.reviews} reviews)</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedHotel.amenities?.map((amenity, index) => (
                                                <span key={index} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                                                    {amenity}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                                        <div className="text-center mb-6">
                                            {selectedHotel.discount > 0 ? (
                                                <>
                                                    <div className="text-4xl font-bold text-yellow-600 mb-2">
                                                        ₹{(selectedHotel.price * (1 - selectedHotel.discount/100)).toLocaleString()}
                                                    </div>
                                                    <div className="text-lg text-gray-500 line-through">
                                                        ₹{selectedHotel.price.toLocaleString()}
                                                    </div>
                                                    <div className="text-sm text-green-600 font-semibold">
                                                        Save {selectedHotel.discount}%
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-4xl font-bold text-yellow-600">
                                                    ₹{selectedHotel.price.toLocaleString()}
                                                </div>
                                            )}
                                            <div className="text-gray-500">per night</div>
                                        </div>
                                        <button
                                            onClick={() => handleWhatsAppBooking(selectedHotel)}
                                            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                                        >
                                            <i className="fab fa-whatsapp mr-3 text-xl"></i>
                                            Book on WhatsApp
                                        </button>
                                        <p className="text-center text-gray-500 text-sm mt-3">
                                            Instant confirmation • Best price guaranteed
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

export default Hotels;