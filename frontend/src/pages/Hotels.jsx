import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { hotelService } from "../services/api";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [locations, setLocations] = useState([]);

  // Helper function to strip HTML tags
  const stripHtmlTags = (html) => {
    if (!html) return "";
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const response = await hotelService.getAllHotels();
      
      if (response.data?.success) {
        // Process hotels to add plain description
        const processedHotels = response.data.data.map(hotel => ({
          ...hotel,
          plainDescription: stripHtmlTags(hotel.description)
        }));
        
        setHotels(processedHotels);
        
        // Extract unique locations for filter
        const uniqueLocations = [...new Set(processedHotels.map(hotel => hotel.location))];
        setLocations(uniqueLocations);
      }
    } catch (error) {
      console.error("Error fetching hotels:", error);
    } finally {
      setLoading(false);
    }
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#397FAF] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading hotels...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Hotels
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our carefully selected hotels across India. Each property offers unique experiences and exceptional comfort.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8" data-aos="fade-up" data-aos-delay="100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Search Hotels</label>
              <input
                type="text"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-[#397FAF]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Filter by Location</label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-[#397FAF]"
              >
                <option value="">All Locations</option>
                {locations.map((location, idx) => (
                  <option key={idx} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        {filteredHotels.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-hotel text-5xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Hotels Found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHotels.map((hotel, index) => (
              <div
                key={hotel.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={hotel.image_url ? (hotel.image_url.startsWith('http') ? hotel.image_url : `http://localhost:8000${hotel.image_url}`) : "https://via.placeholder.com/400x300?text=No+Image"}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <div className="flex items-center gap-1">
                      {renderStars(hotel.star_rating)}
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-[#397FAF] transition">
                      {hotel.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#397FAF]">
                        ₹{hotel.price.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">per night</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <i className="fas fa-map-marker-alt text-[#A4C6B1] mr-2"></i>
                    {hotel.location}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {hotel.plainDescription}
                  </p>
                  
                  {/* Amenities Preview */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {hotel.wifi && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-blue-100 text-blue-700">
                        <i className="fas fa-wifi mr-1 text-xs"></i> WiFi
                      </span>
                    )}
                    {hotel.parking && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-green-100 text-green-700">
                        <i className="fas fa-parking mr-1 text-xs"></i> Parking
                      </span>
                    )}
                    {hotel.swimming_pool && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-cyan-100 text-cyan-700">
                        <i className="fas fa-swimmer mr-1 text-xs"></i> Pool
                      </span>
                    )}
                    {hotel.restaurant && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-orange-100 text-orange-700">
                        <i className="fas fa-utensils mr-1 text-xs"></i> Restaurant
                      </span>
                    )}
                    {hotel.gym && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-purple-100 text-purple-700">
                        <i className="fas fa-dumbbell mr-1 text-xs"></i> Gym
                      </span>
                    )}
                    {hotel.spa && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-pink-100 text-pink-700">
                        <i className="fas fa-spa mr-1 text-xs"></i> Spa
                      </span>
                    )}
                    {hotel.room_service && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-indigo-100 text-indigo-700">
                        <i className="fas fa-concierge-bell mr-1 text-xs"></i> Room Service
                      </span>
                    )}
                    {hotel.airport_shuttle && (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-teal-100 text-teal-700">
                        <i className="fas fa-shuttle-van mr-1 text-xs"></i> Airport Shuttle
                      </span>
                    )}
                  </div>
                  
                  <Link
                    to={`/hotels/${hotel.id}`}
                    className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#397FAF] to-[#569BB8] text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
                  >
                    View Details
                    <i className="fas fa-arrow-right ml-2"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;