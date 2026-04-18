import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { hotelService } from "../services/api";

// Skeleton Loading Component
const HeroSkeleton = () => (
  <section className="relative h-screen overflow-hidden bg-gray-900">
    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
    <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
      <div className="text-white max-w-2xl w-full">
        <div className="animate-pulse">
          <div className="flex items-center mb-6">
            <div className="w-16 h-1 bg-gray-600 mr-4"></div>
            <div className="h-4 bg-gray-700 rounded w-48"></div>
          </div>
          <div className="h-16 bg-gray-700 rounded mb-6 w-3/4"></div>
          <div className="h-8 bg-gray-700 rounded mb-8 w-1/2"></div>
          <div className="flex gap-4 mb-12">
            <div className="h-14 bg-gray-700 rounded-2xl w-48"></div>
            <div className="h-14 bg-gray-700 rounded-2xl w-48"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const HotelsGridSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-2xl animate-pulse">
        <div className="h-64 bg-gray-300"></div>
        <div className="p-6">
          <div className="h-6 bg-gray-300 rounded mb-3 w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded mb-3 w-1/2"></div>
          <div className="h-4 bg-gray-300 rounded mb-4 w-full"></div>
          <div className="h-10 bg-gray-300 rounded-xl mt-4"></div>
        </div>
      </div>
    ))}
  </div>
);

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeGallery, setActiveGallery] = useState("all");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [initialLoad, setInitialLoad] = useState(true);
  const navigate = useNavigate();
  
  // Ref to track if data is already fetched
  const dataFetchedRef = useRef(false);
  // Cache for hotels data
  const hotelsCacheRef = useRef(null);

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
      const cached = sessionStorage.getItem('cached_hotels');
      const timestamp = sessionStorage.getItem('cached_hotels_timestamp');
      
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
      sessionStorage.setItem('cached_hotels', JSON.stringify(data));
      sessionStorage.setItem('cached_hotels_timestamp', Date.now().toString());
    } catch (err) {
      console.error("Cache write error:", err);
    }
  };

  const enhanceHotelsData = (hotelsData) => {
    return hotelsData.map((hotel) => {
      // Format image URL
      let imageUrl = hotel.image_url;
      if (imageUrl && !imageUrl.startsWith('http')) {
        imageUrl = `http://localhost:8000${imageUrl}`;
      }

      // Strip HTML tags from description for card view
      const plainDescription = stripHtmlTags(hotel.description);

      // Get amenities from boolean fields
      const amenities = [];
      if (hotel.wifi) amenities.push('Free WiFi');
      if (hotel.parking) amenities.push('Free Parking');
      if (hotel.restaurant) amenities.push('Restaurant');
      if (hotel.swimming_pool) amenities.push('Swimming Pool');
      if (hotel.gym) amenities.push('Fitness Center');
      if (hotel.spa) amenities.push('Spa & Wellness');
      if (hotel.room_service) amenities.push('Room Service');
      if (hotel.airport_shuttle) amenities.push('Airport Shuttle');

      // Get badge based on star rating or amenities
      let badge = "Premium Stay";
      if (hotel.star_rating >= 5) badge = "5-Star Luxury";
      else if (hotel.star_rating >= 4) badge = "Luxury";
      else if (hotel.swimming_pool && hotel.spa) badge = "Wellness Retreat";
      else if (hotel.wifi && hotel.parking) badge = "Best Value";

      return {
        ...hotel,
        plainDescription: plainDescription.substring(0, 120) + (plainDescription.length > 120 ? "..." : ""),
        rating: hotel.star_rating || 3,
        reviews: Math.floor(Math.random() * 500) + 50,
        amenities: amenities.length > 0 ? amenities : ["Comfortable Stay", "Clean Rooms", "Room Service"],
        badge: badge,
        image_url: imageUrl || "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      };
    });
  };

  const fetchHotels = async (forceRefresh = false) => {
    // Check cache first if not force refresh
    if (!forceRefresh) {
      const cachedData = getCachedHotels();
      if (cachedData && cachedData.length > 0) {
        console.log("Using cached hotels data");
        setHotels(cachedData.slice(0, 4));
        setLoading(false);
        setInitialLoad(false);
        return;
      }
    }

    try {
      setLoading(true);
      setError(null);

      const response = await hotelService.getAllHotels();

      if (response.data.success && response.data.data.length > 0) {
        const enhancedHotels = enhanceHotelsData(response.data.data);
        
        // Cache the full enhanced data
        setCachedHotels(enhancedHotels);
        
        // Take first 4 hotels for home page
        setHotels(enhancedHotels.slice(0, 4));
      } else {
        setError("No hotels found in the system");
        setHotels([]);
      }
    } catch (err) {
      console.error("Hotels fetch error:", err);
      setError("Failed to load hotels. Please try again later.");
      setHotels([]);
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  };

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1200,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
    });

    // Hero slider interval
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    // Only fetch data if not already fetched in this session
    if (!dataFetchedRef.current) {
      dataFetchedRef.current = true;
      fetchHotels();
    }

    return () => clearInterval(interval);
  }, []); // Empty dependency array - only runs once on mount

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1667736416049-59e7ef421ca6?q=80&w=1585&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Luxury Himalayan Retreats",
      subtitle: "Where Spirituality Meets Luxury",
      location: "Rishikesh, Uttarakhand",
      badge: "5-Star Rated",
    },
    {
      image: "https://images.unsplash.com/photo-1610715936287-6c2ad208cdbf?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Divine Riverfront Experiences",
      subtitle: "Wake up to the Sacred Ganga Aarti",
      location: "Haridwar, Uttarakhand",
      badge: "Award Winning",
    },
    {
      image: "https://images.unsplash.com/photo-1654268685409-d5d6d058f452?q=80&w=1393&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Premium Mountain Escapes",
      subtitle: "Secluded Luxury in Nature's Lap",
      location: "Mussoorie, Uttarakhand",
      badge: "Exclusive",
    },
  ];

  const features = [
    {
      icon: "fas fa-spa",
      title: "Ayurvedic Rejuvenation",
      description: "Traditional Panchakarma therapies by certified practitioners",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      icon: "fas fa-om",
      title: "Yoga & Meditation",
      description: "Daily sessions with Himalayan yoga masters",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      icon: "fas fa-utensils",
      title: "Organic Gourmet",
      description: "Farm-to-table Sattvic cuisine with mountain views",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      icon: "fas fa-hiking",
      title: "Guided Adventures",
      description: "Curated treks to hidden waterfalls and temples",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
  ];

  const galleryImages = {
    all: [
      {
        image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "rooms",
        title: "Luxury Suite",
      },
      {
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "yoga",
        title: "Sunrise Yoga",
      },
      {
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "dining",
        title: "Organic Dining",
      },
      {
        image: "https://images.unsplash.com/photo-1540390769625-2fc3f8b1d50c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "spa",
        title: "Spa Therapy",
      },
      {
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "nature",
        title: "Mountain Views",
      },
      {
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "pool",
        title: "Infinity Pool",
      },
    ],
    rooms: [
      {
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "rooms",
        title: "River View Suite",
      },
      {
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "rooms",
        title: "Luxury Villa",
      },
    ],
    yoga: [
      {
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "yoga",
        title: "Group Session",
      },
      {
        image: "https://images.unsplash.com/photo-1593810450967-f9c42742e326?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        category: "yoga",
        title: "Meditation",
      },
    ],
  };

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      comment: "The Yoga Sthali transformed my life. Perfect blend of luxury and spirituality.",
      rating: 5,
      stay: "Luxury Suite - 5 Nights",
    },
    {
      name: "Rajesh Kumar",
      location: "Mumbai",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      comment: "Pebbles Resort exceeded expectations. Amazing river views and service.",
      rating: 5,
      stay: "Riverfront Villa - 3 Nights",
    },
    {
      name: "Anita Desai",
      location: "Bangalore",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      comment: "Ekaanta Retreat is perfect for solo travelers. Felt safe and peaceful.",
      rating: 4,
      stay: "Designer Room - 4 Nights",
    },
  ];

  const stats = [
    { number: "50K+", label: "Happy Guests", icon: "fas fa-smile" },
    { number: "120+", label: "Luxury Stays", icon: "fas fa-hotel" },
    { number: "4.9/5", label: "Guest Rating", icon: "fas fa-star" },
    { number: "24/7", label: "Support", icon: "fas fa-headset" },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${
          i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
      ></i>
    ));
  };

  const handleWhatsAppBooking = (hotel) => {
    const pricePerNight = hotel.price;
    
    const message = `Namaste! 🙏\n\nI'm interested in booking *${
      hotel.name
    }* at *${hotel.location}*.\n\n*Package Details:*\n• Hotel: ${
      hotel.name
    }\n• Location: ${hotel.location}\n• Star Rating: ${hotel.star_rating || 3} ★\n• Price: ₹${pricePerNight.toLocaleString()} per night\n• Rating: ${
      hotel.rating
    } ⭐\n\n*Amenities:*\n${hotel.amenities?.map(a => `• ${a}`).join('\n') || '• Standard amenities'}\n\nPlease provide availability and booking procedure. Thank you!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918410532027?text=${encodedMessage}`, "_blank");
  };

  // Show skeleton loading only on initial load
  if (initialLoad && loading) {
    return (
      <div className="min-h-screen overflow-hidden">
        <HeroSkeleton />
        <section className="py-24 bg-gradient-to-b from-[#F0F8FF] to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <div className="animate-pulse">
                <div className="h-16 bg-gray-300 rounded w-96 mx-auto mb-6"></div>
                <div className="h-6 bg-gray-300 rounded w-2/3 mx-auto"></div>
              </div>
            </div>
            <HotelsGridSkeleton />
          </div>
        </section>
      </div>
    );
  }

  // Show error with retry option
  if (error && hotels.length === 0 && !loading) {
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
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section - Same as before */}
      <section
        className="relative h-screen overflow-hidden"
        style={{ backgroundColor: themeColors.pureBlack }}
      >
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 transform ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-110"
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center bg-fixed"
              style={{ backgroundImage: `url(${slide.image})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
          </div>
        ))}

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-4 h-4 bg-[#E0F2F7] rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-[#569BB8]/30 rounded-full animate-pulse animation-delay-1000"></div>
          <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-[#D89F6B] rounded-full animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div
            className="text-white max-w-2xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="flex items-center mb-6">
              <div className="w-16 h-1 bg-[#397FAF] mr-4"></div>
              <span className="text-[#E0F2F7] font-semibold tracking-widest">
                PREMIUM UTTARAKHAND RETREATS
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight text-[#E0F2F7]">
              {heroSlides[currentSlide].title}
            </h1>

            <p className="text-2xl md:text-3xl mb-8 text-[#A4C6B1] font-light">
              {heroSlides[currentSlide].subtitle}
            </p>

            <div className="flex items-center mb-8 text-lg">
              <i className="fas fa-map-marker-alt text-[#397FAF] mr-3 text-xl"></i>
              <span>{heroSlides[currentSlide].location}</span>
              <span className="mx-4">•</span>
              <span className="bg-[#8B353A] text-white px-3 py-1 rounded-full text-sm font-bold">
                {heroSlides[currentSlide].badge}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/hotels"
                className="group bg-gradient-to-r from-[#397FAF] to-[#569BB8] text-white px-10 py-5 rounded-2xl font-bold text-lg hover:from-[#569BB8] hover:to-[#397FAF] transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center"
              >
                <i className="fas fa-crown mr-3 text-[#E0F2F7]"></i>
                Explore Luxury Stays
                <i className="fas fa-arrow-right ml-3 transform group-hover:translate-x-1 transition-transform"></i>
              </Link>

              <button
                className="group border-2 border-[#E0F2F7] text-[#E0F2F7] px-10 py-5 rounded-2xl font-bold text-lg hover:bg-[#E0F2F7] hover:text-gray-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                style={{
                  borderColor: themeColors.snowWhite,
                  color: themeColors.snowWhite,
                }}
              >
                <i className="fab fa-whatsapp mr-3 text-xl"></i>
                Instant WhatsApp Booking
              </button>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/20 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center text-[#569BB8] mb-2">
                    <i className={stat.icon}></i>
                  </div>
                  <div className="text-2xl font-bold mb-1 text-[#E0F2F7]">
                    {stat.number}
                  </div>
                  <div className="text-sm text-[#A4C6B1]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? "bg-[#397FAF] scale-125"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Search Section */}
      <section className="relative z-30 -mt-20">
        <div className="container mx-auto px-4">
          <div
            className="bg-white rounded-3xl shadow-2xl p-8 transform hover:shadow-3xl transition-all duration-500 border border-[#70732A]/20"
            data-aos="fade-up"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-end">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Destination
                </label>
                <div className="relative">
                  <select className="w-full border-2 border-[#A4C6B1] rounded-xl px-6 py-4 focus:outline-none focus:border-[#397FAF] appearance-none bg-white">
                    <option>Rishikesh</option>
                    <option>Haridwar</option>
                    <option>Mussoorie</option>
                    <option>Nainital</option>
                  </select>
                  <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Check-in
                </label>
                <input
                  type="date"
                  className="w-full border-2 border-[#A4C6B1] rounded-xl px-6 py-4 focus:outline-none focus:border-[#397FAF]"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Check-out
                </label>
                <input
                  type="date"
                  className="w-full border-2 border-[#A4C6B1] rounded-xl px-6 py-4 focus:outline-none focus:border-[#397FAF]"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Guests
                </label>
                <select className="w-full border-2 border-[#A4C6B1] rounded-xl px-6 py-4 focus:outline-none focus:border-[#397FAF]">
                  <option>2 Adults</option>
                  <option>1 Adult</option>
                  <option>2 Adults, 1 Child</option>
                  <option>Family (4)</option>
                </select>
              </div>
              <div>
                <button className="w-full bg-gradient-to-r from-[#397FAF] to-[#569BB8] text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-[#569BB8] hover:to-[#397FAF] transition duration-300 transform hover:scale-105 shadow-lg">
                  <i className="fas fa-search mr-2"></i>
                  Search Stays
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hotels Grid Section */}
      <section className="py-24 bg-gradient-to-b from-[#F0F8FF] to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20" data-aos="fade-up">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Curated Luxury Stays
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Handpicked premium retreats offering unparalleled experiences in
              the lap of Himalayas
            </p>
          </div>

          {loading && !initialLoad ? (
            <HotelsGridSkeleton />
          ) : hotels.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-hotel text-5xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No Hotels Available</h3>
              <p className="text-gray-600">Check back soon for our luxury retreats.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {hotels.map((hotel, index) => (
                <div
                  key={hotel.id || index}
                  data-aos="fade-up"
                  data-aos-delay={index * 200}
                  className="group bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 border border-[#70732A]/10 flex flex-col cursor-pointer"
                  onClick={() => navigate(`/hotel/${hotel.id}`)}
                >
                  <div className="relative overflow-hidden flex-shrink-0">
                    <img
                      src={hotel.image_url}
                      alt={hotel.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
                      }}
                    />
                    <div className="absolute top-4 right-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: themeColors.maroon }}
                      >
                        {hotel.badge}
                      </span>
                    </div>
                    <div
                      className="absolute bottom-4 left-4 text-white px-3 py-1 rounded-2xl backdrop-blur-sm"
                      style={{ backgroundColor: `${themeColors.pureBlack}80` }}
                    >
                      <div className="flex items-center">
                        <span className="text-[#E0F2F7] mr-1 text-sm">
                          {hotel.rating.toFixed(1)}
                        </span>
                        <i className="fas fa-star text-[#E0F2F7] mr-1 text-xs"></i>
                        <span className="text-xs">({hotel.reviews})</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-4 flex-grow">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                        {hotel.name}
                      </h3>
                      <div className="flex items-center text-gray-600 mb-3">
                        <i className="fas fa-map-marker-alt text-[#397FAF] mr-2 text-sm"></i>
                        <span className="text-sm">{hotel.location}</span>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {hotel.plainDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {hotel.amenities?.slice(0, 2).map((amenity, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 rounded-full text-xs text-white"
                            style={{ backgroundColor: themeColors.seafoamGreen }}
                          >
                            {amenity}
                          </span>
                        ))}
                        {hotel.amenities?.length > 2 && (
                          <span
                            className="px-2 py-1 rounded-full text-xs text-white"
                            style={{ backgroundColor: themeColors.mountainBlue }}
                          >
                            +{hotel.amenities.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <div
                            className="text-2xl font-bold"
                            style={{ color: themeColors.ceruleanBlue }}
                          >
                            ₹{hotel.price.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">per night</div>
                        </div>
                        <button
                          className="w-10 h-10 rounded-xl flex items-center justify-center transition duration-300 transform hover:scale-110"
                          style={{
                            border: `2px solid ${themeColors.lightOrange}`,
                            color: themeColors.lightOrange,
                          }}
                        >
                          <i className="far fa-heart"></i>
                        </button>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWhatsAppBooking(hotel);
                        }}
                        className="w-full text-white px-4 py-3 rounded-xl font-semibold transition duration-300 transform hover:scale-105 text-sm"
                        style={{
                          backgroundColor: themeColors.ceruleanBlue,
                          backgroundImage: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`,
                        }}
                      >
                        <i className="fab fa-whatsapp mr-2"></i>
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* View All Hotels Button */}
          {hotels.length > 0 && (
            <div className="text-center mt-12" data-aos="fade-up">
              <Link
                to="/hotels"
                className="inline-flex items-center text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
                style={{
                  backgroundColor: themeColors.darkBrown,
                  backgroundImage: `linear-gradient(135deg, ${themeColors.darkBrown}, ${themeColors.lightOrange})`,
                }}
              >
                <i className="fas fa-hotel mr-3"></i>
                View All {hotels.length}+ Luxury Stays
                <i className="fas fa-arrow-right ml-3"></i>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Gallery Section */}
      <section
        className="py-24"
        style={{ backgroundColor: themeColors.pureBlack }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Experience Gallery
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Immerse yourself in the beauty and luxury of our retreats
            </p>
          </div>

          {/* Gallery Filters */}
          <div className="flex justify-center mb-12" data-aos="fade-up">
            <div
              className="rounded-2xl p-2 flex space-x-2"
              style={{ backgroundColor: themeColors.darkGray }}
            >
              {["all", "rooms", "yoga", "dining", "spa", "pool", "nature"].map(
                (category) => (
                  <button
                    key={category}
                    onClick={() => setActiveGallery(category)}
                    className={`px-6 py-3 rounded-xl font-semibold transition duration-300 ${
                      activeGallery === category
                        ? "text-white"
                        : "text-gray-300 hover:text-white"
                    }`}
                    style={{
                      backgroundColor:
                        activeGallery === category
                          ? themeColors.ceruleanBlue
                          : "transparent",
                    }}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Gallery Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-aos="fade-up"
          >
            {galleryImages[activeGallery]?.map((item, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer transform hover:scale-105 transition duration-500"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <div className="flex items-center">
                      <span
                        className="mr-2"
                        style={{ color: themeColors.seafoamGreen }}
                      >
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500 backdrop-blur-sm"
                  style={{ backgroundColor: `${themeColors.ceruleanBlue}40` }}
                >
                  <i className="fas fa-expand text-white"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Experience Section */}
      <section
        className="py-24 bg-gradient-to-br"
        style={{
          background: `linear-gradient(135deg, ${themeColors.snowWhite}20, ${themeColors.mountainBlue}10)`,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
                Experience the Magic
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Watch how our guests transform their lives through spiritual
                journeys, luxury accommodations, and holistic wellness
                experiences in the heart of Himalayas.
              </p>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 group cursor-pointer"
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition duration-300"
                      style={{
                        backgroundColor: `${themeColors.seafoamGreen}20`,
                      }}
                    >
                      <i
                        className={feature.icon}
                        style={{ color: themeColors.mountainBlue }}
                      ></i>
                    </div>
                    <div className="flex-1">
                      <h3
                        className="text-xl font-bold text-gray-800 mb-2 group-hover:transition duration-300"
                        style={{
                          color: themeColors.mountainBlue,
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative" data-aos="fade-left">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                {!isVideoPlaying ? (
                  <div className="aspect-video bg-gray-800 relative group cursor-pointer">
                    <img
                      src="https://images.unsplash.com/photo-1588418076147-8e56c8f87470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                      alt="Video Thumbnail"
                      className="w-full h-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        onClick={() => setIsVideoPlaying(true)}
                        className="w-20 h-20 rounded-full flex items-center justify-center transform group-hover:scale-110 transition duration-300 shadow-2xl"
                        style={{ backgroundColor: themeColors.ceruleanBlue }}
                      >
                        <i className="fas fa-play text-white text-2xl ml-1"></i>
                      </button>
                    </div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">
                        Experience Uttarakhand
                      </h3>
                      <p>Watch our 2-minute journey film</p>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video bg-black">
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <div className="text-center">
                        <i className="fas fa-play-circle text-6xl mb-4"></i>
                        <p>Video Player</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20" data-aos="fade-up">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Guest Stories
            </h2>
            <p className="text-xl text-gray-600">
              Life-changing experiences from our cherished guests
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                data-aos="flip-left"
                data-aos-delay={index * 200}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 group border"
                style={{ borderColor: `${themeColors.seafoamGreen}30` }}
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-2xl object-cover mr-4 group-hover:scale-110 transition duration-300"
                  />
                  <div>
                    <h4
                      className="font-bold text-lg"
                      style={{ color: themeColors.mountainBlue }}
                    >
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {testimonial.location}
                    </p>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: themeColors.lightOrange }}
                    >
                      {testimonial.stay}
                    </p>
                  </div>
                </div>
                <div className="flex mb-4 text-sm">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-700 italic text-lg leading-relaxed">
                  "{testimonial.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`,
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div className="relative container mx-auto px-4 text-center">
          <div data-aos="zoom-in">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Begin Your Spiritual Journey
            </h2>
            <p className="text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
              Join thousands of seekers who found peace, luxury, and
              transformation in the sacred lands of Uttarakhand
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/hotels"
                className="bg-white px-12 py-6 rounded-2xl font-bold text-xl hover:scale-105 transition duration-300 shadow-2xl flex items-center"
                style={{
                  color: themeColors.ceruleanBlue,
                  background: `linear-gradient(135deg, white, ${themeColors.snowWhite})`,
                }}
              >
                <i className="fas fa-crown mr-3"></i>
                Explore All Retreats
                <i className="fas fa-arrow-right ml-3"></i>
              </Link>
              <button
                className="border-2 border-white text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-white transition duration-300 flex items-center"
                style={{
                  ":hover": {
                    backgroundColor: "white",
                    color: themeColors.ceruleanBlue,
                  },
                }}
              >
                <i className="fab fa-whatsapp mr-3 text-2xl"></i>
                Get Personal Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Elements */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <button
          className="text-white w-14 h-14 rounded-2xl shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
          style={{ backgroundColor: themeColors.ceruleanBlue }}
        >
          <i className="fab fa-whatsapp text-2xl"></i>
        </button>
        <button
          className="text-white w-14 h-14 rounded-2xl shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
          style={{ backgroundColor: themeColors.mountainBlue }}
        >
          <i className="fas fa-phone text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default Home;