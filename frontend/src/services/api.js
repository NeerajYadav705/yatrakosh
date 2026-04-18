import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("customer_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("customer_token");
      localStorage.removeItem("customer");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

// Customer Authentication Service
export const customerService = {
  // Register new customer
  register: (customerData) => api.post("/customer/register", customerData),

  // Login customer
  login: (credentials) => api.post("/customer/login", credentials),

  // Get customer profile
  getProfile: () => api.get("/customer/profile"),

  // Update customer profile
  updateProfile: (profileData) => api.put("/customer/profile", profileData),

  // Change password
  changePassword: (passwordData) =>
    api.put("/customer/change-password", passwordData),

  // Logout (client-side only)
  logout: () => {
    localStorage.removeItem("customer_token");
    localStorage.removeItem("customer");
  },
};

// Customer Booking Service
export const bookingService = {
  // Get all bookings for logged-in customer
  getMyBookings: () => api.get("/customer/bookings"),

  // Get single booking details
  getBookingById: (id) => api.get(`/customer/bookings/${id}`),

  // Create new booking
  createBooking: (bookingData) => api.post("/customer/bookings", bookingData),

  // Cancel booking
  cancelBooking: (id) => api.put(`/customer/bookings/${id}/cancel`),

  // Get booking invoice
  getInvoice: (id) =>
    api.get(`/customer/bookings/${id}/invoice`, {
      responseType: "blob", // For PDF download
    }),
};

// Hotel API Service
export const hotelService = {
  getAllHotels: () => api.get("/hotels"),
  getHotelById: (id) => api.get(`/hotels/${id}`),
  searchHotels: (filters) => api.get("/hotels/search", { params: filters }),
  getAvailableHotels: (checkIn, checkOut, guests) =>
    api.get("/hotels/available", {
      params: { check_in: checkIn, check_out: checkOut, guests },
    }),
};

// Vehicle API Service
export const vehicleService = {
  getAllVehicles: () => api.get("/vehicles"),
  getVehicleById: (id) => api.get(`/vehicles/${id}`),
  filterVehicles: (filters) => api.get("/vehicles/filter", { params: filters }),
  getAvailableVehicles: (startDate, endDate) =>
    api.get("/vehicles/available", {
      params: { start_date: startDate, end_date: endDate },
    }),
};

// Package API Service
export const packageService = {
  getAllPackages: () => api.get("/packages"),
  getPackageById: (id) => api.get(`/packages/${id}`),
  getFeaturedPackages: () => api.get("/packages/featured"),
  filterPackages: (filters) => api.get("/packages/filter", { params: filters }),
  getAvailablePackages: (dates) =>
    api.get("/packages/available", { params: dates }),
};

// Blogs Api Service
export const blogService = {
  getAllBlogs: (params = {}) => axios.get(`${API_BASE_URL}/blogs`, { params }),
  getBlogBySlug: (slug) => axios.get(`${API_BASE_URL}/blogs/${slug}`),
  getFeaturedBlogs: () => axios.get(`${API_BASE_URL}/blogs/featured/recent`),
};

// Page API Service
export const pageService = {
  getPageBySlug: (slug) => api.get(`/pages/${slug}`),
  getAllPages: () => api.get("/pages"),
};
// Contact/WhatsApp Service
export const contactService = {
  // Send booking inquiry via WhatsApp (client-side implementation)
  sendWhatsAppInquiry: (inquiryData) => {
    const { type, item, checkIn, checkOut, guests, rooms, message } =
      inquiryData;

    const phoneNumber = "918410532027"; // Your WhatsApp number
    const text = `Namaste! 🙏\n\nI'm interested in booking:\n\n*${type}:* ${item.name}\n*Location:* ${item.location}\n*Check-in:* ${checkIn}\n*Check-out:* ${checkOut}\n*Guests:* ${guests}\n*Rooms:* ${rooms}\n\n*Message:* ${message}\n\nPlease provide availability and booking procedure. Thank you!`;

    const encodedMessage = encodeURIComponent(text);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  },

  // Quick hotel booking via WhatsApp
  quickHotelBooking: (hotel, checkIn, checkOut, guests, rooms) => {
    const phoneNumber = "918410532027";
    const text = `Namaste! 🙏\n\nI want to book *${hotel.name}* immediately!\n\n*Hotel Details:*\n• Name: ${hotel.name}\n• Location: ${hotel.location}\n• Price: ₹${hotel.price?.toLocaleString()}/night\n• Rating: ${hotel.rating} ⭐\n\n*Booking Details:*\n• Check-in: ${checkIn}\n• Check-out: ${checkOut}\n• Guests: ${guests}\n• Rooms: ${rooms}\n\nPlease confirm availability and proceed with booking. Thank you!`;

    const encodedMessage = encodeURIComponent(text);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  },

  // Quick vehicle booking via WhatsApp
  quickVehicleBooking: (vehicle, startDate, endDate, pickupLocation) => {
    const phoneNumber = "918410532027";
    const text = `Namaste! 🙏\n\nI want to book *${vehicle.name}* immediately!\n\n*Vehicle Details:*\n• Name: ${vehicle.name}\n• Type: ${vehicle.type}\n• Price: ₹${vehicle.price?.toLocaleString()}/day\n• Capacity: ${vehicle.capacity} people\n\n*Booking Details:*\n• Start Date: ${startDate}\n• End Date: ${endDate}\n• Pickup Location: ${pickupLocation}\n\nPlease confirm availability and proceed with booking. Thank you!`;

    const encodedMessage = encodeURIComponent(text);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  },

  // Call service
  makeCall: (phoneNumber = "918410532027") => {
    return `tel:${phoneNumber}`;
  },
};

// Utility functions for auth
export const authUtils = {
  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem("customer_token");
  },

  // Get stored customer data
  getCustomer: () => {
    const customer = localStorage.getItem("customer");
    return customer ? JSON.parse(customer) : null;
  },

  // Get auth token
  getToken: () => {
    return localStorage.getItem("customer_token");
  },

  // Set auth data after login
  setAuthData: (customer, token) => {
    localStorage.setItem("customer_token", token);
    localStorage.setItem("customer", JSON.stringify(customer));
  },

  // Clear auth data on logout
  clearAuthData: () => {
    localStorage.removeItem("customer_token");
    localStorage.removeItem("customer");
  },
};

export default api;
