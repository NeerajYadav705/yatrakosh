import React, { useState, useEffect } from "react";
import { vehicleService } from "../services/api";

const Vehicles = () => {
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

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await vehicleService.getAllVehicles();

      if (response.data.success) {
        const enhancedVehicles = response.data.data.map((vehicle) => ({
          ...vehicle,
          rating: Math.random() * 1 + 4,
          reviews: Math.floor(Math.random() * 500) + 50,
          features: [
            "GPS Navigation",
            "Bluetooth",
            "Air Conditioning",
            "Airbags",
            "Music System",
          ].slice(0, Math.floor(Math.random() * 4) + 2),
          badge: ["Premium", "Luxury", "Eco Friendly", "Best Seller"][
            Math.floor(Math.random() * 4)
          ],
          discount:
            Math.random() > 0.5 ? Math.floor(Math.random() * 30) + 10 : 0,
          daily_price:
            vehicle.daily_price || Math.floor(Math.random() * 5000) + 1000,
          // Ensure we have proper image URL
          image_url: vehicle.image_url?.startsWith("/")
            ? `http://localhost:8000${vehicle.image_url}`
            : vehicle.image_url || getVehicleImage(vehicle.vehicle_type),
        }));
        setVehicles(enhancedVehicles);
      } else {
        setError(response.data.message || "Failed to fetch vehicles");
      }
    } catch (err) {
      console.error("Vehicles fetch error:", err);
      // Mock data with proper image URLs
      const mockVehicles = [
        {
          id: 1,
          name: "Toyota Fortuner",
          brand: "Toyota",
          model: "Fortuner",
          year: "2023",
          vehicle_type: "suv",
          fuel_type: "diesel",
          seating_capacity: "7",
          transmission: "automatic",
          daily_price: 4500,
          location: "Rishikesh, Uttarakhand",
          description:
            "Premium SUV with luxurious interiors and advanced safety features for comfortable mountain journeys.",
          image_url:
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          rating: 4.8,
          reviews: 328,
          features: [
            "GPS Navigation",
            "Sunroof",
            "Air Conditioning",
            "Airbags",
            "Music System",
          ],
          badge: "Premium",
          discount: 15,
          ac: true,
          airbags: true,
          music_system: true,
          bluetooth: true,
          bags_capacity: 4,
        },
        {
          id: 2,
          name: "Maruti Swift",
          brand: "Maruti",
          model: "Swift",
          year: "2023",
          vehicle_type: "hatchback",
          fuel_type: "petrol",
          seating_capacity: "5",
          transmission: "manual",
          daily_price: 1800,
          location: "Haridwar, Uttarakhand",
          description:
            "Economical and efficient hatchback perfect for city drives and short trips.",
          image_url:
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          rating: 4.5,
          reviews: 289,
          features: ["Air Conditioning", "Music System", "Power Steering"],
          badge: "Best Seller",
          discount: 10,
          ac: true,
          airbags: true,
          music_system: true,
          bluetooth: false,
          bags_capacity: 2,
        },
        {
          id: 3,
          name: "Hyundai Creta",
          brand: "Hyundai",
          model: "Creta",
          year: "2023",
          vehicle_type: "suv",
          fuel_type: "petrol",
          seating_capacity: "5",
          transmission: "automatic",
          daily_price: 3500,
          location: "Mussoorie, Uttarakhand",
          description:
            "Compact SUV with modern features and comfortable ride for hill stations.",
          image_url:
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          rating: 4.7,
          reviews: 312,
          features: ["Sunroof", "Touchscreen", "Air Conditioning", "Airbags"],
          badge: "Popular",
          discount: 12,
          ac: true,
          airbags: true,
          music_system: true,
          bluetooth: true,
          bags_capacity: 3,
        },
        {
          id: 4,
          name: "BMW 5 Series",
          brand: "BMW",
          model: "5 Series",
          year: "2023",
          vehicle_type: "luxury",
          fuel_type: "petrol",
          seating_capacity: "5",
          transmission: "automatic",
          daily_price: 8500,
          location: "Dehradun, Uttarakhand",
          description:
            "Luxury sedan with premium features and exceptional driving experience.",
          image_url:
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          rating: 4.9,
          reviews: 198,
          features: [
            "Premium Sound",
            "Leather Seats",
            "Panoramic Sunroof",
            "Advanced Safety",
          ],
          badge: "Luxury",
          discount: 20,
          ac: true,
          airbags: true,
          music_system: true,
          bluetooth: true,
          bags_capacity: 3,
        },
        {
          id: 5,
          name: "Mahindra Scorpio",
          brand: "Mahindra",
          model: "Scorpio",
          year: "2023",
          vehicle_type: "suv",
          fuel_type: "diesel",
          seating_capacity: "7",
          transmission: "manual",
          daily_price: 3200,
          location: "Rishikesh, Uttarakhand",
          description:
            "Rugged SUV built for Himalayan terrain with powerful performance.",
          image_url:
            "https://images.unsplash.com/photo-1563720223485-40c6c8dc96a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          rating: 4.6,
          reviews: 275,
          features: ["4WD", "Power Steering", "Air Conditioning", "Roof Rails"],
          badge: "Adventure",
          discount: 8,
          ac: true,
          airbags: true,
          music_system: true,
          bluetooth: true,
          bags_capacity: 4,
        },
        {
          id: 6,
          name: "Tata Nexon EV",
          brand: "Tata",
          model: "Nexon EV",
          year: "2023",
          vehicle_type: "electric",
          fuel_type: "electric",
          seating_capacity: "5",
          transmission: "automatic",
          daily_price: 2800,
          location: "Dehradun, Uttarakhand",
          description:
            "Eco-friendly electric SUV with zero emissions and modern technology.",
          image_url:
            "https://images.unsplash.com/photo-1593941707882-a5bba5331b56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          rating: 4.7,
          reviews: 224,
          features: [
            "Fast Charging",
            "Touchscreen",
            "Air Conditioning",
            "Eco Mode",
          ],
          badge: "Eco Friendly",
          discount: 18,
          ac: true,
          airbags: true,
          music_system: true,
          bluetooth: true,
          bags_capacity: 2,
        },
      ];
      setVehicles(mockVehicles);
    } finally {
      setLoading(false);
    }
  };

  // Function to get default vehicle image based on type
  const getVehicleImage = (vehicleType) => {
    const imageMap = {
      suv: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      hatchback: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      sedan: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      luxury: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      electric: "https://images.unsplash.com/photo-1593941707882-a5bba5331b56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    };
    return imageMap[vehicleType] || "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
  };

  const handleWhatsAppBooking = (vehicle) => {
    const message = `Namaste! 🙏\n\nI'm interested in booking *${
      vehicle.name
    }* (${vehicle.brand} ${vehicle.model}).\n\n*Vehicle Details:*\n• Vehicle: ${
      vehicle.name
    }\n• Type: ${vehicle.vehicle_type}\n• Fuel: ${
      vehicle.fuel_type
    }\n• Seats: ${vehicle.seating_capacity}\n• Transmission: ${
      vehicle.transmission
    }\n• Price: ₹${vehicle.daily_price.toLocaleString()} per day\n• Rating: ${
      vehicle.rating
    } ⭐\n\nPlease provide availability and booking procedure. Thank you!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919876543210?text=${encodedMessage}`, "_blank");
  };

  const handleQuickView = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const sortedVehicles = [...vehicles].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.daily_price - b.daily_price;
      case "price-high":
        return b.daily_price - a.daily_price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const handleImageError = (e) => {
    console.log('Image failed to load:', e.target.src);
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = getVehicleImage('suv'); // Default fallback image
  };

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
                Discovering Premium Vehicles...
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
                onClick={fetchVehicles}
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
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: themeColors.pureBlack,
        }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
              <span style={{ color: themeColors.snowWhite }} className="font-semibold tracking-widest">
                PREMIUM FLEET COLLECTION
              </span>
              <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: themeColors.snowWhite }}>
              Luxury Vehicles
            </h1>

            <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-3xl mx-auto" style={{ color: themeColors.seafoamGreen }}>
              Discover our premium fleet of vehicles. From economical hatchbacks to luxury SUVs for your Himalayan adventures
            </p>
          </div>
        </div>
      </section>

      {/* Simple Sort Options */}
      <section className="py-8" style={{ backgroundColor: themeColors.snowWhite }}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2" style={{ color: themeColors.darkGray }}>
                {vehicles.length} Premium Vehicles
              </h2>
              <p style={{ color: themeColors.mountainBlue }}>
                Perfect for your Himalayan adventures
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm" style={{ color: themeColors.darkGray }}>Sort by:</span>
              <select
                className="border-2 rounded-2xl px-4 py-2 focus:outline-none transition-colors appearance-none bg-white"
                style={{ 
                  borderColor: themeColors.seafoamGreen,
                  color: themeColors.darkGray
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

      {/* Vehicles Grid */}
      <section className="pb-16" style={{ backgroundColor: themeColors.snowWhite }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {sortedVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                style={{ border: `1px solid ${themeColors.seafoamGreen}20` }}
              >
                {/* Vehicle Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={vehicle.image_url}
                    alt={vehicle.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                    onError={handleImageError}
                    loading="lazy"
                  />

                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {vehicle.discount > 0 && (
                      <span 
                        className="text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
                        style={{ backgroundColor: themeColors.ceruleanBlue }}
                      >
                        {vehicle.discount}% OFF
                      </span>
                    )}
                    <span
                      className="px-3 py-1 rounded-full text-sm font-bold shadow-lg text-white"
                      style={{ backgroundColor: themeColors.maroon }}
                    >
                      {vehicle.badge}
                    </span>
                  </div>

                  {/* Rating */}
                  <div 
                    className="absolute bottom-4 left-4 text-white px-4 py-2 rounded-2xl backdrop-blur-sm"
                    style={{ backgroundColor: `${themeColors.pureBlack}80` }}
                  >
                    <div className="flex items-center">
                      <span className="mr-1 font-bold" style={{ color: themeColors.snowWhite }}>
                        {vehicle.rating}
                      </span>
                      <i className="fas fa-star mr-2" style={{ color: themeColors.snowWhite }}></i>
                      <span className="text-sm">({vehicle.reviews} reviews)</span>
                    </div>
                  </div>

                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => handleQuickView(vehicle)}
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

                {/* Vehicle Details */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2" style={{ color: themeColors.darkGray }}>
                        {vehicle.name}
                      </h3>
                      <div className="flex items-center mb-1">
                        <i className="fas fa-map-marker-alt mr-2" style={{ color: themeColors.ceruleanBlue }}></i>
                        <span style={{ color: themeColors.mountainBlue }}>{vehicle.location}</span>
                      </div>
                      <div className="text-sm" style={{ color: themeColors.darkGray }}>
                        {vehicle.brand} • {vehicle.model} • {vehicle.year}
                      </div>
                    </div>
                    <div className="text-right">
                      {vehicle.discount > 0 ? (
                        <>
                          <div className="text-2xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                            ₹
                            {(
                              vehicle.daily_price *
                              (1 - vehicle.discount / 100)
                            ).toLocaleString()}
                          </div>
                          <div className="text-sm line-through" style={{ color: themeColors.darkGray }}>
                            ₹{vehicle.daily_price.toLocaleString()}
                          </div>
                        </>
                      ) : (
                        <div className="text-2xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                          ₹{vehicle.daily_price.toLocaleString()}
                        </div>
                      )}
                      <div className="text-xs" style={{ color: themeColors.darkGray }}>per day</div>
                    </div>
                  </div>

                  <p className="mb-4 line-clamp-2" style={{ color: themeColors.darkGray }}>
                    {vehicle.description}
                  </p>

                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center text-sm" style={{ color: themeColors.darkGray }}>
                      <i className="fas fa-gas-pump mr-2 w-4" style={{ color: themeColors.mountainBlue }}></i>
                      {vehicle.fuel_type}
                    </div>
                    <div className="flex items-center text-sm" style={{ color: themeColors.darkGray }}>
                      <i className="fas fa-users mr-2 w-4" style={{ color: themeColors.mountainBlue }}></i>
                      {vehicle.seating_capacity} Seater
                    </div>
                    <div className="flex items-center text-sm" style={{ color: themeColors.darkGray }}>
                      <i className="fas fa-cog mr-2 w-4" style={{ color: themeColors.mountainBlue }}></i>
                      {vehicle.transmission}
                    </div>
                    <div className="flex items-center text-sm" style={{ color: themeColors.darkGray }}>
                      <i className="fas fa-car mr-2 w-4" style={{ color: themeColors.mountainBlue }}></i>
                      {vehicle.vehicle_type}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {vehicle.features?.slice(0, 3).map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full text-sm"
                        style={{ 
                          backgroundColor: themeColors.seafoamGreen,
                          color: themeColors.pureBlack
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                    {vehicle.features?.length > 3 && (
                      <span 
                        className="px-3 py-1 rounded-full text-sm"
                        style={{ 
                          backgroundColor: themeColors.mountainBlue,
                          color: themeColors.snowWhite
                        }}
                      >
                        +{vehicle.features.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleWhatsAppBooking(vehicle)}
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
                      onClick={() => handleQuickView(vehicle)}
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
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedVehicle(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center z-10 hover:bg-white transition duration-300 shadow-lg"
                style={{ color: themeColors.darkGray }}
              >
                <i className="fas fa-times"></i>
              </button>
              <img
                src={selectedVehicle.image_url}
                alt={selectedVehicle.name}
                className="w-full h-64 object-cover"
                onError={handleImageError}
              />
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold mb-4" style={{ color: themeColors.darkGray }}>
                {selectedVehicle.name}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <p className="mb-6 text-lg leading-relaxed" style={{ color: themeColors.darkGray }}>
                    {selectedVehicle.description}
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <i className="fas fa-map-marker-alt mr-3 text-xl" style={{ color: themeColors.ceruleanBlue }}></i>
                      <span className="font-semibold" style={{ color: themeColors.mountainBlue }}>
                        {selectedVehicle.location}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-star mr-3 text-xl" style={{ color: themeColors.ceruleanBlue }}></i>
                      <span className="font-semibold" style={{ color: themeColors.darkGray }}>
                        {selectedVehicle.rating} Rating ({selectedVehicle.reviews} reviews)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.snowWhite}80` }}>
                        <div className="text-sm" style={{ color: themeColors.darkGray }}>Vehicle Type</div>
                        <div className="font-semibold" style={{ color: themeColors.mountainBlue }}>
                          {selectedVehicle.vehicle_type}
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.snowWhite}80` }}>
                        <div className="text-sm" style={{ color: themeColors.darkGray }}>Fuel Type</div>
                        <div className="font-semibold" style={{ color: themeColors.mountainBlue }}>
                          {selectedVehicle.fuel_type}
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.snowWhite}80` }}>
                        <div className="text-sm" style={{ color: themeColors.darkGray }}>Seating Capacity</div>
                        <div className="font-semibold" style={{ color: themeColors.mountainBlue }}>
                          {selectedVehicle.seating_capacity} Seater
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.snowWhite}80` }}>
                        <div className="text-sm" style={{ color: themeColors.darkGray }}>Transmission</div>
                        <div className="font-semibold" style={{ color: themeColors.mountainBlue }}>
                          {selectedVehicle.transmission}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedVehicle.features?.map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full text-sm"
                          style={{ 
                            backgroundColor: `${themeColors.seafoamGreen}30`,
                            color: themeColors.mountainBlue
                          }}
                        >
                          {feature}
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
                      {selectedVehicle.discount > 0 ? (
                        <>
                          <div className="text-4xl font-bold mb-2" style={{ color: themeColors.ceruleanBlue }}>
                            ₹
                            {(
                              selectedVehicle.daily_price *
                              (1 - selectedVehicle.discount / 100)
                            ).toLocaleString()}
                          </div>
                          <div className="text-lg line-through" style={{ color: themeColors.darkGray }}>
                            ₹{selectedVehicle.daily_price.toLocaleString()}
                          </div>
                          <div className="text-sm font-semibold" style={{ color: themeColors.maroon }}>
                            Save {selectedVehicle.discount}%
                          </div>
                        </>
                      ) : (
                        <div className="text-4xl font-bold" style={{ color: themeColors.ceruleanBlue }}>
                          ₹{selectedVehicle.daily_price.toLocaleString()}
                        </div>
                      )}
                      <div style={{ color: themeColors.darkGray }}>per day</div>
                    </div>
                    <button
                      onClick={() => handleWhatsAppBooking(selectedVehicle)}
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
                      Instant confirmation • Best price guaranteed • 24/7 support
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

export default Vehicles;