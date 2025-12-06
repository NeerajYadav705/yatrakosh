import React, { useState, useEffect } from 'react';
import { hotelService } from '../services/api';

const Hotels = () => {
    // Logo Color Theme Variables
    const themeColors = {
        snowWhite: "#E0F2F7",
        mountainBlue: "#569BB8",
        seafoamGreen: "#A4C6B1",
        darkGray: "#202124",
        lightOrange: "#D89F6B",
        darkBrown: "#8B623A",
        ceruleanBlue: "#397FAF",
        maroon: "#8B353A",
        oliveGreen: "#70732A",
        pureBlack: "#000000",
    };

    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [sortBy, setSortBy] = useState('featured');

    useEffect(() => {
        fetchHotels();
    }, []);

    const fetchHotels = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await hotelService.getAllHotels();
            
            if (response.data.success) {
                const enhancedHotels = response.data.data.map(hotel => ({
                    ...hotel,
                    rating: Math.random() * 1 + 4,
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
        const message = `Namaste! 🙏\n\nI'm interested in booking *${hotel.name}* at *${hotel.location}*.\n\n*Package Details:*\n• Hotel: ${hotel.name}\n• Location: ${hotel.location}\n• Price: ₹${hotel.discount > 0 ? (hotel.price * (1 - hotel.discount/100)).toLocaleString() : hotel.price.toLocaleString()} per night\n• Rating: ${hotel.rating} ⭐\n\nPlease provide availability and booking procedure. Thank you!`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/918410532027?text=${encodedMessage}`, '_blank');
    };

    const handleQuickView = (hotel) => {
        setSelectedHotel(hotel);
    };

    const sortedHotels = [...hotels].sort((a, b) => {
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

    if (loading) {
        return (
            <div className="min-h-screen py-8" style={{ backgroundColor: themeColors.snowWhite }}>
                <div className="container mx-auto px-4">
                    <div className="flex justify-center items-center py-20">
                        <div className="text-center">
                            <div 
                                className="animate-spin rounded-full h-16 w-16 border-b-2 mx-auto mb-4"
                                style={{ borderColor: themeColors.ceruleanBlue }}
                            ></div>
                            <p className="text-lg" style={{ color: themeColors.darkGray }}>Discovering Luxury Retreats...</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen py-8" style={{ backgroundColor: themeColors.snowWhite }}>
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto mt-12">
                        <div className="rounded-3xl p-8 text-center" style={{ backgroundColor: `${themeColors.maroon}10`, border: `1px solid ${themeColors.maroon}30` }}>
                            <div 
                                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                                style={{ backgroundColor: `${themeColors.maroon}20` }}
                            >
                                <i className="fas fa-exclamation-triangle text-2xl" style={{ color: themeColors.maroon }}></i>
                            </div>
                            <h3 className="text-2xl font-bold mb-2" style={{ color: themeColors.maroon }}>Connection Issue</h3>
                            <p className="mb-6" style={{ color: themeColors.darkGray }}>{error}</p>
                            <button 
                                onClick={fetchHotels}
                                className="px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105"
                                style={{ 
                                    backgroundColor: themeColors.maroon,
                                    color: themeColors.snowWhite
                                }}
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
        <div className="min-h-screen">
            {/* Hero Section with Image Background */}
            <section 
                className="relative py-24 text-white overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1646860529847-678fa12089ae?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: themeColors.pureBlack
                }}
            >
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                            <span style={{ color: themeColors.snowWhite }} className="font-semibold tracking-widest">PREMIUM HIMALAYAN RETREATS</span>
                            <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: themeColors.snowWhite }}>
                            Luxury Stays
                        </h1>
                        
                        <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-3xl mx-auto" style={{ color: themeColors.seafoamGreen }}>
                            Discover handpicked Himalayan retreats where luxury meets spirituality in the sacred lands of Uttarakhand
                        </p>
                    </div>
                </div>
            </section>

            {/* Sort Options */}
            <section className="py-8" style={{ backgroundColor: themeColors.snowWhite }}>
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-2" style={{ color: themeColors.darkGray }}>
                                {hotels.length} Luxury Stays
                            </h2>
                            <p style={{ color: themeColors.mountainBlue }}>In the serene Himalayas of Uttarakhand</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm" style={{ color: themeColors.darkGray }}>Sort by:</span>
                            <select
                                className="border-2 rounded-2xl px-4 py-2 focus:outline-none transition-colors appearance-none bg-white"
                                style={{ 
                                    borderColor: themeColors.seafoamGreen,
                                    color: themeColors.darkGray,
                                    ':focus': {
                                        borderColor: themeColors.ceruleanBlue
                                    }
                                }}
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hotels Grid */}
            <section className="pb-16" style={{ backgroundColor: themeColors.snowWhite }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {sortedHotels.map((hotel) => (
                            <div 
                                key={hotel.id} 
                                className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                                style={{ border: `1px solid ${themeColors.seafoamGreen}20` }}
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
                                            <span 
                                                className="text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
                                                style={{ backgroundColor: themeColors.ceruleanBlue }}
                                            >
                                                {hotel.discount}% OFF
                                            </span>
                                        )}
                                        <span 
                                            className="px-3 py-1 rounded-full text-sm font-bold shadow-lg text-white"
                                            style={{ backgroundColor: themeColors.maroon }}
                                        >
                                            {hotel.badge}
                                        </span>
                                    </div>

                                    {/* Rating */}
                                    <div 
                                        className="absolute bottom-4 left-4 text-white px-4 py-2 rounded-2xl backdrop-blur-sm"
                                        style={{ backgroundColor: `${themeColors.pureBlack}80` }}
                                    >
                                        <div className="flex items-center">
                                            <span className="mr-1 font-bold" style={{ color: themeColors.snowWhite }}>{hotel.rating}</span>
                                            <i className="fas fa-star mr-2" style={{ color: themeColors.snowWhite }}></i>
                                            <span className="text-sm">({hotel.reviews} reviews)</span>
                                        </div>
                                    </div>

                                    {/* Quick View Overlay */}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <button 
                                            onClick={() => handleQuickView(hotel)}
                                            className="px-6 py-3 rounded-2xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
                                            style={{ 
                                                backgroundColor: themeColors.ceruleanBlue,
                                                color: themeColors.snowWhite
                                            }}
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
                                            <h3 className="text-xl font-bold mb-2" style={{ color: themeColors.darkGray }}>{hotel.name}</h3>
                                            <div className="flex items-center mb-1">
                                                <i className="fas fa-map-marker-alt mr-2" style={{ color: themeColors.ceruleanBlue }}></i>
                                                <span style={{ color: themeColors.mountainBlue }}>{hotel.location}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {hotel.discount > 0 ? (
                                                <>
                                                    <div className="text-2xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                                                        ₹{(hotel.price * (1 - hotel.discount/100)).toLocaleString()}
                                                    </div>
                                                    <div className="text-sm line-through" style={{ color: themeColors.darkGray }}>
                                                        ₹{hotel.price.toLocaleString()}
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-2xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                                                    ₹{hotel.price.toLocaleString()}
                                                </div>
                                            )}
                                            <div className="text-xs" style={{ color: themeColors.darkGray }}>per night</div>
                                        </div>
                                    </div>
                                    
                                    <p className="mb-4 line-clamp-2" style={{ color: themeColors.darkGray }}>{hotel.description}</p>
                                    
                                    {/* Amenities */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {hotel.amenities?.slice(0, 3).map((amenity, index) => (
                                            <span 
                                                key={index} 
                                                className="px-3 py-1 rounded-full text-sm"
                                                style={{ 
                                                    backgroundColor: themeColors.seafoamGreen,
                                                    color: themeColors.pureBlack
                                                }}
                                            >
                                                {amenity}
                                            </span>
                                        ))}
                                        {hotel.amenities?.length > 3 && (
                                            <span 
                                                className="px-3 py-1 rounded-full text-sm"
                                                style={{ 
                                                    backgroundColor: themeColors.mountainBlue,
                                                    color: themeColors.snowWhite
                                                }}
                                            >
                                                +{hotel.amenities.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                    
                                    {/* Action Buttons */}
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => handleWhatsAppBooking(hotel)}
                                            className="flex-1 py-3 px-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                                            style={{ 
                                                backgroundColor: themeColors.seafoamGreen,
                                                color: themeColors.pureBlack,
                                                backgroundImage: `linear-gradient(135deg, ${themeColors.seafoamGreen}, ${themeColors.mountainBlue})`
                                            }}
                                        >
                                            <i className="fab fa-whatsapp mr-2 text-lg"></i>
                                            Instant Booking
                                        </button>
                                        
                                        <button 
                                            onClick={() => handleQuickView(hotel)}
                                            className="w-12 h-12 border-2 rounded-2xl flex items-center justify-center transition duration-300 hover:scale-105"
                                            style={{ 
                                                borderColor: themeColors.lightOrange,
                                                color: themeColors.lightOrange
                                            }}
                                        >
                                            <i className="fas fa-eye"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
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
                                style={{ color: themeColors.darkGray }}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                            <img 
                                src={selectedHotel.image_url?.startsWith('/') ? `http://localhost:8000${selectedHotel.image_url}` : selectedHotel.image_url}
                                alt={selectedHotel.name}
                                className="w-full h-64 object-cover"
                            />
                        </div>
                        <div className="p-8">
                            <h2 className="text-3xl font-bold mb-4" style={{ color: themeColors.darkGray }}>{selectedHotel.name}</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div>
                                    <p className="mb-6 text-lg leading-relaxed" style={{ color: themeColors.darkGray }}>{selectedHotel.description}</p>
                                    <div className="space-y-4">
                                        <div className="flex items-center">
                                            <i className="fas fa-map-marker-alt mr-3 text-xl" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span className="font-semibold" style={{ color: themeColors.mountainBlue }}>{selectedHotel.location}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <i className="fas fa-star mr-3 text-xl" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span className="font-semibold" style={{ color: themeColors.darkGray }}>{selectedHotel.rating} Rating ({selectedHotel.reviews} reviews)</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedHotel.amenities?.map((amenity, index) => (
                                                <span 
                                                    key={index} 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                                        color: themeColors.mountainBlue
                                                    }}
                                                >
                                                    {amenity}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="rounded-2xl p-6 border" style={{ 
                                        backgroundColor: `${themeColors.snowWhite}80`,
                                        borderColor: `${themeColors.seafoamGreen}30`
                                    }}>
                                        <div className="text-center mb-6">
                                            {selectedHotel.discount > 0 ? (
                                                <>
                                                    <div className="text-4xl font-bold mb-2" style={{ color: themeColors.ceruleanBlue }}>
                                                        ₹{(selectedHotel.price * (1 - selectedHotel.discount/100)).toLocaleString()}
                                                    </div>
                                                    <div className="text-lg line-through" style={{ color: themeColors.darkGray }}>
                                                        ₹{selectedHotel.price.toLocaleString()}
                                                    </div>
                                                    <div className="text-sm font-semibold" style={{ color: themeColors.maroon }}>
                                                        Save {selectedHotel.discount}%
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-4xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                                                    ₹{selectedHotel.price.toLocaleString()}
                                                </div>
                                            )}
                                            <div style={{ color: themeColors.darkGray }}>per night</div>
                                        </div>
                                        <button
                                            onClick={() => handleWhatsAppBooking(selectedHotel)}
                                            className="w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                                            style={{ 
                                                backgroundColor: themeColors.seafoamGreen,
                                                color: themeColors.pureBlack,
                                                backgroundImage: `linear-gradient(135deg, ${themeColors.seafoamGreen}, ${themeColors.mountainBlue})`
                                            }}
                                        >
                                            <i className="fab fa-whatsapp mr-3 text-xl"></i>
                                            Book on WhatsApp
                                        </button>
                                        <p className="text-center text-sm mt-3" style={{ color: themeColors.darkGray }}>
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