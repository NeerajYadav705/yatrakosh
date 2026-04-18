import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { hotelService } from "../services/api";

// Skeleton Loading Component for Hotels
const HotelsSkeleton = () => (
  <div className="min-h-screen bg-gray-50">
    {/* Hero Skeleton */}
    <div className="relative h-[40vh] md:h-[50vh] bg-gray-800 animate-pulse">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="h-8 md:h-12 bg-gray-600 rounded w-64 md:w-96 mb-2 md:mb-3"></div>
          <div className="h-4 md:h-6 bg-gray-600 rounded w-72 md:w-[500px]"></div>
        </div>
      </div>
    </div>

    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-12">
      <div className="bg-white rounded-2xl p-6 shadow-sm mb-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
            <div className="h-12 bg-gray-300 rounded-xl"></div>
          </div>
          <div>
            <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
            <div className="h-12 bg-gray-300 rounded-xl"></div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
            <div className="h-56 bg-gray-300"></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="h-6 bg-gray-300 rounded w-32"></div>
                <div className="h-8 bg-gray-300 rounded w-20"></div>
              </div>
              <div className="h-4 bg-gray-300 rounded w-40 mb-3"></div>
              <div className="space-y-2 mb-4">
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
              <div className="flex gap-2 mb-4">
                <div className="h-6 bg-gray-300 rounded w-16"></div>
                <div className="h-6 bg-gray-300 rounded w-16"></div>
              </div>
              <div className="h-12 bg-gray-300 rounded-xl"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [locations, setLocations] = useState([]);
  const [error, setError] = useState(null);
  
  // Ref to track if data is already fetched
  const dataFetchedRef = useRef(false);

  // Theme colors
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

  // Helper function to strip HTML tags
  const stripHtmlTags = (html) => {
    if (!html) return "";
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  // Check if data is in sessionStorage
  const getCachedHotels = () => {
    try {
      const cached = sessionStorage.getItem('cached_all_hotels');
      const timestamp = sessionStorage.getItem('cached_all_hotels_timestamp');
      
      if (cached && timestamp) {
        const now = Date.now();
        const cacheAge = now - parseInt(timestamp);
        // Cache for 5 minutes (300000 ms)
        if (cacheAge < 300000) {
          return JSON.parse(cached);
        }
      }
    } catch (err) {
      console.error("Cache read error:", err);
    }
    return null;
  };

  const setCachedHotels = (data) => {
    try {
      sessionStorage.setItem('cached_all_hotels', JSON.stringify(data));
      sessionStorage.setItem('cached_all_hotels_timestamp', Date.now().toString());
    } catch (err) {
      console.error("Cache write error:", err);
    }
  };

  const fetchHotels = async (forceRefresh = false) => {
    // Check cache first if not force refresh
    if (!forceRefresh) {
      const cachedData = getCachedHotels();
      if (cachedData && cachedData.length > 0) {
        console.log("Using cached hotels data");
        setHotels(cachedData);
        
        // Extract unique locations for filter
        const uniqueLocations = [...new Set(cachedData.map(hotel => hotel.location))];
        setLocations(uniqueLocations);
        
        setLoading(false);
        return;
      }
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await hotelService.getAllHotels();
      
      if (response.data?.success && response.data.data.length > 0) {
        // Process hotels to add plain description
        const processedHotels = response.data.data.map(hotel => ({
          ...hotel,
          plainDescription: stripHtmlTags(hotel.description),
          // Format image URL
          image_url: hotel.image_url && !hotel.image_url.startsWith('http') 
            ? `http://localhost:8000${hotel.image_url}` 
            : hotel.image_url
        }));
        
        // Cache the processed hotels
        setCachedHotels(processedHotels);
        
        setHotels(processedHotels);
        
        // Extract unique locations for filter
        const uniqueLocations = [...new Set(processedHotels.map(hotel => hotel.location))];
        setLocations(uniqueLocations);
      } else {
        setError("No hotels found in the system");
        setHotels([]);
      }
    } catch (error) {
      console.error("Error fetching hotels:", error);
      setError("Failed to load hotels. Please try again later.");
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });
    
    // Only fetch data if not already fetched in this session
    if (!dataFetchedRef.current) {
      dataFetchedRef.current = true;
      fetchHotels();
    }
  }, []);

  const filteredHotels = hotels.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hotel.plainDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = locationFilter === "" || hotel.location === locationFilter;
    return matchesSearch && matchesLocation;
  });

  const renderStars = (rating) => {
    const starRating = rating || 3;
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < Math.floor(starRating) ? "text-yellow-400" : "text-gray-300"} text-sm`}
      ></i>
    ));
  };

  // Clear filters
  const clearFilters = () => {
    setSearchTerm("");
    setLocationFilter("");
  };

  if (loading) {
    return <HotelsSkeleton />;
  }

  if (error && hotels.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <i className="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Unable to Load Hotels</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => fetchHotels(true)}
            className="bg-[#397FAF] text-white px-6 py-3 rounded-xl hover:bg-[#569BB8] transition"
          >
            <i className="fas fa-sync-alt mr-2"></i>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner Section */}
      <div className="relative h-[40vh] md:h-[50vh] bg-black overflow-hidden">
        {/* Background Image with Gradient */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-4 h-4 bg-[#E0F2F7] rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-[#569BB8]/30 rounded-full animate-pulse animation-delay-1000"></div>
          <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-[#D89F6B] rounded-full animate-pulse animation-delay-2000"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-3xl" data-aos="fade-up">
            <div className="flex items-center mb-4 md:mb-6">
              <div className="w-16 h-1 bg-[#397FAF] mr-4"></div>
              <span className="text-[#E0F2F7] font-semibold tracking-widest text-sm md:text-base">
                PREMIUM ACCOMMODATIONS
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4 leading-tight">
              Our Luxury Hotels
            </h1>
            <p className="text-lg md:text-xl text-[#A4C6B1] max-w-2xl leading-relaxed">
              Discover handpicked premium retreats offering unparalleled experiences in the lap of Himalayas
            </p>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-6 md:mt-8 pt-6 md:pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#E0F2F7]">{hotels.length}+</div>
                <div className="text-xs md:text-sm text-[#A4C6B1]">Luxury Stays</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#E0F2F7]">50K+</div>
                <div className="text-xs md:text-sm text-[#A4C6B1]">Happy Guests</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#E0F2F7]">4.9/5</div>
                <div className="text-xs md:text-sm text-[#A4C6B1]">Guest Rating</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 md:py-8 lg:py-12">
        {/* Filters Section */}
        <div className="relative z-20 -mt-8 md:-mt-12 mb-8" data-aos="fade-up">
          <div className="bg-white rounded-2xl shadow-xl p-5 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <i className="fas fa-search mr-2 text-[#397FAF]"></i>
                  Search Hotels
                </label>
                <div className="relative">
                  <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    placeholder="Search by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <i className="fas fa-map-marker-alt mr-2 text-[#397FAF]"></i>
                  Filter by Location
                </label>
                <div className="relative">
                  <i className="fas fa-map-marker-alt absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="w-full border rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition appearance-none bg-white cursor-pointer"
                  >
                    <option value="">All Locations</option>
                    {locations.map((location, idx) => (
                      <option key={idx} value={location}>{location}</option>
                    ))}
                  </select>
                  <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
              </div>
            </div>
            
            {/* Active Filters Display */}
            {(searchTerm || locationFilter) && (
              <div className="mt-4 flex items-center gap-2 flex-wrap pt-2 border-t">
                <span className="text-sm text-gray-600">Active Filters:</span>
                {searchTerm && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#397FAF]/10 text-[#397FAF] rounded-full text-sm">
                    <i className="fas fa-search text-xs"></i>
                    {searchTerm}
                    <button onClick={() => setSearchTerm("")} className="hover:text-red-500 transition">
                      <i className="fas fa-times"></i>
                    </button>
                  </span>
                )}
                {locationFilter && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#397FAF]/10 text-[#397FAF] rounded-full text-sm">
                    <i className="fas fa-map-marker-alt text-xs"></i>
                    {locationFilter}
                    <button onClick={() => setLocationFilter("")} className="hover:text-red-500 transition">
                      <i className="fas fa-times"></i>
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="text-sm text-red-500 hover:text-red-600 transition ml-auto"
                >
                  <i className="fas fa-trash-alt mr-1"></i>
                  Clear All
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center flex-wrap gap-3" data-aos="fade-up">
          <div className="flex items-center gap-2">
            <i className="fas fa-hotel text-[#397FAF]"></i>
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-gray-800">{filteredHotels.length}</span> of <span className="font-semibold text-gray-800">{hotels.length}</span> luxury hotels
            </p>
          </div>
          {filteredHotels.length > 0 && (
            <div className="text-xs text-gray-500">
              <i className="fas fa-arrow-up mr-1"></i>
              Sorted by popularity
            </div>
          )}
        </div>

        {/* Hotels Grid */}
        {filteredHotels.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm" data-aos="fade-up">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-hotel text-4xl text-gray-400"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Hotels Found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria.</p>
            <button
              onClick={clearFilters}
              className="bg-gradient-to-r from-[#397FAF] to-[#569BB8] text-white px-6 py-2 rounded-xl hover:scale-105 transition shadow-md"
            >
              <i className="fas fa-eraser mr-2"></i>
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHotels.map((hotel, index) => (
              <div
                key={hotel.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-2"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={hotel.image_url || "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
                    }}
                  />
                  
                  {/* Star Rating Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
                    <div className="flex items-center gap-1">
                      {renderStars(hotel.star_rating)}
                    </div>
                  </div>
                  
                  {/* Price Badge for Mobile */}
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full md:hidden">
                    <div className="text-white font-bold text-sm">
                      ₹{hotel.price.toLocaleString()}
                      <span className="text-xs font-normal">/night</span>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  {hotel.status === 'active' && (
                    <div className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <div className="flex items-center gap-1">
                        <i className="fas fa-check-circle text-white text-xs"></i>
                        <span className="text-white text-xs font-semibold">Available</span>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-[#397FAF] transition line-clamp-1">
                        {hotel.name}
                      </h3>
                      <div className="flex items-center text-gray-600 text-sm mt-1">
                        <i className="fas fa-map-marker-alt text-[#A4C6B1] mr-1 text-xs"></i>
                        <span className="line-clamp-1">{hotel.location}</span>
                      </div>
                    </div>
                    <div className="text-right hidden md:block">
                      <div className="text-xl md:text-2xl font-bold text-[#397FAF]">
                        ₹{hotel.price.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">per night</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 mt-2">
                    {hotel.plainDescription}
                  </p>
                  
                  {/* Amenities Preview */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {hotel.wifi && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-blue-50 text-blue-600">
                        <i className="fas fa-wifi mr-1 text-xs"></i> WiFi
                      </span>
                    )}
                    {hotel.parking && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-green-50 text-green-600">
                        <i className="fas fa-parking mr-1 text-xs"></i> Parking
                      </span>
                    )}
                    {hotel.swimming_pool && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-cyan-50 text-cyan-600">
                        <i className="fas fa-swimmer mr-1 text-xs"></i> Pool
                      </span>
                    )}
                    {hotel.restaurant && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-orange-50 text-orange-600">
                        <i className="fas fa-utensils mr-1 text-xs"></i> Restaurant
                      </span>
                    )}
                    {hotel.gym && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-purple-50 text-purple-600">
                        <i className="fas fa-dumbbell mr-1 text-xs"></i> Gym
                      </span>
                    )}
                    {hotel.spa && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-pink-50 text-pink-600">
                        <i className="fas fa-spa mr-1 text-xs"></i> Spa
                      </span>
                    )}
                  </div>
                  
                  <Link
                    to={`/hotel/${hotel.id}`}
                    className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#397FAF] to-[#569BB8] text-white py-2.5 rounded-xl font-semibold hover:scale-105 transition-transform shadow-md hover:shadow-lg text-sm"
                  >
                    View Details
                    <i className="fas fa-arrow-right ml-2 text-xs"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Refresh Button */}
        {hotels.length > 0 && (
          <div className="text-center mt-12" data-aos="fade-up">
            <button
              onClick={() => fetchHotels(true)}
              className="inline-flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-[#397FAF] transition border border-gray-200 rounded-xl hover:border-[#397FAF] hover:shadow-md"
            >
              <i className="fas fa-sync-alt"></i>
              Refresh Hotels
            </button>
          </div>
        )}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
        .animation-delay-2000 {
          animation-delay: 2000ms;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Hotels;