import React, { useState } from 'react';

const Contact = () => {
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
            details: 'Himalayan Retreat Lane, Rishikesh, Uttarakhand 249201',
            description: 'Our spiritual headquarters',
            color: themeColors.mountainBlue
        },
        {
            icon: 'fas fa-phone',
            title: 'Call Us',
            details: '+91 98765 43210',
            description: 'Mon to Sun 9am to 9pm',
            color: themeColors.ceruleanBlue
        },
        {
            icon: 'fas fa-envelope',
            title: 'Email Us',
            details: 'guidance@uttarakhandretreats.com',
            description: 'Send us your query anytime',
            color: themeColors.seafoamGreen
        },
        {
            icon: 'fab fa-whatsapp',
            title: 'WhatsApp',
            details: '+91 98765 43210',
            description: 'Instant booking & guidance',
            color: themeColors.seafoamGreen
        }
    ];

    const socialLinks = [
        { icon: 'fab fa-facebook-f', url: '#', color: themeColors.ceruleanBlue },
        { icon: 'fab fa-twitter', url: '#', color: themeColors.mountainBlue },
        { icon: 'fab fa-instagram', url: '#', color: themeColors.maroon },
        { icon: 'fab fa-linkedin-in', url: '#', color: themeColors.ceruleanBlue },
        { icon: 'fab fa-youtube', url: '#', color: themeColors.maroon }
    ];

    return (
        <div className="min-h-screen" style={{ backgroundColor: themeColors.snowWhite }}>
            {/* Hero Section */}
            <section 
                className="relative py-24 text-white overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: themeColors.pureBlack,
                }}
            >
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                            <span className="font-semibold tracking-widest" style={{ color: themeColors.snowWhite }}>GET IN TOUCH</span>
                            <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: themeColors.snowWhite }}>
                            Contact Our Guides
                        </h1>
                        
                        <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-3xl mx-auto" style={{ color: themeColors.seafoamGreen }}>
                            We're here to help you plan your perfect Himalayan journey. Reach out to us anytime - 
                            we'd love to guide you on your spiritual path.
                        </p>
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
                                className="rounded-3xl shadow-2xl p-8 text-center hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
                                style={{ 
                                    backgroundColor: themeColors.snowWhite,
                                    border: `1px solid ${themeColors.seafoamGreen}30`
                                }}
                            >
                                <div 
                                    className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300"
                                    style={{ backgroundColor: method.color }}
                                >
                                    <i className={`${method.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-3" style={{ color: themeColors.darkGray }}>{method.title}</h3>
                                <p className="text-lg font-semibold mb-2" style={{ color: themeColors.mountainBlue }}>{method.details}</p>
                                <p style={{ color: themeColors.darkGray }}>{method.description}</p>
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
                        <div 
                            className="rounded-3xl shadow-2xl p-8 lg:p-12"
                            style={{ 
                                backgroundColor: themeColors.snowWhite,
                                border: `1px solid ${themeColors.seafoamGreen}30`
                            }}
                        >
                            <div className="flex items-center mb-8">
                                <div className="w-12 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                                <span className="font-semibold tracking-widest" style={{ color: themeColors.ceruleanBlue }}>SEND MESSAGE</span>
                            </div>
                            <h2 className="text-4xl font-bold mb-8" style={{ color: themeColors.darkGray }}>Begin Your Journey</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block font-semibold mb-3" style={{ color: themeColors.darkGray }} htmlFor="name">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-colors"
                                            style={{ 
                                                borderColor: themeColors.seafoamGreen,
                                                color: themeColors.darkGray,
                                                ':focus': {
                                                    borderColor: themeColors.ceruleanBlue
                                                }
                                            }}
                                            placeholder="Your full name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-semibold mb-3" style={{ color: themeColors.darkGray }} htmlFor="email">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-colors"
                                            style={{ 
                                                borderColor: themeColors.seafoamGreen,
                                                color: themeColors.darkGray,
                                                ':focus': {
                                                    borderColor: themeColors.ceruleanBlue
                                                }
                                            }}
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block font-semibold mb-3" style={{ color: themeColors.darkGray }} htmlFor="phone">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-colors"
                                            style={{ 
                                                borderColor: themeColors.seafoamGreen,
                                                color: themeColors.darkGray,
                                                ':focus': {
                                                    borderColor: themeColors.ceruleanBlue
                                                }
                                            }}
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-semibold mb-3" style={{ color: themeColors.darkGray }} htmlFor="subject">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-colors"
                                            style={{ 
                                                borderColor: themeColors.seafoamGreen,
                                                color: themeColors.darkGray,
                                                ':focus': {
                                                    borderColor: themeColors.ceruleanBlue
                                                }
                                            }}
                                            placeholder="What is this regarding?"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block font-semibold mb-3" style={{ color: themeColors.darkGray }} htmlFor="message">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-colors resize-none"
                                        style={{ 
                                            borderColor: themeColors.seafoamGreen,
                                            color: themeColors.darkGray,
                                            ':focus': {
                                                borderColor: themeColors.ceruleanBlue
                                            }
                                        }}
                                        placeholder="Tell us about your spiritual journey and how we can guide you..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                                    style={{ 
                                        backgroundColor: themeColors.seafoamGreen,
                                        color: themeColors.pureBlack,
                                        backgroundImage: `linear-gradient(135deg, ${themeColors.seafoamGreen}, ${themeColors.mountainBlue})`
                                    }}
                                >
                                    <i className="fas fa-paper-plane mr-3"></i>
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Map & Additional Info */}
                        <div className="space-y-8">
                            {/* Map */}
                            <div 
                                className="rounded-3xl shadow-2xl overflow-hidden group hover:shadow-3xl transition duration-500"
                                style={{ 
                                    backgroundColor: themeColors.snowWhite,
                                    border: `1px solid ${themeColors.seafoamGreen}30`
                                }}
                            >
                                <div 
                                    className="h-80 flex items-center justify-center relative overflow-hidden"
                                    style={{ 
                                        backgroundImage: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`
                                    }}
                                >
                                    <div className="text-center text-white z-10">
                                        <i className="fas fa-map-marked-alt text-5xl mb-4"></i>
                                        <p className="text-xl font-semibold">Our Himalayan Location</p>
                                        <p className="mt-2" style={{ color: themeColors.seafoamGreen }}>Sacred Uttarakhand, India</p>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold mb-4" style={{ color: themeColors.darkGray }}>Our Sacred Location</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center" style={{ color: themeColors.darkGray }}>
                                            <i className="fas fa-map-marker-alt mr-3 w-6" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span>Himalayan Retreat Lane, Rishikesh</span>
                                        </div>
                                        <div className="flex items-center" style={{ color: themeColors.darkGray }}>
                                            <i className="fas fa-mountain mr-3 w-6" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span>Uttarakhand 249201</span>
                                        </div>
                                        <div className="flex items-center" style={{ color: themeColors.darkGray }}>
                                            <i className="fas fa-globe-asia mr-3 w-6" style={{ color: themeColors.ceruleanBlue }}></i>
                                            <span>Sacred Lands of India</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours & Social */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Business Hours */}
                                <div 
                                    className="rounded-3xl shadow-2xl p-8"
                                    style={{ 
                                        backgroundColor: themeColors.snowWhite,
                                        border: `1px solid ${themeColors.seafoamGreen}30`
                                    }}
                                >
                                    <h3 className="text-2xl font-bold mb-6" style={{ color: themeColors.darkGray }}>Guidance Hours</h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center pb-4" style={{ borderBottom: `1px solid ${themeColors.seafoamGreen}30` }}>
                                            <span style={{ color: themeColors.darkGray }}>Monday - Friday</span>
                                            <span className="font-semibold" style={{ color: themeColors.mountainBlue }}>9:00 AM - 9:00 PM</span>
                                        </div>
                                        <div className="flex justify-between items-center pb-4" style={{ borderBottom: `1px solid ${themeColors.seafoamGreen}30` }}>
                                            <span style={{ color: themeColors.darkGray }}>Saturday</span>
                                            <span className="font-semibold" style={{ color: themeColors.mountainBlue }}>10:00 AM - 8:00 PM</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span style={{ color: themeColors.darkGray }}>Sunday</span>
                                            <span className="font-semibold" style={{ color: themeColors.mountainBlue }}>For Spiritual Queries</span>
                                        </div>
                                    </div>
                                    <div className="mt-6 p-4 rounded-2xl" style={{ backgroundColor: `${themeColors.seafoamGreen}20` }}>
                                        <p className="text-sm text-center" style={{ color: themeColors.mountainBlue }}>
                                            <i className="fas fa-bolt mr-2"></i>
                                            Spiritual guidance available 24/7 via WhatsApp
                                        </p>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div 
                                    className="rounded-3xl shadow-2xl p-8 text-white"
                                    style={{ 
                                        backgroundImage: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`
                                    }}
                                >
                                    <h3 className="text-2xl font-bold mb-6">Follow Our Journey</h3>
                                    <p className="mb-6" style={{ color: themeColors.seafoamGreen }}>
                                        Stay connected for the latest Himalayan insights and spiritual updates
                                    </p>
                                    <div className="flex justify-center space-x-4">
                                        {socialLinks.map((social, index) => (
                                            <a
                                                key={index}
                                                href={social.url}
                                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                                                style={{ 
                                                    backgroundColor: `${themeColors.snowWhite}20`,
                                                    color: themeColors.snowWhite,
                                                    ':hover': {
                                                        backgroundColor: social.color
                                                    }
                                                }}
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
                    <div 
                        className="rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden"
                        style={{ 
                            backgroundImage: `linear-gradient(135deg, ${themeColors.seafoamGreen}, ${themeColors.mountainBlue})`
                        }}
                    >
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Spiritual Guidance?</h2>
                            <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: themeColors.snowWhite }}>
                                For urgent bookings, instant confirmations, or immediate spiritual guidance, 
                                contact us directly on WhatsApp. We're here to help you 24/7!
                            </p>
                            <button 
                                className="px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center mx-auto shadow-lg"
                                style={{ 
                                    backgroundColor: themeColors.snowWhite,
                                    color: themeColors.pureBlack
                                }}
                            >
                                <i className="fab fa-whatsapp mr-3 text-xl" style={{ color: themeColors.seafoamGreen }}></i>
                                Start WhatsApp Chat
                            </button>
                            <p className="mt-4" style={{ color: themeColors.snowWhite }}>
                                Average response time: <span className="font-semibold">under 2 minutes</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Quick Links */}
            <section className="py-16" style={{ backgroundColor: themeColors.snowWhite }}>
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4" style={{ color: themeColors.darkGray }}>Spiritual Guidance</h2>
                        <p className="text-xl max-w-2xl mx-auto" style={{ color: themeColors.mountainBlue }}>
                            Find answers to common spiritual queries
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: 'fas fa-question-circle', title: 'Booking Guidance', desc: 'How to book & spiritual planning' },
                            { icon: 'fas fa-shield-alt', title: 'Safety & Wellness', desc: 'Your spiritual safety matters' },
                            { icon: 'fas fa-om', title: 'Spiritual Practices', desc: 'Yoga, meditation & rituals' }
                        ].map((item, index) => (
                            <div key={index} className="text-center group cursor-pointer">
                                <div 
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition duration-300"
                                    style={{ 
                                        backgroundColor: `${themeColors.seafoamGreen}30`,
                                        ':hover': {
                                            backgroundColor: themeColors.seafoamGreen
                                        }
                                    }}
                                >
                                    <i 
                                        className={`${item.icon} text-2xl`}
                                        style={{ 
                                            color: themeColors.mountainBlue,
                                            ':hover': {
                                                color: themeColors.pureBlack
                                            }
                                        }}
                                    ></i>
                                </div>
                                <h3 className="text-xl font-semibold mb-2" style={{ color: themeColors.darkGray }}>{item.title}</h3>
                                <p style={{ color: themeColors.darkGray }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;