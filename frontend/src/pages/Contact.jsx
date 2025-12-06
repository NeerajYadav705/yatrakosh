import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        });
    };

    const contactMethods = [
        {
            icon: 'fas fa-map-marker-alt',
            title: 'Visit Us',
            details: '123 Travel Street, City, Country 12345',
            description: 'Our main office location',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: 'fas fa-phone',
            title: 'Call Us',
            details: '+1 234 567 8900',
            description: 'Mon to Fri 9am to 6pm',
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: 'fas fa-envelope',
            title: 'Email Us',
            details: 'info@travelbooking.com',
            description: 'Send us your query anytime',
            color: 'from-green-500 to-green-600'
        },
        {
            icon: 'fab fa-whatsapp',
            title: 'WhatsApp',
            details: '+1 234 567 8900',
            description: 'Instant booking & support',
            color: 'from-green-400 to-green-500'
        }
    ];

    const socialLinks = [
        { icon: 'fab fa-facebook-f', color: 'hover:bg-blue-600', url: '#' },
        { icon: 'fab fa-twitter', color: 'hover:bg-blue-400', url: '#' },
        { icon: 'fab fa-instagram', color: 'hover:bg-pink-600', url: '#' },
        { icon: 'fab fa-linkedin-in', color: 'hover:bg-blue-700', url: '#' },
        { icon: 'fab fa-youtube', color: 'hover:bg-red-600', url: '#' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Hero Section */}
            <section 
                className="relative py-24 text-white overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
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
                            <span className="text-yellow-400 font-semibold tracking-widest">GET IN TOUCH</span>
                            <div className="w-16 h-1 bg-yellow-400 ml-4"></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Contact Us
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
                            We're here to help you plan your perfect getaway. Reach out to us anytime - 
                            we'd love to hear from you and assist with your travel needs.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-2xl">
                                <i className="fab fa-whatsapp mr-3 text-lg"></i>
                                Instant WhatsApp Support
                            </button>
                            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                                <i className="fas fa-phone mr-3"></i>
                                Call Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="py-20 -mt-20 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {contactMethods.map((method, index) => (
                            <div 
                                key={index} 
                                className="bg-white rounded-3xl shadow-2xl p-8 text-center hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                            >
                                <div className={`w-20 h-20 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300`}>
                                    <i className={`${method.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">{method.title}</h3>
                                <p className="text-lg font-semibold text-gray-700 mb-2">{method.details}</p>
                                <p className="text-gray-600">{method.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
                            <div className="flex items-center mb-8">
                                <div className="w-12 h-1 bg-yellow-500 mr-4"></div>
                                <span className="text-yellow-600 font-semibold tracking-widest">SEND MESSAGE</span>
                            </div>
                            <h2 className="text-4xl font-bold text-gray-800 mb-8">Let's Start a Conversation</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3" htmlFor="name">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-yellow-500 transition-colors"
                                            placeholder="Your full name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3" htmlFor="email">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-yellow-500 transition-colors"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3" htmlFor="phone">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-yellow-500 transition-colors"
                                            placeholder="+1 234 567 8900"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3" htmlFor="subject">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-yellow-500 transition-colors"
                                            placeholder="What is this regarding?"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-3" htmlFor="message">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-yellow-500 transition-colors resize-none"
                                        placeholder="Tell us how we can help you create your perfect travel experience..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 py-4 px-6 rounded-2xl font-bold text-lg hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
                                >
                                    <i className="fas fa-paper-plane mr-3"></i>
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Map & Additional Info */}
                        <div className="space-y-8">
                            {/* Map */}
                            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden group hover:shadow-3xl transition duration-500">
                                <div className="h-80 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center relative overflow-hidden">
                                    <div className="text-center text-white z-10">
                                        <i className="fas fa-map-marked-alt text-5xl mb-4"></i>
                                        <p className="text-xl font-semibold">Interactive Map</p>
                                        <p className="text-blue-100 mt-2">(Map integration would go here)</p>
                                    </div>
                                    {/* Map Pattern Overlay */}
                                    <div className="absolute inset-0 opacity-10">
                                        <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-white rounded-full"></div>
                                        <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-white rounded-full"></div>
                                        <div className="absolute bottom-1/4 left-1/3 w-10 h-10 bg-white rounded-full"></div>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Location</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center text-gray-600">
                                            <i className="fas fa-map-marker-alt text-yellow-500 mr-3 w-6"></i>
                                            <span>123 Travel Street, Downtown</span>
                                        </div>
                                        <div className="flex items-center text-gray-600">
                                            <i className="fas fa-city text-yellow-500 mr-3 w-6"></i>
                                            <span>City, State 12345</span>
                                        </div>
                                        <div className="flex items-center text-gray-600">
                                            <i className="fas fa-flag-usa text-yellow-500 mr-3 w-6"></i>
                                            <span>United States</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours & Social */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Business Hours */}
                                <div className="bg-white rounded-3xl shadow-2xl p-8">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Business Hours</h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                                            <span className="text-gray-600">Monday - Friday</span>
                                            <span className="font-semibold text-gray-800">9:00 AM - 6:00 PM</span>
                                        </div>
                                        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                                            <span className="text-gray-600">Saturday</span>
                                            <span className="font-semibold text-gray-800">10:00 AM - 4:00 PM</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-600">Sunday</span>
                                            <span className="font-semibold text-gray-800">Closed</span>
                                        </div>
                                    </div>
                                    <div className="mt-6 p-4 bg-yellow-50 rounded-2xl">
                                        <p className="text-sm text-yellow-800 text-center">
                                            <i className="fas fa-bolt mr-2"></i>
                                            Emergency support available 24/7 via WhatsApp
                                        </p>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl p-8 text-white">
                                    <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
                                    <p className="text-gray-300 mb-6">
                                        Stay connected with us for the latest travel deals and updates
                                    </p>
                                    <div className="flex justify-center space-x-4">
                                        {socialLinks.map((social, index) => (
                                            <a
                                                key={index}
                                                href={social.url}
                                                className={`w-12 h-12 bg-gray-700 rounded-2xl flex items-center justify-center ${social.color} transition-all duration-300 transform hover:scale-110`}
                                            >
                                                <i className={social.icon}></i>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Action */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-10 right-10 w-20 h-20 bg-white rounded-full"></div>
                            <div className="absolute bottom-10 left-10 w-16 h-16 bg-white rounded-full"></div>
                            <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white rounded-full"></div>
                        </div>
                        
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Immediate Assistance?</h2>
                            <p className="text-xl mb-8 max-w-2xl mx-auto">
                                For urgent bookings, instant confirmations, or immediate support, 
                                contact us directly on WhatsApp. We're here to help 24/7!
                            </p>
                            <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center mx-auto shadow-lg">
                                <i className="fab fa-whatsapp mr-3 text-xl text-green-600"></i>
                                Start WhatsApp Chat
                            </button>
                            <p className="text-green-100 mt-4">
                                Average response time: <span className="font-semibold">under 2 minutes</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Quick Links */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Quick Help</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Find quick answers to common questions
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: 'fas fa-question-circle', title: 'Booking Help', desc: 'How to book & cancel' },
                            { icon: 'fas fa-shield-alt', title: 'Safety & Security', desc: 'Your privacy matters' },
                            { icon: 'fas fa-credit-card', title: 'Payment Options', desc: 'Multiple secure methods' }
                        ].map((item, index) => (
                            <div key={index} className="text-center group cursor-pointer">
                                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-500 group-hover:scale-110 transition duration-300">
                                    <i className={`${item.icon} text-yellow-600 text-2xl group-hover:text-white`}></i>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;