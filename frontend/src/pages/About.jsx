import React from 'react';

const About = () => {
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

    const teamMembers = [
        {
            name: 'Amit Sharma',
            role: 'Founder & CEO',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            description: 'With over 10 years in the travel industry, Amit leads our vision to revolutionize Himalayan travel experiences.',
            social: {
                linkedin: '#',
                twitter: '#',
                instagram: '#'
            }
        },
        {
            name: 'Priya Singh',
            role: 'Head of Operations',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            description: 'Ensuring smooth operations and exceptional customer satisfaction across all our Himalayan retreats.',
            social: {
                linkedin: '#',
                twitter: '#',
                instagram: '#'
            }
        },
        {
            name: 'Rajesh Kumar',
            role: 'Experience Curator',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            description: 'Creating unique Himalayan experiences that blend luxury with authentic cultural immersion.',
            social: {
                linkedin: '#',
                twitter: '#',
                instagram: '#'
            }
        }
    ];

    const stats = [
        { number: '50,000+', label: 'Happy Travelers', icon: 'fas fa-users' },
        { number: '120+', label: 'Luxury Retreats', icon: 'fas fa-hotel' },
        { number: '15+', label: 'Himalayan Destinations', icon: 'fas fa-mountain' },
        { number: '24/7', label: 'Spiritual Guidance', icon: 'fas fa-om' }
    ];

    const values = [
        {
            icon: 'fas fa-mountain',
            title: 'Authentic Himalayan Experience',
            description: 'Curated experiences that connect you with the true essence of the Himalayas'
        },
        {
            icon: 'fas fa-shield-alt',
            title: 'Trust & Safety',
            description: 'Verified luxury retreats and secure transactions for worry-free travel'
        },
        {
            icon: 'fas fa-heart',
            title: 'Personalized Service',
            description: 'Tailored spiritual journeys with dedicated Himalayan guides'
        },
        {
            icon: 'fas fa-gem',
            title: 'Premium Quality',
            description: 'Handpicked luxury stays and exceptional wellness experiences'
        }
    ];

    return (
        <div className="min-h-screen" style={{ backgroundColor: themeColors.snowWhite }}>
            {/* Hero Section */}
            <section 
                className="relative py-24 text-white overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: themeColors.pureBlack,
                }}
            >
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-4 h-4 rounded-full animate-pulse" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                    <div className="absolute top-40 right-20 w-6 h-6 rounded-full animate-pulse animation-delay-1000" style={{ backgroundColor: `${themeColors.snowWhite}30` }}></div>
                    <div className="absolute bottom-32 left-1/4 w-3 h-3 rounded-full animate-pulse animation-delay-2000" style={{ backgroundColor: themeColors.lightOrange }}></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                            <span className="font-semibold tracking-widest" style={{ color: themeColors.snowWhite }}>OUR HIMALAYAN JOURNEY</span>
                            <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: themeColors.snowWhite }}>
                            About Yatrakosh
                        </h1>
                        
                        
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 -mt-20 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="rounded-3xl shadow-2xl p-8 transform -translate-y-10" style={{ 
                        backgroundColor: themeColors.snowWhite,
                        border: `1px solid ${themeColors.seafoamGreen}30`
                    }}>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center group hover:transform hover:scale-105 transition duration-300">
                                    <div 
                                        className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition duration-300"
                                        style={{ 
                                            backgroundImage: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`
                                        }}
                                    >
                                        <i className={`${stat.icon} text-white text-2xl`}></i>
                                    </div>
                                    <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: themeColors.darkGray }}>{stat.number}</div>
                                    <div className="font-medium" style={{ color: themeColors.mountainBlue }}>{stat.label}</div>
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
                                    alt="Our Himalayan Journey"
                                    className="w-full h-[500px] object-cover transform hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            </div>
                            {/* Floating Element */}
                            <div 
                                className="absolute -bottom-6 -right-6 p-6 rounded-2xl shadow-2xl"
                                style={{ 
                                    backgroundColor: themeColors.ceruleanBlue,
                                    color: themeColors.snowWhite
                                }}
                            >
                                <div className="text-2xl font-bold">5+ Years</div>
                                <div className="text-sm">of Excellence</div>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                                <span className="font-semibold tracking-widest" style={{ color: themeColors.ceruleanBlue }}>OUR SPIRITUAL JOURNEY</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight" style={{ color: themeColors.darkGray }}>
                                Crafting Divine Himalayan Experiences
                            </h2>
                            <div className="space-y-6">
                                <p className="text-lg leading-relaxed" style={{ color: themeColors.darkGray }}>
                                    Born in the sacred lands of Uttarakhand, we've pioneered the WhatsApp-based 
                                    instant confirmation system that connects spiritual seekers directly with 
                                    premium Himalayan retreats.
                                </p>
                                <p className="text-lg leading-relaxed" style={{ color: themeColors.darkGray }}>
                                    Our journey began with a vision to bridge ancient spiritual wisdom with modern 
                                    luxury. We observed that traditional travel platforms often lacked the soulful 
                                    connection that Himalayan journeys deserve.
                                </p>
                                <p className="text-lg leading-relaxed" style={{ color: themeColors.darkGray }}>
                                    Today, we're proud to be the trusted companion for discerning seekers 
                                    exploring the spiritual heart of the Himalayas.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-8">
                                <div className="rounded-2xl px-6 py-3" style={{ backgroundColor: `${themeColors.seafoamGreen}30` }}>
                                    <div className="font-bold" style={{ color: themeColors.darkGray }}>50K+</div>
                                    <div className="text-sm" style={{ color: themeColors.mountainBlue }}>Happy Travelers</div>
                                </div>
                                <div className="rounded-2xl px-6 py-3" style={{ backgroundColor: `${themeColors.seafoamGreen}30` }}>
                                    <div className="font-bold" style={{ color: themeColors.darkGray }}>15+</div>
                                    <div className="text-sm" style={{ color: themeColors.mountainBlue }}>Himalayan Destinations</div>
                                </div>
                                <div className="rounded-2xl px-6 py-3" style={{ backgroundColor: `${themeColors.seafoamGreen}30` }}>
                                    <div className="font-bold" style={{ color: themeColors.darkGray }}>98%</div>
                                    <div className="text-sm" style={{ color: themeColors.mountainBlue }}>Satisfaction Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section 
                className="py-20 text-white"
                style={{ 
                    backgroundImage: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`
                }}
            >
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.snowWhite }}></div>
                            <span className="font-semibold tracking-widest" style={{ color: themeColors.snowWhite }}>OUR DHARMA</span>
                            <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.snowWhite }}></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Our Path</h2>
                        <p className="text-xl max-w-2xl mx-auto" style={{ color: themeColors.seafoamGreen }}>
                            We're committed to delivering spiritual value through our core Himalayan principles
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div 
                                key={index} 
                                className="rounded-3xl p-8 text-center hover:bg-white/20 transition duration-300 group"
                                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}
                            >
                                <div 
                                    className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300"
                                    style={{ backgroundColor: themeColors.seafoamGreen }}
                                >
                                    <i className={`${value.icon} text-2xl`} style={{ color: themeColors.pureBlack }}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                                <p className="leading-relaxed" style={{ color: themeColors.snowWhite }}>{value.description}</p>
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
                            <div className="w-16 h-1 mr-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                            <span className="font-semibold tracking-widest" style={{ color: themeColors.ceruleanBlue }}>MEET OUR GUIDES</span>
                            <div className="w-16 h-1 ml-4" style={{ backgroundColor: themeColors.ceruleanBlue }}></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: themeColors.darkGray }}>Our Himalayan Leadership</h2>
                        <p className="text-xl max-w-2xl mx-auto" style={{ color: themeColors.mountainBlue }}>
                            The passionate innovators and spiritual guides driving our Himalayan journey forward
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <div 
                                key={index} 
                                className="rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 group"
                                style={{ 
                                    backgroundColor: themeColors.snowWhite,
                                    border: `1px solid ${themeColors.seafoamGreen}20`
                                }}
                            >
                                <div className="relative overflow-hidden">
                                    <img 
                                        src={member.image} 
                                        alt={member.name}
                                        className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-4 group-hover:translate-y-0">
                                        <div className="flex justify-center space-x-4">
                                            <a 
                                                href={member.social.linkedin} 
                                                className="w-10 h-10 rounded-full flex items-center justify-center transition duration-300"
                                                style={{ 
                                                    backgroundColor: themeColors.snowWhite,
                                                    color: themeColors.ceruleanBlue,
                                                    ':hover': {
                                                        backgroundColor: themeColors.ceruleanBlue,
                                                        color: themeColors.snowWhite
                                                    }
                                                }}
                                            >
                                                <i className="fab fa-linkedin-in"></i>
                                            </a>
                                            <a 
                                                href={member.social.twitter} 
                                                className="w-10 h-10 rounded-full flex items-center justify-center transition duration-300"
                                                style={{ 
                                                    backgroundColor: themeColors.snowWhite,
                                                    color: themeColors.mountainBlue,
                                                    ':hover': {
                                                        backgroundColor: themeColors.mountainBlue,
                                                        color: themeColors.snowWhite
                                                    }
                                                }}
                                            >
                                                <i className="fab fa-twitter"></i>
                                            </a>
                                            <a 
                                                href={member.social.instagram} 
                                                className="w-10 h-10 rounded-full flex items-center justify-center transition duration-300"
                                                style={{ 
                                                    backgroundColor: themeColors.snowWhite,
                                                    color: themeColors.maroon,
                                                    ':hover': {
                                                        backgroundColor: themeColors.maroon,
                                                        color: themeColors.snowWhite
                                                    }
                                                }}
                                            >
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 text-center">
                                    <h3 className="text-2xl font-bold mb-2" style={{ color: themeColors.darkGray }}>{member.name}</h3>
                                    <div className="font-semibold mb-4" style={{ color: themeColors.ceruleanBlue }}>{member.role}</div>
                                    <p className="leading-relaxed" style={{ color: themeColors.darkGray }}>{member.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section 
                className="py-20 text-white"
                style={{ 
                    backgroundColor: themeColors.darkGray
                }}
            >
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="text-center lg:text-left">
                            <div 
                                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6"
                                style={{ backgroundColor: themeColors.ceruleanBlue }}
                            >
                                <i className="fas fa-bullseye text-2xl" style={{ color: themeColors.snowWhite }}></i>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                            <p className="text-lg leading-relaxed mb-6" style={{ color: themeColors.seafoamGreen }}>
                                To revolutionize Himalayan travel by making it spiritually enriching, seamless, 
                                and personal through authentic experiences and exceptional service. We connect 
                                seekers with divine retreats while ensuring peace of mind with every booking.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <span 
                                    className="px-4 py-2 rounded-full text-sm"
                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                >
                                    Spiritual Innovation
                                </span>
                                <span 
                                    className="px-4 py-2 rounded-full text-sm"
                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                >
                                    Divine Reliability
                                </span>
                                <span 
                                    className="px-4 py-2 rounded-full text-sm"
                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                >
                                    Soulful Excellence
                                </span>
                            </div>
                        </div>
                        <div className="text-center lg:text-left">
                            <div 
                                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6"
                                style={{ backgroundColor: themeColors.ceruleanBlue }}
                            >
                                <i className="fas fa-eye text-2xl" style={{ color: themeColors.snowWhite }}></i>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                            <p className="text-lg leading-relaxed mb-6" style={{ color: themeColors.seafoamGreen }}>
                                To become the world's most trusted gateway to Himalayan spirituality, setting new 
                                standards in spiritual travel experiences. We envision a future where every journey 
                                to the Himalayas becomes a transformative pilgrimage.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <span 
                                    className="px-4 py-2 rounded-full text-sm"
                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                >
                                    Himalayan Leadership
                                </span>
                                <span 
                                    className="px-4 py-2 rounded-full text-sm"
                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                >
                                    Seeker First
                                </span>
                                <span 
                                    className="px-4 py-2 rounded-full text-sm"
                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                >
                                    Sustainable Spirituality
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div 
                        className="rounded-3xl p-12 text-center shadow-2xl"
                        style={{ 
                            backgroundImage: `linear-gradient(135deg, ${themeColors.ceruleanBlue}, ${themeColors.mountainBlue})`,
                            color: themeColors.snowWhite
                        }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for Your Spiritual Journey?</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: themeColors.seafoamGreen }}>
                            Join thousands of enlightened travelers who trust us for their Himalayan awakening
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button 
                                className="px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                                style={{ 
                                    backgroundColor: themeColors.seafoamGreen,
                                    color: themeColors.pureBlack,
                                    ':hover': {
                                        backgroundColor: themeColors.mountainBlue,
                                        color: themeColors.snowWhite
                                    }
                                }}
                            >
                                <i className="fab fa-whatsapp mr-3 text-lg"></i>
                                Book Now on WhatsApp
                            </button>
                            <button 
                                className="border-2 px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                                style={{ 
                                    borderColor: themeColors.snowWhite,
                                    color: themeColors.snowWhite,
                                    ':hover': {
                                        backgroundColor: themeColors.snowWhite,
                                        color: themeColors.ceruleanBlue
                                    }
                                }}
                            >
                                <i className="fas fa-phone mr-3"></i>
                                Contact Our Guides
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;