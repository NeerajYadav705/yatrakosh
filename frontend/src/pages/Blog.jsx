// src/pages/Blog.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { blogService } from "../services/api";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [featuredPost, setFeaturedPost] = useState(null);

  // Banner image URL
  const blogBanner = "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80";

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await blogService.getAllBlogs();
      
      if (response.data?.success) {
        const blogData = response.data.data.data || response.data.data || [];
        setBlogs(blogData);
        
        // Set the latest published post as featured
        if (blogData.length > 0) {
          setFeaturedPost(blogData[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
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
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getReadingTime = (content) => {
    if (!content) return "1 min read";
    const words = stripHtmlTags(content).split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stripHtmlTags(blog.content).toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#397FAF] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading articles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner Section */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={blogBanner}
            alt="Travel Stories Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center">
          <div className="container mx-auto px-4" data-aos="fade-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              Travel Stories & Insights
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Discover the beauty of Uttarakhand through our stories, tips, and travel guides
            </p>
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-2 text-gray-200">
                <i className="fas fa-newspaper"></i>
                <span>{blogs.length} Articles</span>
                <span className="mx-2">•</span>
                <i className="fas fa-users"></i>
                <span>Join Our Community</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="fas fa-chevron-down text-white text-2xl"></i>
        </div>
      </div>

      {/* Featured Post Section */}
      {featuredPost && (
        <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-10">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" data-aos="fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={featuredPost.featured_image || "https://via.placeholder.com/600x400?text=Featured"}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Featured Article
                  </span>
                </div>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <i className="fas fa-calendar-alt mr-2"></i>
                  <span>{formatDate(featuredPost.published_at)}</span>
                  <span className="mx-2">•</span>
                  <i className="fas fa-user mr-2"></i>
                  <span>{featuredPost.author}</span>
                  <span className="mx-2">•</span>
                  <i className="fas fa-clock mr-2"></i>
                  <span>{getReadingTime(featuredPost.content)}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {stripHtmlTags(featuredPost.excerpt || featuredPost.content)}
                </p>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center bg-[#397FAF] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#569BB8] transition transform hover:scale-105"
                >
                  Read Featured Story
                  <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Search Section */}
        <div className="max-w-md mx-auto mb-12" data-aos="fade-up">
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles by title or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 pl-12 focus:outline-none focus:border-[#397FAF] focus:ring-2 focus:ring-[#397FAF]/20 transition-all"
            />
            <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-newspaper text-5xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Articles Found</h3>
            <p className="text-gray-600">Try adjusting your search or check back later.</p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mt-4 text-[#397FAF] hover:text-[#569BB8] font-semibold"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog, index) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={blog.featured_image || "https://via.placeholder.com/400x300?text=No+Image"}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {getReadingTime(blog.content)}
                  </div>
                  {blog.status === 'draft' && (
                    <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Draft
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <i className="fas fa-calendar-alt mr-2"></i>
                    <span>{formatDate(blog.published_at)}</span>
                    <span className="mx-2">•</span>
                    <i className="fas fa-user mr-2"></i>
                    <span>{blog.author}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#397FAF] transition line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {stripHtmlTags(blog.excerpt || blog.content)}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="inline-flex items-center text-[#397FAF] font-semibold hover:text-[#569BB8] transition group"
                    >
                      Read More
                      <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                    </Link>
                    <div className="flex items-center text-sm text-gray-500">
                      <i className="fas fa-eye mr-1"></i>
                      <span>{blog.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {filteredBlogs.length >= 6 && (
          <div className="text-center mt-12" data-aos="fade-up">
            <button className="bg-white border-2 border-[#397FAF] text-[#397FAF] px-8 py-3 rounded-xl font-semibold hover:bg-[#397FAF] hover:text-white transition duration-300">
              Load More Articles
              <i className="fas fa-arrow-down ml-2"></i>
            </button>
          </div>
        )}
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-[#397FAF] to-[#569BB8] py-16 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Never Miss a Story
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest travel stories, tips, and exclusive offers straight to your inbox.
            </p>
            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-[#397FAF] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition transform hover:scale-105">
                Subscribe
              </button>
            </div>
            <p className="text-white/70 text-sm mt-4">
              No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;