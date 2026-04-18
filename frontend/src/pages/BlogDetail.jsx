// src/pages/BlogDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { blogService, hotelService } from "../services/api";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [relatedHotels, setRelatedHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(0);
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
    });
    fetchBlogDetail();
    window.scrollTo(0, 0);
  }, [slug]);

  const fetchBlogDetail = async () => {
    try {
      setLoading(true);
      const response = await blogService.getBlogBySlug(slug);
      
      if (response.data?.success) {
        const blogData = response.data.data;
        setBlog(blogData);
        
        // Fetch related blogs (excluding current)
        const allBlogs = await blogService.getAllBlogs();
        if (allBlogs.data?.success) {
          const blogsList = allBlogs.data.data.data || allBlogs.data.data || [];
          const filtered = blogsList
            .filter(b => b.id !== blogData.id)
            .slice(0, 3);
          setRelatedBlogs(filtered);
        }
        
        // Fetch related hotels (based on location or tags)
        const allHotels = await hotelService.getAllHotels();
        if (allHotels.data?.success) {
          // Get hotels that might be related to the blog content
          const hotelsList = allHotels.data.data || [];
          const randomHotels = hotelsList
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
          setRelatedHotels(randomHotels);
        }
      } else {
        setError("Blog post not found");
      }
    } catch (err) {
      console.error("Error fetching blog:", err);
      setError("Failed to load blog post");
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

  const shareOnSocial = (platform) => {
    const url = window.location.href;
    const title = blog?.title;
    
    let shareUrl = "";
    switch(platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(title + " - " + url)}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
        break;
      default:
        return;
    }
    window.open(shareUrl, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#397FAF] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Article Not Found</h2>
          <p className="text-gray-600 mb-6">{error || "The article you're looking for doesn't exist."}</p>
          <Link
            to="/blog"
            className="inline-flex items-center px-6 py-3 bg-[#397FAF] text-white rounded-xl hover:bg-[#569BB8] transition"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] bg-black">
        <img
          src={blog.featured_image || "https://via.placeholder.com/1200x600?text=Featured+Image"}
          alt={blog.title}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
          <div className="container mx-auto max-w-7xl">
            <Link to="/blog" className="inline-flex items-center text-white/80 hover:text-white mb-3 md:mb-4 transition text-sm md:text-base">
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Blog
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4">{blog.title}</h1>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm">
              <div className="flex items-center">
                <i className="fas fa-calendar-alt mr-2"></i>
                <span>{formatDate(blog.published_at)}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-user mr-2"></i>
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-clock mr-2"></i>
                <span>{getReadingTime(blog.content)}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-eye mr-2"></i>
                <span>{blog.views} views</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      {blog.gallery_images && blog.gallery_images.length > 0 && (
        <div className="container mx-auto px-4 -mt-12 md:-mt-16 relative z-10">
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
              {blog.gallery_images.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => {
                    setSelectedGalleryImage(index);
                    setShowGalleryModal(true);
                  }}
                >
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <i className="fas fa-search-plus text-white text-2xl"></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Gallery Modal */}
      {showGalleryModal && blog.gallery_images && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setShowGalleryModal(false)}>
          <div className="relative max-w-5xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={blog.gallery_images[selectedGalleryImage]}
              alt="Gallery"
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => setShowGalleryModal(false)}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
            {blog.gallery_images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedGalleryImage((prev) => (prev === 0 ? blog.gallery_images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition"
                >
                  <i className="fas fa-chevron-left text-xl"></i>
                </button>
                <button
                  onClick={() => setSelectedGalleryImage((prev) => (prev === blog.gallery_images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition"
                >
                  <i className="fas fa-chevron-right text-xl"></i>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 70% on desktop */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-2xl p-6 md:p-8 shadow-sm" data-aos="fade-up">
              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-p:text-gray-600 prose-a:text-[#397FAF] prose-img:rounded-xl prose-img:shadow-md"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </article>

            {/* Author Bio */}
            <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-sm" data-aos="fade-up">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#397FAF] to-[#569BB8] flex items-center justify-center text-white text-2xl font-bold">
                  {blog.author?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">About {blog.author}</h3>
                  <p className="text-gray-600 text-sm">
                    Travel enthusiast and storyteller passionate about exploring the hidden gems of Uttarakhand. 
                    Sharing authentic experiences, travel tips, and insights to help you discover the best of the Himalayas.
                  </p>
                </div>
              </div>
            </div>

            {/* Share Section */}
            <div className="mt-8 text-center" data-aos="fade-up">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Share this article</h3>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => shareOnSocial("facebook")}
                  className="w-10 h-10 rounded-full bg-[#1877f2] text-white hover:scale-110 transition-transform"
                >
                  <i className="fab fa-facebook-f"></i>
                </button>
                <button
                  onClick={() => shareOnSocial("twitter")}
                  className="w-10 h-10 rounded-full bg-[#1da1f2] text-white hover:scale-110 transition-transform"
                >
                  <i className="fab fa-twitter"></i>
                </button>
                <button
                  onClick={() => shareOnSocial("whatsapp")}
                  className="w-10 h-10 rounded-full bg-[#25d366] text-white hover:scale-110 transition-transform"
                >
                  <i className="fab fa-whatsapp"></i>
                </button>
                <button
                  onClick={() => shareOnSocial("linkedin")}
                  className="w-10 h-10 rounded-full bg-[#0a66c2] text-white hover:scale-110 transition-transform"
                >
                  <i className="fab fa-linkedin-in"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar - 30% on desktop */}
          <div className="space-y-6">
            {/* Search Widget */}
            <div className="bg-white rounded-2xl p-6 shadow-sm" data-aos="fade-left">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <i className="fas fa-search text-[#397FAF] mr-2"></i>
                Search
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full border rounded-xl px-4 py-3 pl-12 focus:outline-none focus:border-[#397FAF]"
                />
                <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
            </div>

            {/* Related Blogs */}
            {relatedBlogs.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm" data-aos="fade-left" data-aos-delay="100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-newspaper text-[#397FAF] mr-2"></i>
                  Related Articles
                </h3>
                <div className="space-y-4">
                  {relatedBlogs.map((relatedBlog) => (
                    <Link
                      key={relatedBlog.id}
                      to={`/blog/${relatedBlog.slug}`}
                      className="block group"
                    >
                      <div className="flex gap-3">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={relatedBlog.featured_image || "https://via.placeholder.com/80x80?text=Blog"}
                            alt={relatedBlog.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800 group-hover:text-[#397FAF] transition line-clamp-2">
                            {relatedBlog.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatDate(relatedBlog.published_at)}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Hotels */}
            {relatedHotels.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm" data-aos="fade-left" data-aos-delay="200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <i className="fas fa-hotel text-[#397FAF] mr-2"></i>
                  Recommended Hotels
                </h3>
                <div className="space-y-4">
                  {relatedHotels.map((hotel) => (
                    <Link
                      key={hotel.id}
                      to={`/hotel/${hotel.id}`}
                      className="block group"
                    >
                      <div className="flex gap-3">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={hotel.image_url || "https://via.placeholder.com/80x80?text=Hotel"}
                            alt={hotel.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800 group-hover:text-[#397FAF] transition">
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
              </div>
            )}

            {/* Newsletter Widget */}
            <div className="bg-gradient-to-br from-[#397FAF] to-[#569BB8] rounded-2xl p-6 shadow-sm text-white" data-aos="fade-left" data-aos-delay="300">
              <h3 className="text-lg font-bold mb-2 flex items-center">
                <i className="fas fa-envelope mr-2"></i>
                Subscribe
              </h3>
              <p className="text-sm text-white/90 mb-4">
                Get the latest travel stories and exclusive offers straight to your inbox.
              </p>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-xl px-4 py-2 mb-3 text-gray-800 focus:outline-none"
              />
              <button className="w-full bg-white text-[#397FAF] py-2 rounded-xl font-semibold hover:bg-gray-100 transition">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 bg-[#397FAF] text-white w-12 h-12 rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center z-40"
      >
        <i className="fas fa-arrow-up"></i>
      </button>

      <style jsx>{`
        .prose {
          color: #374151;
        }
        .prose p {
          margin-bottom: 1.25rem;
          line-height: 1.75;
        }
        .prose h1 {
          font-size: 2.25rem;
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
        .prose img {
          border-radius: 0.75rem;
          margin: 1.5rem 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .prose a {
          color: #397FAF;
          text-decoration: underline;
        }
        .prose blockquote {
          border-left: 4px solid #397FAF;
          padding-left: 1rem;
          font-style: italic;
          margin: 1.5rem 0;
          color: #4b5563;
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

export default BlogDetail;