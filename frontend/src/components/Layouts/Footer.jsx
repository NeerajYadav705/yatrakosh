import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const footerSections = {
        company: {
            title: "Uttarakhand Luxury Retreats",
            description: "Experience divine luxury in the heart of Himalayas. Premium wellness retreats, yoga sanctuaries, and spiritual escapes curated for the discerning traveler.",
            links: [
                { label: "About Our Story", path: "/about" },
                { label: "Wellness Philosophy", path: "/philosophy" },
                { label: "Sustainability", path: "/sustainability" },
                { label: "Careers", path: "/careers" }
            ]
        },
        experiences: {
            title: "Experiences",
            links: [
                { label: "Yoga Retreats", path: "/yoga" },
                { label: "Ayurvedic Wellness", path: "/ayurveda" },
                { label: "Adventure Tours", path: "/adventure" },
                { label: "Spiritual Journeys", path: "/spiritual" },
                { label: "Luxury Stays", path: "/hotels" }
            ]
        },
        destinations: {
            title: "Destinations",
            links: [
                { label: "Rishikesh Retreats", path: "/rishikesh" },
                { label: "Haridwar Stays", path: "/haridwar" },
                { label: "Mussoorie Escapes", path: "/mussoorie" },
                { label: "Nainital Luxury", path: "/nainital" },
                { label: "Valley of Flowers", path: "/valley-flowers" }
            ]
        },
        support: {
            title: "Support",
            links: [
                { label: "Contact Us", path: "/contact" },
                { label: "Booking Guide", path: "/guide" },
                { label: "FAQs", path: "/faqs" },
                { label: "Privacy Policy", path: "/privacy" },
                { label: "Terms of Service", path: "/terms" }
            ]
        }
    };

    const contactInfo = [
        { icon: "fas fa-map-marker-alt", text: "Luxury Retreat Lane, Rishikesh, Uttarakhand 249201", link: "#" },
        { icon: "fas fa-phone", text: "+91 98765 43210", link: "tel:+919876543210" },
        { icon: "fas fa-envelope", text: "experience@uttarakhandretreats.com", link: "mailto:experience@uttarakhandretreats.com" },
        { icon: "fab fa-whatsapp", text: "WhatsApp Booking", link: "https://wa.me/919876543210" }
    ];

    const socialLinks = [
        { icon: "fab fa-instagram", url: "#", color: "hover:text-pink-500" },
        { icon: "fab fa-facebook", url: "#", color: "hover:text-blue-500" },
        { icon: "fab fa-twitter", url: "#", color: "hover:text-blue-400" },
        { icon: "fab fa-youtube", url: "#", color: "hover:text-red-500" },
        { icon: "fab fa-tripadvisor", url: "#", color: "hover:text-green-500" }
    ];

    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400 rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="relative container mx-auto px-4 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-6 gap-8 mb-12">
                    {/* Company Info */}
                    <div className="xl:col-span-2">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="bg-yellow-500 p-3 rounded-2xl">
                                <i className="fas fa-mountain text-2xl text-white"></i>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">Uttarakhand</h3>
                                <p className="text-yellow-400 font-semibold">Luxury Retreats</p>
                            </div>
                        </div>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            {footerSections.company.description}
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    className={`w-12 h-12 bg-gray-700 rounded-2xl flex items-center justify-center transition-all duration-300 hover:bg-yellow-500 hover:scale-110 ${social.color}`}
                                >
                                    <i className={social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Experiences */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-yellow-400">{footerSections.experiences.title}</h4>
                        <ul className="space-y-3">
                            {footerSections.experiences.links.map((link, index) => (
                                <li key={index}>
                                    <Link 
                                        to={link.path} 
                                        className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                                    >
                                        <i className="fas fa-chevron-right text-xs mr-2 group-hover:translate-x-1 transition-transform"></i>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Destinations */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-yellow-400">{footerSections.destinations.title}</h4>
                        <ul className="space-y-3">
                            {footerSections.destinations.links.map((link, index) => (
                                <li key={index}>
                                    <Link 
                                        to={link.path} 
                                        className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                                    >
                                        <i className="fas fa-chevron-right text-xs mr-2 group-hover:translate-x-1 transition-transform"></i>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-yellow-400">{footerSections.support.title}</h4>
                        <ul className="space-y-3">
                            {footerSections.support.links.map((link, index) => (
                                <li key={index}>
                                    <Link 
                                        to={link.path} 
                                        className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                                    >
                                        <i className="fas fa-chevron-right text-xs mr-2 group-hover:translate-x-1 transition-transform"></i>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-yellow-400">Get In Touch</h4>
                        <ul className="space-y-4">
                            {contactInfo.map((contact, index) => (
                                <li key={index}>
                                    <a 
                                        href={contact.link}
                                        className="flex items-center space-x-3 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group"
                                    >
                                        <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center group-hover:bg-yellow-500 group-hover:scale-110 transition-all duration-300">
                                            <i className={contact.icon}></i>
                                        </div>
                                        <span className="flex-1">{contact.text}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter Subscription */}
                <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-3xl p-8 mb-12 border border-yellow-500/20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div>
                            <h4 className="text-2xl font-bold mb-2">Stay Connected</h4>
                            <p className="text-gray-300">Subscribe to receive exclusive offers and spiritual wellness insights</p>
                        </div>
                        <div className="flex space-x-4">
                            <input 
                                type="email" 
                                placeholder="Enter your email"
                                className="flex-1 bg-gray-800 border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                            />
                            <button className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-colors duration-300">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
                        <div className="text-gray-400 text-center lg:text-left">
                            <p>&copy; 2024 Uttarakhand Luxury Retreats. All rights reserved. | Crafted with <i className="fas fa-heart text-red-500 mx-1"></i> in the Himalayas</p>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <span>Partnered with:</span>
                            <div className="flex items-center space-x-4">
                                <span className="bg-white/10 px-3 py-1 rounded-lg">Yoga Alliance</span>
                                <span className="bg-white/10 px-3 py-1 rounded-lg">Ayurveda Certified</span>
                                <span className="bg-white/10 px-3 py-1 rounded-lg">Eco Tourism</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating WhatsApp */}
            <div className="fixed bottom-6 right-6 z-50">
                <button className="bg-green-500 text-white w-16 h-16 rounded-2xl shadow-2xl hover:scale-110 hover:bg-green-600 transition-all duration-300 flex items-center justify-center group">
                    <i className="fab fa-whatsapp text-2xl"></i>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full text-xs flex items-center justify-center animate-pulse">
                        <i className="fas fa-bolt"></i>
                    </div>
                </button>
            </div>
        </footer>
    );
};

export default Footer;