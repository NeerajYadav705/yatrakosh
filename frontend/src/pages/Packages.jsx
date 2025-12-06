import React, { useState, useEffect } from 'react';
import { packageService } from '../services/api';

const Packages = () => {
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

    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [sortBy, setSortBy] = useState('featured');

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await packageService.getAllPackages();
            
            if (response.data.success) {
                // Process the packages with proper image URLs
                const processedPackages = response.data.data.map(pkg => ({
                    ...pkg,
                    // Ensure we have proper image URL from database
                    image_url: getImageUrl(pkg.image_url),
                    // Add rating and reviews for display
                    rating: pkg.rating || Math.random() * 1 + 4,
                    reviews: pkg.reviews || Math.floor(Math.random() * 500) + 50,
                    badge: pkg.badge || ['Featured', 'Popular', 'Best Seller', 'New'][Math.floor(Math.random() * 4)],
                    discount_percentage: pkg.discount_percentage || (pkg.discount || 0),
                    final_price: pkg.final_price || (pkg.price && (pkg.discount_percentage || pkg.discount) ? 
                        Math.round(pkg.price * (1 - (pkg.discount_percentage || pkg.discount)/100)) : pkg.price),
                }));
                setPackages(processedPackages);
            } else {
                setError(response.data.message || 'Failed to fetch packages');
            }
        } catch (err) {
            console.error('Packages fetch error:', err);
            setError('Failed to connect to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Function to properly get image URL from database
    const getImageUrl = (imageUrl) => {
        if (!imageUrl) {
            return null; // Return null if no image URL
        }
        
        // If it's already a full URL
        if (imageUrl.startsWith('http')) {
            return imageUrl;
        }
        
        // If it starts with /, it's probably from the backend
        if (imageUrl.startsWith('/')) {
            return `http://localhost:8000${imageUrl}`;
        }
        
        // Otherwise, assume it's in storage
        return `http://localhost:8000/storage/${imageUrl}`;
    };

    // Handle image error with fallback
    const handleImageError = (e, packageType) => {
        console.log('Image failed to load:', e.target.src);
        e.target.onerror = null; // Prevent infinite loop
        
        // Only show fallback if there's no image from database
        const fallbackImages = {
            adventure: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            honeymoon: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            family: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            spiritual: "https://images.unsplash.com/photo-1588418076147-8e56c8f87470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            luxury: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        };
        
        const fallbackImage = fallbackImages[packageType] || "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
        e.target.src = fallbackImage;
    };

    const handleWhatsAppBooking = (pkg) => {
        const price = pkg.final_price || pkg.price;
        const discountPercentage = pkg.discount_percentage || pkg.discount;
        const message = `Namaste! 🙏\n\nI'm interested in booking the *${pkg.name}* package.\n\n*Package Details:*\n• Package: ${pkg.name}\n• Destination: ${pkg.destination}\n• Duration: ${pkg.duration_days} Days / ${pkg.duration_nights} Nights\n• Type: ${pkg.package_type}\n• Max People: ${pkg.max_people}\n• Price: ₹${price.toLocaleString()}${discountPercentage ? ` (${discountPercentage}% off)` : ''}\n\nPlease provide availability and booking procedure. Thank you!`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/918410532027?text=${encodedMessage}`, '_blank');
    };

    const handleQuickView = (pkg) => {
        setSelectedPackage(pkg);
    };

    const sortedPackages = [...packages].sort((a, b) => {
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
                            <p className="text-lg" style={{ color: themeColors.darkGray }}>
                                Discovering Amazing Tours...
                            </p>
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
                        <div 
                            className="rounded-3xl p-8 text-center"
                            style={{ 
                                backgroundColor: `${themeColors.maroon}10`, 
                                border: `1px solid ${themeColors.maroon}30` 
                            }}
                        >
                            <div 
                                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                                style={{ backgroundColor: `${themeColors.maroon}20` }}
                            >
                                <i 
                                    className="fas fa-exclamation-triangle text-2xl"
                                    style={{ color: themeColors.maroon }}
                                ></i>
                            </div>
                            <h3 className="text-2xl font-bold mb-2" style={{ color: themeColors.maroon }}>
                                Connection Issue
                            </h3>
                            <p className="mb-6" style={{ color: themeColors.darkGray }}>{error}</p>
                            <button 
                                onClick={fetchPackages}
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
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: themeColors.pureBlack,
                }}
            >
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                            <span style={{ color: themeColors.snowWhite }} className="font-semibold tracking-widest">PREMIUM TOUR PACKAGES</span>
                            <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: themeColors.snowWhite }}>
                            Tour Packages
                        </h1>
                        
                        <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-3xl mx-auto" style={{ color: themeColors.seafoamGreen }}>
                            Discover amazing tour packages with detailed itineraries and all-inclusive deals for your perfect getaway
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
                                {packages.length} Tour Packages
                            </h2>
                            <p style={{ color: themeColors.mountainBlue }}>Perfect getaways for every type of traveler</p>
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
                                <option value="duration">Longest Duration</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Packages Grid */}
            <section className="pb-16" style={{ backgroundColor: themeColors.snowWhite }}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {sortedPackages.map((pkg) => {
                            const price = pkg.final_price || pkg.price;
                            const discountPercentage = pkg.discount_percentage || pkg.discount;

                            return (
                                <div 
                                    key={pkg.id} 
                                    className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                                    style={{ border: `1px solid ${themeColors.seafoamGreen}20` }}
                                >
                                    {/* Package Image */}
                                    <div className="relative overflow-hidden">
                                        {pkg.image_url ? (
                                            <img 
                                                src={pkg.image_url}
                                                alt={pkg.name}
                                                className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                                                onError={(e) => handleImageError(e, pkg.package_type)}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-64 flex items-center justify-center" style={{ backgroundColor: themeColors.seafoamGreen }}>
                                                <i className="fas fa-suitcase text-4xl" style={{ color: themeColors.snowWhite }}></i>
                                            </div>
                                        )}
                                        
                                        {/* Badges */}
                                        <div className="absolute top-4 right-4 flex flex-col gap-2">
                                            {discountPercentage > 0 && (
                                                <span 
                                                    className="text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
                                                    style={{ backgroundColor: themeColors.ceruleanBlue }}
                                                >
                                                    {discountPercentage}% OFF
                                                </span>
                                            )}
                                            {pkg.badge && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm font-bold shadow-lg text-white"
                                                    style={{ backgroundColor: themeColors.maroon }}
                                                >
                                                    {pkg.badge}
                                                </span>
                                            )}
                                            <span 
                                                className="px-3 py-1 rounded-full text-sm font-bold shadow-lg text-white"
                                                style={{ backgroundColor: themeColors.mountainBlue }}
                                            >
                                                {pkg.package_type}
                                            </span>
                                        </div>

                                        {/* Duration */}
                                        <div 
                                            className="absolute bottom-4 left-4 text-white px-4 py-2 rounded-2xl backdrop-blur-sm"
                                            style={{ backgroundColor: `${themeColors.pureBlack}80` }}
                                        >
                                            <div className="flex items-center">
                                                <i className="fas fa-calendar mr-2" style={{ color: themeColors.snowWhite }}></i>
                                                <span className="font-bold">{pkg.duration_days}D/{pkg.duration_nights}N</span>
                                            </div>
                                        </div>

                                        {/* Quick View Overlay */}
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <button 
                                                onClick={() => handleQuickView(pkg)}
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
                                    
                                    {/* Package Details */}
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold mb-2" style={{ color: themeColors.darkGray }}>{pkg.name}</h3>
                                                <div className="flex items-center mb-1">
                                                    <i className="fas fa-map-marker-alt mr-2" style={{ color: themeColors.ceruleanBlue }}></i>
                                                    <span style={{ color: themeColors.mountainBlue }}>{pkg.destination}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                {discountPercentage > 0 ? (
                                                    <>
                                                        <div className="text-2xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                                                            ₹{price.toLocaleString()}
                                                        </div>
                                                        <div className="text-sm line-through" style={{ color: themeColors.darkGray }}>
                                                            ₹{pkg.price?.toLocaleString()}
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="text-2xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                                                        ₹{price.toLocaleString()}
                                                    </div>
                                                )}
                                                <div className="text-xs" style={{ color: themeColors.darkGray }}>per person</div>
                                            </div>
                                        </div>
                                        
                                        <p className="mb-4 line-clamp-2" style={{ color: themeColors.darkGray }}>{pkg.description}</p>
                                        
                                        {/* Package Details */}
                                        <div className="grid grid-cols-2 gap-3 mb-4">
                                            <div className="flex items-center text-sm" style={{ color: themeColors.darkGray }}>
                                                <i className="fas fa-users mr-2 w-4" style={{ color: themeColors.mountainBlue }}></i>
                                                {pkg.max_people} People
                                            </div>
                                            <div className="flex items-center text-sm" style={{ color: themeColors.darkGray }}>
                                                <i className="fas fa-tag mr-2 w-4" style={{ color: themeColors.mountainBlue }}></i>
                                                {pkg.package_type}
                                            </div>
                                        </div>
                                        
                                        {/* Inclusions */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {pkg.hotel_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: themeColors.seafoamGreen,
                                                        color: themeColors.pureBlack
                                                    }}
                                                >
                                                    Hotel
                                                </span>
                                            )}
                                            {pkg.meals_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: themeColors.seafoamGreen,
                                                        color: themeColors.pureBlack
                                                    }}
                                                >
                                                    Meals
                                                </span>
                                            )}
                                            {pkg.transport_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: themeColors.seafoamGreen,
                                                        color: themeColors.pureBlack
                                                    }}
                                                >
                                                    Transport
                                                </span>
                                            )}
                                            {pkg.guide_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: themeColors.seafoamGreen,
                                                        color: themeColors.pureBlack
                                                    }}
                                                >
                                                    Guide
                                                </span>
                                            )}
                                            {pkg.activities_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: themeColors.seafoamGreen,
                                                        color: themeColors.pureBlack
                                                    }}
                                                >
                                                    Activities
                                                </span>
                                            )}
                                        </div>
                                        
                                        {/* Action Buttons */}
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={() => handleWhatsAppBooking(pkg)}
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
                                                onClick={() => handleQuickView(pkg)}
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
                            );
                        })}
                    </div>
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
                                style={{ color: themeColors.darkGray }}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                            {selectedPackage.image_url ? (
                                <img 
                                    src={selectedPackage.image_url}
                                    alt={selectedPackage.name}
                                    className="w-full h-64 object-cover"
                                    onError={(e) => handleImageError(e, selectedPackage.package_type)}
                                />
                            ) : (
                                <div className="w-full h-64 flex items-center justify-center" style={{ backgroundColor: themeColors.seafoamGreen }}>
                                    <i className="fas fa-suitcase text-4xl" style={{ color: themeColors.snowWhite }}></i>
                                </div>
                            )}
                        </div>
                        <div className="p-8">
                            <h2 className="text-3xl font-bold mb-4" style={{ color: themeColors.darkGray }}>{selectedPackage.name}</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div>
                                    <p className="mb-6 text-lg leading-relaxed" style={{ color: themeColors.darkGray }}>{selectedPackage.description}</p>
                                    <div className="space-y-4">
                                        <div className="flex items-center">
                                            <i className="fas fa-map-marker-alt mr-3 text-xl" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span className="font-semibold" style={{ color: themeColors.mountainBlue }}>{selectedPackage.destination}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <i className="fas fa-calendar mr-3 text-xl" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span className="font-semibold" style={{ color: themeColors.darkGray }}>{selectedPackage.duration_days} Days / {selectedPackage.duration_nights} Nights</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.snowWhite}80` }}>
                                                <div className="text-sm" style={{ color: themeColors.darkGray }}>Package Type</div>
                                                <div className="font-semibold" style={{ color: themeColors.mountainBlue }}>{selectedPackage.package_type}</div>
                                            </div>
                                            <div className="p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.snowWhite}80` }}>
                                                <div className="text-sm" style={{ color: themeColors.darkGray }}>Max People</div>
                                                <div className="font-semibold" style={{ color: themeColors.mountainBlue }}>{selectedPackage.max_people}</div>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedPackage.hotel_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                                        color: themeColors.mountainBlue
                                                    }}
                                                >
                                                    Hotel Included
                                                </span>
                                            )}
                                            {selectedPackage.meals_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                                        color: themeColors.mountainBlue
                                                    }}
                                                >
                                                    Meals Included
                                                </span>
                                            )}
                                            {selectedPackage.transport_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                                        color: themeColors.mountainBlue
                                                    }}
                                                >
                                                    Transport Included
                                                </span>
                                            )}
                                            {selectedPackage.guide_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                                        color: themeColors.mountainBlue
                                                    }}
                                                >
                                                    Guide Included
                                                </span>
                                            )}
                                            {selectedPackage.activities_included && (
                                                <span 
                                                    className="px-3 py-1 rounded-full text-sm"
                                                    style={{ 
                                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                                        color: themeColors.mountainBlue
                                                    }}
                                                >
                                                    Activities Included
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="rounded-2xl p-6 border" style={{ 
                                        backgroundColor: `${themeColors.snowWhite}80`,
                                        borderColor: `${themeColors.seafoamGreen}30`
                                    }}>
                                        <div className="text-center mb-6">
                                            {selectedPackage.discount_percentage > 0 ? (
                                                <>
                                                    <div className="text-4xl font-bold mb-2" style={{ color: themeColors.ceruleanBlue }}>
                                                        ₹{(selectedPackage.final_price || selectedPackage.price).toLocaleString()}
                                                    </div>
                                                    <div className="text-lg line-through" style={{ color: themeColors.darkGray }}>
                                                        ₹{selectedPackage.price?.toLocaleString()}
                                                    </div>
                                                    <div className="text-sm font-semibold" style={{ color: themeColors.maroon }}>
                                                        Save {selectedPackage.discount_percentage}%
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="text-4xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                                                    ₹{(selectedPackage.final_price || selectedPackage.price).toLocaleString()}
                                                </div>
                                            )}
                                            <div style={{ color: themeColors.darkGray }}>per person</div>
                                        </div>
                                        <button
                                            onClick={() => handleWhatsAppBooking(selectedPackage)}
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