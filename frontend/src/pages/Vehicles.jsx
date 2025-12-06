import React, { useState, useEffect } from "react";
import { vehicleService } from "../services/api";

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    vehicle_type: "",
    fuel_type: "",
    seating_capacity: "",
    transmission: "",
    priceRange: [0, 10000],
  });
  const [sortBy, setSortBy] = useState("featured");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await vehicleService.getAllVehicles();

      if (response.data.success) {
        // Add mock data for demonstration
        const enhancedVehicles = response.data.data.map((vehicle) => ({
          ...vehicle,
          rating: Math.random() * 1 + 4, // 4-5 star ratings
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
        }));
        setVehicles(enhancedVehicles);
      } else {
        setError(response.data.message || "Failed to fetch vehicles");
      }
    } catch (err) {
      console.error("Vehicles fetch error:", err);
      // Mock data for demonstration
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

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (filters.vehicle_type && vehicle.vehicle_type !== filters.vehicle_type) {
      return false;
    }
    if (filters.fuel_type && vehicle.fuel_type !== filters.fuel_type) {
      return false;
    }
    if (
      filters.seating_capacity &&
      vehicle.seating_capacity !== filters.seating_capacity
    ) {
      return false;
    }
    if (filters.transmission && vehicle.transmission !== filters.transmission) {
      return false;
    }
    if (
      vehicle.daily_price < filters.priceRange[0] ||
      vehicle.daily_price > filters.priceRange[1]
    ) {
      return false;
    }
    return true;
  });

  const sortedVehicles = [...filteredVehicles].sort((a, b) => {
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

  const vehicleTypes = ["hatchback", "sedan", "suv", "luxury", "electric"];
  const fuelTypes = ["petrol", "diesel", "electric", "cng", "hybrid"];
  const seatingCapacities = ["4", "5", "6", "7"];
  const transmissions = ["automatic", "manual"];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto mb-4"></div>
              <p className="text-gray-600 text-lg">
                Discovering Premium Vehicles...
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Loading our luxury fleet
              </p>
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
              <h3 className="text-2xl font-bold text-red-800 mb-2">
                Connection Issue
              </h3>
              <p className="text-red-600 mb-6">{error}</p>
              <button
                onClick={fetchVehicles}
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
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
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
              <span className="text-yellow-400 font-semibold tracking-widest">
                PREMIUM FLEET COLLECTION
              </span>
              <div className="w-16 h-1 bg-yellow-400 ml-4"></div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Luxury Vehicles
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
              Discover our premium fleet of vehicles. From economical hatchbacks
              to luxury SUVs for your Himalayan adventures
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-2xl"
              >
                <i className="fas fa-filter mr-3"></i>
                {showFilters ? "Hide Filters" : "Show Filters"}
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                <i className="fas fa-crown mr-3"></i>
                Premium Collection
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto border-t border-white/20 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {vehicles.length}+
                </div>
                <div className="text-white/80 text-sm">Premium Vehicles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  4.7⭐
                </div>
                <div className="text-white/80 text-sm">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  24/7
                </div>
                <div className="text-white/80 text-sm">Roadside Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  Instant
                </div>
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
                  <i className="fas fa-car mr-2 text-yellow-500"></i>
                  Vehicle Type
                </label>
                <select
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors appearance-none bg-white"
                  value={filters.vehicle_type}
                  onChange={(e) =>
                    setFilters({ ...filters, vehicle_type: e.target.value })
                  }
                >
                  <option value="">All Types</option>
                  {vehicleTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  <i className="fas fa-gas-pump mr-2 text-yellow-500"></i>
                  Fuel Type
                </label>
                <select
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                  value={filters.fuel_type}
                  onChange={(e) =>
                    setFilters({ ...filters, fuel_type: e.target.value })
                  }
                >
                  <option value="">All Fuels</option>
                  {fuelTypes.map((fuel) => (
                    <option key={fuel} value={fuel}>
                      {fuel.charAt(0).toUpperCase() + fuel.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  <i className="fas fa-indian-rupee-sign mr-2 text-yellow-500"></i>
                  Price Range
                </label>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600 text-sm">
                    ₹{filters.priceRange[0].toLocaleString()}
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="500"
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        priceRange: [
                          filters.priceRange[0],
                          parseInt(e.target.value),
                        ],
                      })
                    }
                  />
                  <span className="text-gray-600 text-sm">
                    ₹{filters.priceRange[1].toLocaleString()}
                  </span>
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
            </div>

            {/* Additional Filters Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  <i className="fas fa-users mr-2 text-yellow-500"></i>
                  Seating Capacity
                </label>
                <select
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                  value={filters.seating_capacity}
                  onChange={(e) =>
                    setFilters({ ...filters, seating_capacity: e.target.value })
                  }
                >
                  <option value="">Any Capacity</option>
                  {seatingCapacities.map((capacity) => (
                    <option key={capacity} value={capacity}>
                      {capacity} Seater
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  <i className="fas fa-cog mr-2 text-yellow-500"></i>
                  Transmission
                </label>
                <select
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors"
                  value={filters.transmission}
                  onChange={(e) =>
                    setFilters({ ...filters, transmission: e.target.value })
                  }
                >
                  <option value="">Any Transmission</option>
                  {transmissions.map((trans) => (
                    <option key={trans} value={trans}>
                      {trans.charAt(0).toUpperCase() + trans.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() =>
                    setFilters({
                      vehicle_type: "",
                      fuel_type: "",
                      seating_capacity: "",
                      transmission: "",
                      priceRange: [0, 10000],
                    })
                  }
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

      {/* Vehicles Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                {filteredVehicles.length} Premium Vehicles Found
              </h2>
              <p className="text-gray-600">
                Perfect for your Himalayan adventures
              </p>
            </div>
            <div className="text-sm text-gray-500">
              Sorted by:{" "}
              <span className="font-semibold text-yellow-600">
                {sortBy === "featured"
                  ? "Featured"
                  : sortBy === "price-low"
                  ? "Price: Low to High"
                  : sortBy === "price-high"
                  ? "Price: High to Low"
                  : "Highest Rated"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {sortedVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
              >
                {/* Vehicle Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={
                      vehicle.image_url?.startsWith("/")
                        ? `http://localhost:8000${vehicle.image_url}`
                        : vehicle.image_url
                    }
                    alt={vehicle.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                  />

                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {vehicle.discount > 0 && (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        {vehicle.discount}% OFF
                      </span>
                    )}
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-bold shadow-lg ${
                        vehicle.badge === "Premium"
                          ? "bg-purple-500 text-white"
                          : vehicle.badge === "Luxury"
                          ? "bg-yellow-600 text-white"
                          : vehicle.badge === "Eco Friendly"
                          ? "bg-emerald-500 text-white"
                          : "bg-green-500 text-white"
                      }`}
                    >
                      {vehicle.badge}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-2xl backdrop-blur-sm">
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-1 font-bold">
                        {vehicle.rating}
                      </span>
                      <i className="fas fa-star text-yellow-400 mr-2"></i>
                      <span className="text-sm">
                        ({vehicle.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => handleQuickView(vehicle)}
                      className="bg-white text-gray-900 px-6 py-3 rounded-2xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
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
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {vehicle.name}
                      </h3>
                      <div className="flex items-center text-gray-600 mb-1">
                        <i className="fas fa-map-marker-alt text-yellow-500 mr-2"></i>
                        <span>{vehicle.location}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {vehicle.brand} • {vehicle.model} • {vehicle.year}
                      </div>
                    </div>
                    <div className="text-right">
                      {vehicle.discount > 0 ? (
                        <>
                          <div className="text-2xl font-bold text-yellow-600">
                            ₹
                            {(
                              vehicle.daily_price *
                              (1 - vehicle.discount / 100)
                            ).toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 line-through">
                            ₹{vehicle.daily_price.toLocaleString()}
                          </div>
                        </>
                      ) : (
                        <div className="text-2xl font-bold text-yellow-600">
                          ₹{vehicle.daily_price.toLocaleString()}
                        </div>
                      )}
                      <div className="text-xs text-gray-500">per day</div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {vehicle.description}
                  </p>

                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-gas-pump text-gray-400 mr-2 w-4"></i>
                      {vehicle.fuel_type}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-users text-gray-400 mr-2 w-4"></i>
                      {vehicle.seating_capacity} Seater
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-cog text-gray-400 mr-2 w-4"></i>
                      {vehicle.transmission}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="fas fa-car text-gray-400 mr-2 w-4"></i>
                      {vehicle.vehicle_type}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {vehicle.features?.slice(0, 3).map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                    {vehicle.features?.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        +{vehicle.features.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleWhatsAppBooking(vehicle)}
                      className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 px-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                    >
                      <i className="fab fa-whatsapp mr-2 text-lg"></i>
                      Instant Booking
                    </button>

                    <button
                      onClick={() => handleQuickView(vehicle)}
                      className="w-12 h-12 border-2 border-gray-300 rounded-2xl flex items-center justify-center hover:border-yellow-500 hover:text-yellow-500 transition duration-300 hover:scale-105"
                    >
                      <i className="fas fa-eye"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {sortedVehicles.length === 0 && (
            <div className="text-center py-16">
              <div className="w-32 h-32 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-car text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">
                No Vehicles Found
              </h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your filters to discover more vehicles.
              </p>
              <button
                onClick={() =>
                  setFilters({
                    vehicle_type: "",
                    fuel_type: "",
                    seating_capacity: "",
                    transmission: "",
                    priceRange: [0, 10000],
                  })
                }
                className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-400 transition duration-300 transform hover:scale-105"
              >
                Clear All Filters
              </button>
            </div>
          )}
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
              >
                <i className="fas fa-times text-gray-600"></i>
              </button>
              <img
                src={
                  selectedVehicle.image_url?.startsWith("/")
                    ? `http://localhost:8000${selectedVehicle.image_url}`
                    : selectedVehicle.image_url
                }
                alt={selectedVehicle.name}
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                {selectedVehicle.name}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    {selectedVehicle.description}
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <i className="fas fa-map-marker-alt text-yellow-500 mr-3 text-xl"></i>
                      <span className="text-gray-700 font-semibold">
                        {selectedVehicle.location}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-star text-yellow-400 mr-3 text-xl"></i>
                      <span className="text-gray-700 font-semibold">
                        {selectedVehicle.rating} Rating (
                        {selectedVehicle.reviews} reviews)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <div className="text-sm text-gray-500">
                          Vehicle Type
                        </div>
                        <div className="font-semibold">
                          {selectedVehicle.vehicle_type}
                        </div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <div className="text-sm text-gray-500">Fuel Type</div>
                        <div className="font-semibold">
                          {selectedVehicle.fuel_type}
                        </div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <div className="text-sm text-gray-500">
                          Seating Capacity
                        </div>
                        <div className="font-semibold">
                          {selectedVehicle.seating_capacity} Seater
                        </div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <div className="text-sm text-gray-500">
                          Transmission
                        </div>
                        <div className="font-semibold">
                          {selectedVehicle.transmission}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedVehicle.features?.map((feature, index) => (
                        <span
                          key={index}
                          className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                    <div className="text-center mb-6">
                      {selectedVehicle.discount > 0 ? (
                        <>
                          <div className="text-4xl font-bold text-yellow-600 mb-2">
                            ₹
                            {(
                              selectedVehicle.daily_price *
                              (1 - selectedVehicle.discount / 100)
                            ).toLocaleString()}
                          </div>
                          <div className="text-lg text-gray-500 line-through">
                            ₹{selectedVehicle.daily_price.toLocaleString()}
                          </div>
                          <div className="text-sm text-green-600 font-semibold">
                            Save {selectedVehicle.discount}%
                          </div>
                        </>
                      ) : (
                        <div className="text-4xl font-bold text-yellow-600">
                          ₹{selectedVehicle.daily_price.toLocaleString()}
                        </div>
                      )}
                      <div className="text-gray-500">per day</div>
                    </div>
                    <button
                      onClick={() => handleWhatsAppBooking(selectedVehicle)}
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg"
                    >
                      <i className="fab fa-whatsapp mr-3 text-xl"></i>
                      Book on WhatsApp
                    </button>
                    <p className="text-center text-gray-500 text-sm mt-3">
                      Instant confirmation • Best price guaranteed • 24/7
                      support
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
