// src/pages/DynamicPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import api, { hotelService, blogService, packageService } from "../services/api";

const DynamicPage = () => {
  const { pageSlug } = useParams();
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [popularPackages, setPopularPackages] = useState([]);
  const [sidebarLoading, setSidebarLoading] = useState(true);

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

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });
    if (pageSlug) {
      fetchPage();
      fetchSidebarContent();
    }
    window.scrollTo(0, 0);
  }, [pageSlug]);

  const fetchPage = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.get(`/pages/${pageSlug}`);
      
      if (response.data?.success) {
        setPageData(response.data.data);
      } else {
        setError(response.data?.message || "Page not found");
      }
    } catch (error) {
      console.error("Error fetching page:", error);
      setError(error.response?.data?.message || "Failed to load page. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const fetchSidebarContent = async () => {
    try {
      setSidebarLoading(true);
      
      // Fetch recent blogs
      const blogsResponse = await blogService.getAllBlogs();
      if (blogsResponse.data?.success) {
        const blogs = blogsResponse.data.data.data || blogsResponse.data.data || [];
        setRecentBlogs(blogs.slice(0, 3));
      }
      
      // Fetch featured hotels
      const hotelsResponse = await hotelService.getAllHotels();
      if (hotelsResponse.data?.success) {
        const hotels = hotelsResponse.data.data || [];
        setFeaturedHotels(hotels.slice(0, 3));
      }
      
      // Fetch popular packages
      const packagesResponse = await packageService.getAllPackages();
      if (packagesResponse.data?.success) {
        const packages = packagesResponse.data.data || [];
        setPopularPackages(packages.slice(0, 3));
      }
      
    } catch (error) {
      console.error("Error fetching sidebar content:", error);
    } finally {
      setSidebarLoading(false);
    }
  };

  const stripHtmlTags = (html) => {
    if (!html) return "";
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Recent";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Get page details based on slug
  const getPageDetails = () => {
    switch(pageSlug) {
      case 'contact-us':
        return {
          icon: "fas fa-envelope",
          gradient: "from-blue-500 to-cyan-500",
          title: "Contact Us",
          description: "We'd love to hear from you. Reach out to us anytime.",
          bgImage: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        };
      case 'booking-guide':
        return {
          icon: "fas fa-book-open",
          gradient: "from-green-500 to-emerald-500",
          title: "Booking Guide",
          description: "Everything you need to know about booking your stay.",
          bgImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        };
      case 'faqs':
        return {
          icon: "fas fa-question-circle",
          gradient: "from-purple-500 to-pink-500",
          title: "FAQs",
          description: "Find answers to commonly asked questions.",
          bgImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        };
      case 'privacy-policy':
        return {
          icon: "fas fa-shield-alt",
          gradient: "from-indigo-500 to-blue-500",
          title: "Privacy Policy",
          description: "How we protect and handle your information.",
          bgImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        };
      case 'terms-of-service':
        return {
          icon: "fas fa-file-contract",
          gradient: "from-red-500 to-orange-500",
          title: "Terms of Service",
          description: "Please read our terms and conditions carefully.",
          bgImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        };
      default:
        return {
          icon: "fas fa-file-alt",
          gradient: "from-[#397FAF] to-[#569BB8]",
          title: pageData?.title || "Page",
          description: "Information about our services",
          bgImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        };
    }
  };

  // Skeleton Loader Component
  const SkeletonLoader = () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-gray-200 rounded-lg w-3/4"></div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      </div>
      <div className="h-32 bg-gray-200 rounded-lg"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  );

  const SidebarSkeleton = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="h-10 bg-gray-200 rounded-xl"></div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3">
              <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const pageDetails = getPageDetails();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section Skeleton */}
        <div className="relative h-[40vh] md:h-[50vh] bg-gray-200 animate-pulse">
          <div className="absolute inset-0 bg-gray-300"></div>
        </div>
        
        {/* Content Section Skeleton */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <SkeletonLoader />
              </div>
            </div>
            <div className="lg:col-span-1">
              <SidebarSkeleton />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 max-w-md">
          <i className="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
          <p className="text-gray-600 mb-6">{error || "The page you're looking for doesn't exist."}</p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-[#397FAF] text-white rounded-xl hover:bg-[#569BB8] transition"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Parallax Effect */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={pageDetails.bgImage}
            alt={pageDetails.title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${pageDetails.gradient} opacity-90`}></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center">
          <div className="container mx-auto px-4" data-aos="fade-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl mb-6">
              <i className={`${pageDetails.icon} text-4xl text-white`}></i>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {pageData.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              {pageDetails.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area with Sidebar */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 2/3 width */}
          <div className="lg:col-span-2">
            {/* Breadcrumb */}
            <div className="mb-6" data-aos="fade-up">
              <nav className="flex items-center space-x-2 text-sm text-gray-500">
                <Link to="/" className="hover:text-[#397FAF] transition">
                  <i className="fas fa-home mr-1"></i>
                  Home
                </Link>
                <i className="fas fa-chevron-right text-xs"></i>
                <span className="text-[#397FAF] font-medium">{pageData.title}</span>
              </nav>
            </div>

            {/* Main Content Card */}
            <div 
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Decorative Header */}
              <div className={`h-1 bg-gradient-to-r ${pageDetails.gradient}`}></div>
              
              {/* Content */}
              <div className="p-6 md:p-8">
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-p:text-gray-600 prose-a:text-[#397FAF] prose-img:rounded-xl prose-img:shadow-md"
                  dangerouslySetInnerHTML={{ __html: pageData.content }}
                />
              </div>
            </div>
          </div>

          {/* Sidebar - Sticky with Scroll */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6" data-aos="fade-left" data-aos-delay="200">
              {/* Search Widget */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-search text-[#397FAF] mr-2"></i>
                  Search
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full border rounded-xl px-4 py-3 pl-12 focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20"
                  />
                  <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
              </div>

              {/* Recent Blog Posts */}
              {sidebarLoading ? (
                <div className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : recentBlogs.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i className="fas fa-newspaper text-[#397FAF] mr-2"></i>
                    Recent Articles
                  </h3>
                  <div className="space-y-4">
                    {recentBlogs.map((blog) => (
                      <Link
                        key={blog.id}
                        to={`/blog/${blog.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={blog.featured_image || "https://via.placeholder.com/80x80?text=Blog"}
                              alt={blog.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 group-hover:text-[#397FAF] transition line-clamp-2 text-sm">
                              {blog.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                              {formatDate(blog.published_at)}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <Link
                      to="/blog"
                      className="text-[#397FAF] text-sm font-semibold hover:text-[#569BB8] transition inline-flex items-center"
                    >
                      View All Articles
                      <i className="fas fa-arrow-right ml-2"></i>
                    </Link>
                  </div>
                </div>
              )}

              {/* Featured Hotels */}
              {sidebarLoading ? (
                <div className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : featuredHotels.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i className="fas fa-hotel text-[#397FAF] mr-2"></i>
                    Featured Stays
                  </h3>
                  <div className="space-y-4">
                    {featuredHotels.map((hotel) => (
                      <Link
                        key={hotel.id}
                        to={`/hotel/${hotel.id}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={hotel.image_url || "https://via.placeholder.com/80x80?text=Hotel"}
                              alt={hotel.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 group-hover:text-[#397FAF] transition line-clamp-2 text-sm">
                              {hotel.name}
                            </h4>
                            <div className="flex items-center text-xs text-gray-500 mt-1">
                              <i className="fas fa-map-marker-alt mr-1"></i>
                              <span>{hotel.location}</span>
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <i
                                    key={i}
                                    className={`fas fa-star text-xs ${
                                      i < (hotel.star_rating || 3) ? "text-yellow-400" : "text-gray-300"
                                    }`}
                                  ></i>
                                ))}
                              </div>
                              <div className="text-sm font-bold text-[#397FAF]">
                                ₹{hotel.price.toLocaleString()}
                                <span className="text-xs text-gray-500 font-normal">/night</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <Link
                      to="/hotels"
                      className="text-[#397FAF] text-sm font-semibold hover:text-[#569BB8] transition inline-flex items-center"
                    >
                      Explore All Hotels
                      <i className="fas fa-arrow-right ml-2"></i>
                    </Link>
                  </div>
                </div>
              )}

              {/* Popular Packages */}
              {sidebarLoading ? (
                <div className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : popularPackages.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i className="fas fa-suitcase text-[#397FAF] mr-2"></i>
                    Popular Packages
                  </h3>
                  <div className="space-y-4">
                    {popularPackages.map((pkg) => (
                      <Link
                        key={pkg.id}
                        to={`/packages/${pkg.id}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={pkg.image_url || "https://via.placeholder.com/80x80?text=Package"}
                              alt={pkg.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 group-hover:text-[#397FAF] transition line-clamp-2 text-sm">
                              {pkg.name}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                              {stripHtmlTags(pkg.description).substring(0, 60)}...
                            </p>
                            <div className="text-sm font-bold text-[#397FAF] mt-1">
                              ₹{pkg.price.toLocaleString()}
                              <span className="text-xs text-gray-500 font-normal">/person</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <Link
                      to="/packages"
                      className="text-[#397FAF] text-sm font-semibold hover:text-[#569BB8] transition inline-flex items-center"
                    >
                      View All Packages
                      <i className="fas fa-arrow-right ml-2"></i>
                    </Link>
                  </div>
                </div>
              )}

              {/* Newsletter Widget */}
              <div className="bg-gradient-to-br from-[#397FAF] to-[#569BB8] rounded-2xl shadow-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center">
                  <i className="fas fa-envelope mr-2"></i>
                  Newsletter
                </h3>
                <p className="text-sm text-white/90 mb-4">
                  Subscribe for exclusive offers and travel inspiration.
                </p>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full rounded-xl px-4 py-2 mb-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="w-full bg-white text-[#397FAF] py-2 rounded-xl font-semibold hover:bg-gray-100 transition">
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center text-gray-500 hover:text-[#397FAF] transition"
          >
            <i className="fas fa-arrow-up mr-2"></i>
            Back to Top
          </button>
        </div>
      </div>

      <style jsx>{`
        .sticky {
          position: sticky;
          top: 6rem;
        }
        .prose {
          color: #374151;
        }
        .prose p {
          margin-bottom: 1.25rem;
          line-height: 1.75;
        }
        .prose h1 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: #1f2937;
        }
        .prose h2 {
          font-size: 1.875rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: #1f2937;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 0.5rem;
        }
        .prose h3 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          color: #1f2937;
        }
        .prose ul, .prose ol {
          margin-left: 1.5rem;
          margin-bottom: 1.25rem;
        }
        .prose li {
          margin-bottom: 0.5rem;
        }
        .prose li::marker {
          color: #397FAF;
        }
        .prose img {
          border-radius: 0.75rem;
          margin: 1.5rem 0;
          max-width: 100%;
          height: auto;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .prose a {
          color: #397FAF;
          text-decoration: underline;
          transition: color 0.3s ease;
        }
        .prose a:hover {
          color: #569BB8;
        }
        .prose blockquote {
          border-left: 4px solid #397FAF;
          padding-left: 1rem;
          font-style: italic;
          margin: 1.5rem 0;
          color: #4b5563;
          background-color: #f9fafb;
          padding: 1rem;
          border-radius: 0.5rem;
        }
        .prose table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
        }
        .prose th, .prose td {
          border: 1px solid #e5e7eb;
          padding: 0.75rem;
          text-align: left;
        }
        .prose th {
          background-color: #f9fafb;
          font-weight: 600;
        }
        .prose code {
          background-color: #f3f4f6;
          padding: 0.2rem 0.4rem;
          border-radius: 0.375rem;
          font-size: 0.875rem;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default DynamicPage;