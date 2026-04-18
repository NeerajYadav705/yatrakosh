import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { hotelService } from "../services/api";

// Skeleton Loading Component for Hotel Detail
const HotelDetailSkeleton = () => (
  <div className="min-h-screen bg-gray-50">
    {/* Hero Skeleton */}
    <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] bg-gray-800 animate-pulse">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="h-4 bg-gray-600 rounded w-32 mb-2 md:mb-3"></div>
          <div className="h-8 md:h-12 bg-gray-600 rounded w-64 md:w-96 mb-1 md:mb-2"></div>
          <div className="flex flex-wrap items-center gap-2 md:gap-4">
            <div className="h-4 bg-gray-600 rounded w-32"></div>
            <div className="h-4 bg-gray-600 rounded w-40"></div>
          </div>
        </div>
      </div>
    </div>

    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Content Skeleton */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-5 md:p-6 lg:p-8 mb-6 md:mb-8 shadow-sm animate-pulse">
            <div className="h-6 md:h-8 bg-gray-300 rounded w-48 mb-3 md:mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-11/12"></div>
              <div className="h-4 bg-gray-300 rounded w-10/12"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-9/12"></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 md:p-6 lg:p-8 shadow-sm animate-pulse">
            <div className="h-6 md:h-8 bg-gray-300 rounded w-64 mb-4 md:mb-6"></div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex items-center gap-2 md:gap-3">
                  <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Skeleton */}
        <div className="animate-pulse">
          <div className="bg-white rounded-2xl p-5 md:p-6 shadow-lg sticky top-24">
            <div className="h-8 bg-gray-300 rounded w-32 mb-1 md:mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-40 mb-4 md:mb-6"></div>
            <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
              <div>
                <div className="h-4 bg-gray-300 rounded w-24 mb-1 md:mb-2"></div>
                <div className="h-10 bg-gray-300 rounded-xl"></div>
              </div>
              <div>
                <div className="h-4 bg-gray-300 rounded w-24 mb-1 md:mb-2"></div>
                <div className="h-10 bg-gray-300 rounded-xl"></div>
              </div>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div>
                  <div className="h-4 bg-gray-300 rounded w-16 mb-1 md:mb-2"></div>
                  <div className="h-10 bg-gray-300 rounded-xl"></div>
                </div>
                <div>
                  <div className="h-4 bg-gray-300 rounded w-16 mb-1 md:mb-2"></div>
                  <div className="h-10 bg-gray-300 rounded-xl"></div>
                </div>
              </div>
            </div>
            <div className="h-12 bg-gray-300 rounded-xl mb-3 md:mb-4"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const HotelDetail = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 2,
    rooms: 1,
  });
  
  // Ref to track if data is already fetched for this hotel
  const dataFetchedRef = useRef(false);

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

  // Check if hotel data is in sessionStorage
  const getCachedHotel = (hotelId) => {
    try {
      const cached = sessionStorage.getItem(`cached_hotel_${hotelId}`);
      const timestamp = sessionStorage.getItem(`cached_hotel_${hotelId}_timestamp`);
      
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

  const setCachedHotel = (hotelId, data) => {
    try {
      sessionStorage.setItem(`cached_hotel_${hotelId}`, JSON.stringify(data));
      sessionStorage.setItem(`cached_hotel_${hotelId}_timestamp`, Date.now().toString());
    } catch (err) {
      console.error("Cache write error:", err);
    }
  };

  const processHotelData = (hotelData) => {
    // Create images array from main image and gallery
    const images = [];
    if (hotelData.image_url) {
      let imageUrl = hotelData.image_url;
      if (imageUrl && !imageUrl.startsWith('http')) {
        imageUrl = `http://localhost:8000${imageUrl}`;
      }
      images.push(imageUrl);
    }
    if (hotelData.gallery_images && hotelData.gallery_images.length > 0) {
      hotelData.gallery_images.forEach(img => {
        let galleryUrl = img;
        if (galleryUrl && !galleryUrl.startsWith('http')) {
          galleryUrl = `http://localhost:8000${galleryUrl}`;
        }
        images.push(galleryUrl);
      });
    }
    
    // Add placeholder if no images
    if (images.length === 0) {
      images.push("https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80");
    }
    
    hotelData.images = images;
    
    // Parse amenities from boolean fields if not already present
    if (!hotelData.amenities || hotelData.amenities.length === 0) {
      const amenities = [];
      if (hotelData.wifi) amenities.push('Free WiFi');
      if (hotelData.parking) amenities.push('Free Parking');
      if (hotelData.restaurant) amenities.push('Restaurant');
      if (hotelData.swimming_pool) amenities.push('Swimming Pool');
      if (hotelData.gym) amenities.push('Fitness Center');
      if (hotelData.spa) amenities.push('Spa & Wellness');
      if (hotelData.room_service) amenities.push('Room Service');
      if (hotelData.airport_shuttle) amenities.push('Airport Shuttle');
      hotelData.amenities = amenities;
    }
    
    return hotelData;
  };

  const fetchHotelDetails = async (forceRefresh = false) => {
    // Check cache first if not force refresh
    if (!forceRefresh) {
      const cachedData = getCachedHotel(id);
      if (cachedData) {
        console.log("Using cached hotel data");
        setHotel(cachedData);
        setLoading(false);
        return;
      }
    }

    try {
      setLoading(true);
      setError(null);

      const response = await hotelService.getHotelById(id);
      
      if (response.data?.success && response.data.data) {
        const processedHotel = processHotelData(response.data.data);
        
        // Cache the processed hotel data
        setCachedHotel(id, processedHotel);
        
        setHotel(processedHotel);
      } else {
        setError(response.data?.message || "Hotel not found");
        setHotel(null);
      }
    } catch (err) {
      console.error("Hotel fetch error:", err);
      setError("Failed to load hotel details. Please try again later.");
      setHotel(null);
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
    
    // Reset state when ID changes
    setSelectedImage(0);
    setBookingData({
      checkIn: "",
      checkOut: "",
      guests: 2,
      rooms: 1,
    });
    
    // Only fetch if not already fetched for this hotel in this session
    // or if ID changed
    if (dataFetchedRef.current !== id) {
      dataFetchedRef.current = id;
      fetchHotelDetails();
    }
    
    window.scrollTo(0, 0);
  }, [id]);

  const handleWhatsAppBooking = () => {
    if (!hotel) return;
    
    const pricePerNight = hotel.price;
    
    const nights = bookingData.checkIn && bookingData.checkOut 
      ? Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24))
      : 1;
    
    const totalPrice = pricePerNight * nights * bookingData.rooms;
    
    // Strip HTML tags for WhatsApp message
    const stripHtml = (html) => {
      if (!html) return '';
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      return tmp.textContent || tmp.innerText || '';
    };
    
    const plainDescription = hotel.description ? stripHtml(hotel.description).substring(0, 200) : '';
    
    const message = `Namaste! 🙏\n\nI'm interested in booking *${hotel.name}* at *${hotel.location}*.\n\n*Booking Details:*\n• Hotel: ${hotel.name}\n• Location: ${hotel.location}\n• Star Rating: ${hotel.star_rating || 3} ★\n• Check-in: ${bookingData.checkIn || "TBD"}\n• Check-out: ${bookingData.checkOut || "TBD"}\n• Guests: ${bookingData.guests}\n• Rooms: ${bookingData.rooms}\n• Nights: ${nights}\n• Price per night: ₹${pricePerNight.toLocaleString()}\n• Total: ₹${totalPrice.toLocaleString()}\n\n*Amenities Included:*\n${hotel.amenities?.map(a => `• ${a}`).join('\n') || '• Standard amenities'}\n\n*Description:*\n${plainDescription}...\n\nPlease confirm availability and share booking procedure. Thank you!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918410532027?text=${encodedMessage}`, "_blank");
  };

  const renderStars = (rating) => {
    const starRating = rating || 3;
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < Math.floor(starRating) ? "text-yellow-400" : "text-gray-300"} text-sm md:text-base`}
      ></i>
    ));
  };

  // Calculate nights for price summary
  const calculateNights = () => {
    if (bookingData.checkIn && bookingData.checkOut) {
      return Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24));
    }
    return 1;
  };

  const calculateTotalPrice = () => {
    if (!hotel) return 0;
    return hotel.price * calculateNights() * bookingData.rooms;
  };

  if (loading) {
    return <HotelDetailSkeleton />;
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-4 md:p-8">
          <i className="fas fa-exclamation-circle text-5xl md:text-6xl text-red-500 mb-4"></i>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">Hotel Not Found</h2>
          <p className="text-gray-600 mb-6">{error || "The hotel you're looking for doesn't exist."}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => fetchHotelDetails(true)}
              className="inline-flex items-center justify-center px-4 md:px-6 py-2 md:py-3 bg-[#397FAF] text-white rounded-xl hover:bg-[#569BB8] transition text-sm md:text-base"
            >
              <i className="fas fa-sync-alt mr-2"></i>
              Try Again
            </button>
            <Link
              to="/hotels"
              className="inline-flex items-center justify-center px-4 md:px-6 py-2 md:py-3 border border-[#397FAF] text-[#397FAF] rounded-xl hover:bg-[#397FAF]/10 transition text-sm md:text-base"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Hotels
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] bg-black">
        <img
          src={hotel.images && hotel.images[selectedImage] ? hotel.images[selectedImage] : hotel.image_url}
          alt={hotel.name}
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 lg:p-8 text-white">
          <div className="container mx-auto">
            <Link to="/hotels" className="inline-flex items-center text-white/80 hover:text-white mb-2 md:mb-3 transition text-sm md:text-base">
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Hotels
            </Link>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-1 md:mb-2">{hotel.name}</h1>
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              <div className="flex items-center text-sm md:text-base">
                <i className="fas fa-map-marker-alt text-[#A4C6B1] mr-1 md:mr-2"></i>
                <span>{hotel.location}</span>
              </div>
              <div className="flex items-center">
                {renderStars(hotel.star_rating)}
                <span className="ml-1 md:ml-2 text-xs md:text-sm">({hotel.star_rating || 3} Star Hotel)</span>
              </div>
              {hotel.status === 'active' && (
                <div className="flex items-center bg-green-500/20 px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                  <i className="fas fa-check-circle text-green-400 mr-1 md:mr-2 text-xs md:text-sm"></i>
                  <span className="text-xs md:text-sm">Available</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail Gallery */}
      {hotel.images && hotel.images.length > 1 && (
        <div className="container mx-auto px-4 mt-4 md:mt-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {hotel.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition ${
                  selectedImage === idx ? "border-[#397FAF]" : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img 
                  src={img} 
                  alt={`View ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6 md:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Description */}
            <div className="bg-white rounded-2xl p-5 md:p-6 lg:p-8 mb-6 md:mb-8 shadow-sm" data-aos="fade-up">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4">About {hotel.name}</h2>
              <div 
                className="text-gray-600 leading-relaxed prose prose-sm md:prose-base max-w-none"
                dangerouslySetInnerHTML={{ __html: hotel.description || 'No description available.' }}
              />
              
              {hotel.cancellation_policy && (
                <div className="mt-5 md:mt-6 p-3 md:p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-start gap-2 md:gap-3">
                    <i className="fas fa-calendar-alt text-blue-600 mt-1 text-sm md:text-base"></i>
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-1 text-sm md:text-base">Cancellation Policy</h4>
                      <p className="text-xs md:text-sm text-blue-700">{hotel.cancellation_policy}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Amenities */}
            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="bg-white rounded-2xl p-5 md:p-6 lg:p-8 mb-6 md:mb-8 shadow-sm" data-aos="fade-up" data-aos-delay="100">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Amenities & Services</h2>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {hotel.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 md:gap-3 p-1 md:p-2 rounded-lg hover:bg-gray-50 transition">
                      <i className="fas fa-check-circle text-[#397FAF] text-sm md:text-base"></i>
                      <span className="text-gray-700 text-sm md:text-base">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PDF Brochure */}
            {hotel.pdf_url && (
              <div className="bg-white rounded-2xl p-5 md:p-6 lg:p-8 shadow-sm" data-aos="fade-up" data-aos-delay="200">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4">Brochure</h2>
                <a 
                  href={hotel.pdf_url.startsWith('http') ? hotel.pdf_url : `http://localhost:8000${hotel.pdf_url}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition text-sm md:text-base"
                >
                  <i className="fas fa-file-pdf text-xl md:text-2xl"></i>
                  <div>
                    <div className="font-semibold">Download Hotel Brochure</div>
                    <div className="text-xs md:text-sm text-gray-500">PDF format</div>
                  </div>
                  <i className="fas fa-download ml-1 md:ml-2"></i>
                </a>
              </div>
            )}
          </div>

          {/* Booking Sidebar */}
          <div data-aos="fade-left">
            <div className="bg-white rounded-2xl p-5 md:p-6 shadow-lg sticky top-24">
              <div className="mb-4 md:mb-6">
                <div className="text-2xl md:text-3xl font-bold text-[#397FAF] mb-1 md:mb-2">
                  ₹{hotel.price?.toLocaleString() || '0'}
                  <span className="text-sm md:text-base text-gray-500 font-normal">/night</span>
                </div>
                <div className="flex items-center mt-1 md:mt-2">
                  {renderStars(hotel.star_rating)}
                  <span className="ml-1 md:ml-2 text-xs md:text-sm text-gray-600">{hotel.star_rating || 3} Star Hotel</span>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
                <div>
                  <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">Check-in Date</label>
                  <input
                    type="date"
                    value={bookingData.checkIn}
                    onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                    className="w-full border rounded-xl px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">Check-out Date</label>
                  <input
                    type="date"
                    value={bookingData.checkOut}
                    onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                    className="w-full border rounded-xl px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition"
                    min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">Guests</label>
                    <select
                      value={bookingData.guests}
                      onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                      className="w-full border rounded-xl px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-2">Rooms</label>
                    <select
                      value={bookingData.rooms}
                      onChange={(e) => setBookingData({ ...bookingData, rooms: parseInt(e.target.value) })}
                      className="w-full border rounded-xl px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition"
                    >
                      {[1, 2, 3, 4].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Room' : 'Rooms'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              {bookingData.checkIn && bookingData.checkOut && (
                <div className="mb-4 md:mb-6 p-3 md:p-4 bg-gray-50 rounded-xl animate-fadeIn">
                  <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-sm md:text-base">Price Summary</h4>
                  <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">₹{hotel.price?.toLocaleString()} x {calculateNights()} nights</span>
                      <span className="font-semibold">₹{(hotel.price * calculateNights()).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">x {bookingData.rooms} room(s)</span>
                      <span className="font-semibold">₹{(hotel.price * calculateNights() * bookingData.rooms).toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-1 md:pt-2 mt-1 md:mt-2">
                      <div className="flex justify-between font-bold">
                        <span>Total</span>
                        <span className="text-[#397FAF]">₹{calculateTotalPrice().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleWhatsAppBooking}
                className="w-full bg-gradient-to-r from-[#397FAF] to-[#569BB8] text-white py-3 md:py-4 rounded-xl font-semibold hover:scale-105 transition-transform mb-3 md:mb-4 text-sm md:text-base shadow-md hover:shadow-lg"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Book Now via WhatsApp
              </button>

              <div className="text-center text-xs md:text-sm text-gray-500">
                <i className="fas fa-shield-alt mr-1"></i>
                Secure booking • Best price guaranteed
              </div>

              <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t">
                <div className="flex justify-between text-xs md:text-sm mb-1 md:mb-2">
                  <span className="text-gray-600">Check-in:</span>
                  <span className="font-semibold">{hotel.check_in_time || "2:00 PM"}</span>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-600">Check-out:</span>
                  <span className="font-semibold">{hotel.check_out_time || "12:00 PM"}</span>
                </div>
                {hotel.cancellation_policy && (
                  <div className="mt-2 md:mt-3 pt-2 md:pt-3 border-t">
                    <div className="flex items-start gap-1 md:gap-2 text-xs text-gray-500">
                      <i className="fas fa-info-circle mt-0.5 text-xs"></i>
                      <span className="text-xs">{hotel.cancellation_policy}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-4 md:bottom-6 right-4 md:right-6 z-50">
        <button
          onClick={handleWhatsAppBooking}
          className="bg-green-500 text-white w-12 h-12 md:w-14 md:h-14 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center hover:shadow-green-500/50"
        >
          <i className="fab fa-whatsapp text-xl md:text-2xl"></i>
        </button>
      </div>

      {/* Custom CSS for better HTML rendering */}
      <style jsx>{`
        .prose p {
          margin-bottom: 0.75rem;
        }
        .prose ul, .prose ol {
          margin-left: 1.25rem;
          margin-bottom: 0.75rem;
        }
        .prose li {
          margin-bottom: 0.25rem;
        }
        .prose strong {
          font-weight: 600;
          color: #1f2937;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @media (min-width: 768px) {
          .prose p {
            margin-bottom: 1rem;
          }
          .prose ul, .prose ol {
            margin-left: 1.5rem;
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default HotelDetail;