import React from 'react';

const About = () => {
    const teamMembers = [
        {
            name: 'John Doe',
            role: 'Founder & CEO',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            description: 'With over 10 years in the travel industry, John leads our vision to revolutionize travel experiences.',
            social: {
                linkedin: '#',
                twitter: '#',
                instagram: '#'
            }
        },
        {
            name: 'Jane Smith',
            role: 'Head of Operations',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            description: 'Ensuring smooth operations and exceptional customer satisfaction across all our services.',
            social: {
                linkedin: '#',
                twitter: '#',
                instagram: '#'
            }
        },
        {
            name: 'Mike Johnson',
            role: 'Technology Lead',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            description: 'Building innovative solutions that make travel booking seamless and delightful.',
            social: {
                linkedin: '#',
                twitter: '#',
                instagram: '#'
            }
        }
    ];

    const stats = [
        { number: '10,000+', label: 'Happy Travelers', icon: 'fas fa-users' },
        { number: '500+', label: 'Partner Hotels', icon: 'fas fa-hotel' },
        { number: '50+', label: 'Destinations', icon: 'fas fa-map-marker-alt' },
        { number: '24/7', label: 'Customer Support', icon: 'fas fa-headset' }
    ];

    const values = [
        {
            icon: 'fas fa-bolt',
            title: 'Instant Booking',
            description: 'WhatsApp-based instant confirmations for immediate peace of mind'
        },
        {
            icon: 'fas fa-shield-alt',
            title: 'Trust & Safety',
            description: 'Verified partners and secure transactions for worry-free travel'
        },
        {
            icon: 'fas fa-heart',
            title: 'Personal Service',
            description: 'Personalized recommendations and dedicated support'
        },
        {
            icon: 'fas fa-gem',
            title: 'Premium Quality',
            description: 'Handpicked luxury stays and exceptional experiences'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Hero Section */}
            <section 
                className="relative py-24 text-white overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80')`,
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
                            <span className="text-yellow-400 font-semibold tracking-widest">OUR STORY</span>
                            <div className="w-16 h-1 bg-yellow-400 ml-4"></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            About TravelBooking
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
                            Revolutionizing travel experiences with instant WhatsApp confirmations, 
                            personalized service, and handpicked luxury accommodations.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-2xl">
                                <i className="fas fa-play mr-3"></i>
                                Watch Our Story
                            </button>
                            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                                <i className="fas fa-download mr-3"></i>
                                Company Profile
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white/80 backdrop-blur-lg -mt-20 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="bg-white rounded-3xl shadow-2xl p-8 transform -translate-y-10">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center group hover:transform hover:scale-105 transition duration-300">
                                    <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition duration-300">
                                        <i className={`${stat.icon} text-white text-2xl`}></i>
                                    </div>
                                    <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
                                    <div className="text-gray-600 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <img 
                                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="Our Team"
                                    className="w-full h-[500px] object-cover transform hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            </div>
                            {/* Floating Element */}
                            <div className="absolute -bottom-6 -right-6 bg-yellow-500 text-gray-900 p-6 rounded-2xl shadow-2xl">
                                <div className="text-2xl font-bold">5+ Years</div>
                                <div className="text-sm">of Excellence</div>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-1 bg-yellow-500 mr-4"></div>
                                <span className="text-yellow-600 font-semibold tracking-widest">OUR JOURNEY</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 leading-tight">
                                Crafting Unforgettable Travel Experiences
                            </h2>
                            <div className="space-y-6">
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Founded with a vision to transform travel booking, we've pioneered the 
                                    WhatsApp-based instant confirmation system that connects travelers directly 
                                    with premium accommodations.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Our journey began with a simple observation: traditional booking platforms 
                                    often created uncertainty and delays. We set out to change that by combining 
                                    cutting-edge technology with personalized human touch.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Today, we're proud to be the preferred choice for discerning travelers 
                                    seeking luxury, reliability, and instant peace of mind.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-8">
                                <div className="bg-gray-100 rounded-2xl px-6 py-3">
                                    <div className="font-bold text-gray-800">10K+</div>
                                    <div className="text-sm text-gray-600">Happy Customers</div>
                                </div>
                                <div className="bg-gray-100 rounded-2xl px-6 py-3">
                                    <div className="font-bold text-gray-800">50+</div>
                                    <div className="text-sm text-gray-600">Destinations</div>
                                </div>
                                <div className="bg-gray-100 rounded-2xl px-6 py-3">
                                    <div className="font-bold text-gray-800">98%</div>
                                    <div className="text-sm text-gray-600">Satisfaction Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 bg-yellow-400 mr-4"></div>
                            <span className="text-yellow-400 font-semibold tracking-widest">OUR VALUES</span>
                            <div className="w-16 h-1 bg-yellow-400 ml-4"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Us</h2>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            We're committed to delivering exceptional value through our core principles
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center hover:bg-white/20 transition duration-300 group">
                                <div className="w-20 h-20 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300">
                                    <i className={`${value.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                                <p className="text-blue-100 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 bg-yellow-500 mr-4"></div>
                            <span className="text-yellow-600 font-semibold tracking-widest">MEET THE TEAM</span>
                            <div className="w-16 h-1 bg-yellow-500 ml-4"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Leadership</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            The passionate innovators and visionaries driving our success story forward
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 group">
                                <div className="relative overflow-hidden">
                                    <img 
                                        src={member.image} 
                                        alt={member.name}
                                        className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-4 group-hover:translate-y-0">
                                        <div className="flex justify-center space-x-4">
                                            <a href={member.social.linkedin} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition duration-300">
                                                <i className="fab fa-linkedin-in"></i>
                                            </a>
                                            <a href={member.social.twitter} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition duration-300">
                                                <i className="fab fa-twitter"></i>
                                            </a>
                                            <a href={member.social.instagram} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-pink-600 hover:text-white transition duration-300">
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 text-center">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{member.name}</h3>
                                    <div className="text-yellow-600 font-semibold mb-4">{member.role}</div>
                                    <p className="text-gray-600 leading-relaxed">{member.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="text-center lg:text-left">
                            <div className="w-20 h-20 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                                <i className="fas fa-bullseye text-2xl text-white"></i>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                To revolutionize travel booking by making it seamless, instant, and personal through 
                                innovative technology and exceptional customer service. We connect travelers with 
                                their perfect stay while ensuring peace of mind with every booking.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Innovation</span>
                                <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Reliability</span>
                                <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Excellence</span>
                            </div>
                        </div>
                        <div className="text-center lg:text-left">
                            <div className="w-20 h-20 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                                <i className="fas fa-eye text-2xl text-white"></i>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                To become the world's most trusted and innovative travel platform, setting new 
                                standards in customer experience. We envision a future where travel planning is 
                                effortless, accommodations are exceptional, and every journey is memorable.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Global Leadership</span>
                                <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Customer First</span>
                                <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Sustainable Growth</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-3xl p-12 text-center text-gray-900 shadow-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Experience Luxury Travel?</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto">
                            Join thousands of satisfied travelers who trust us for their perfect getaway
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                                <i className="fab fa-whatsapp mr-3 text-lg"></i>
                                Book Now on WhatsApp
                            </button>
                            <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                                <i className="fas fa-phone mr-3"></i>
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;