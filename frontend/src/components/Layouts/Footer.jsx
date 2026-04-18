import React from "react";
import { Link } from "react-router-dom";

// Import your logo image
import logo from "../../../public/images/Uttarakhand-logo.png"; // Adjust path based on your file structure

const Footer = () => {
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

  const footerSections = {
    company: {
      title: "Uttarakhand Luxury Retreats",
      description:
        "Experience divine luxury in the heart of Himalayas. Premium wellness retreats, yoga sanctuaries, and spiritual escapes curated for the discerning traveler.",
      links: [
        { label: "About Our Story", path: "/about" },
        { label: "Wellness Philosophy", path: "/philosophy" },
        { label: "Sustainability", path: "/sustainability" },
        { label: "Careers", path: "/careers" },
      ],
    },
    experiences: {
      title: "Experiences",
      links: [
        { label: "Yoga Retreats", path: "/yoga" },
        { label: "Ayurvedic Wellness", path: "/ayurveda" },
        { label: "Adventure Tours", path: "/adventure" },
        { label: "Spiritual Journeys", path: "/spiritual" },
        { label: "Luxury Stays", path: "/hotels" },
      ],
    },
    destinations: {
      title: "Destinations",
      links: [
        { label: "Rishikesh Retreats", path: "/rishikesh" },
        { label: "Haridwar Stays", path: "/haridwar" },
        { label: "Mussoorie Escapes", path: "/mussoorie" },
        { label: "Nainital Luxury", path: "/nainital" },
        { label: "Valley of Flowers", path: "/valley-flowers" },
      ],
    },
    support: {
      title: "Support",
      links: [
        { label: "Contact Us", path: "/contact-us" },
        { label: "Booking Guide", path: "/booking-guide" },
        { label: "FAQs", path: "/faqs" },
        { label: "Privacy Policy", path: "/privacy-policy" },
        { label: "Terms of Service", path: "/terms-of-service" },
      ],
    },
  };

  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      text: "Luxury Retreat Lane, Rishikesh, Uttarakhand 249201",
      link: "#",
    },
    {
      icon: "fas fa-phone",
      text: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: "fas fa-envelope",
      text: "experience@uttarakhandretreats.com",
      link: "mailto:experience@uttarakhandretreats.com",
    },
    {
      icon: "fab fa-whatsapp",
      text: "WhatsApp Booking",
      link: "https://wa.me/919876543210",
    },
  ];

  const socialLinks = [
    { icon: "fab fa-instagram", url: "#" },
    { icon: "fab fa-facebook", url: "#" },
    { icon: "fab fa-twitter", url: "#" },
    { icon: "fab fa-youtube", url: "#" },
    { icon: "fab fa-tripadvisor", url: "#" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern - Updated with logo colors */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-72 h-72 rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{ backgroundColor: themeColors.ceruleanBlue }}
        ></div>
        <div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full translate-x-1/2 translate-y-1/2"
          style={{ backgroundColor: themeColors.mountainBlue }}
        ></div>
      </div>

      <div className="relative container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-6 gap-8 mb-12">
          {/* Company Info */}
          <div className="xl:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              {/* Logo like in navbar */}
              <div className="flex items-center space-x-3">
                <img
                  src={logo}
                  alt="Uttarakhand Luxury Retreats Logo"
                  className="h-60 w-auto" // Slightly smaller for footer
                  onError={(e) => {
                    // Fallback to icon if logo doesn't load
                    e.target.style.display = "none";
                    e.target.parentElement.innerHTML = `
                                            <div class="p-3 rounded-2xl" style="background-color: ${themeColors.ceruleanBlue}">
                                                <i class="fas fa-mountain text-white text-2xl"></i>
                                            </div>
                                        `;
                  }}
                />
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
                  className="w-12 h-12 bg-gray-700 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{
                    color: themeColors.snowWhite,
                    backgroundColor: `${themeColors.ceruleanBlue}20`,
                    ":hover": {
                      backgroundColor: themeColors.ceruleanBlue,
                    },
                  }}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Experiences */}
          <div>
            <h4
              className="text-lg font-bold mb-6"
              style={{ color: themeColors.snowWhite }}
            >
              {footerSections.experiences.title}
            </h4>
            <ul className="space-y-3">
              {footerSections.experiences.links.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                    style={{
                      ":hover": {
                        color: themeColors.lightOrange,
                      },
                    }}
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
            <h4
              className="text-lg font-bold mb-6"
              style={{ color: themeColors.snowWhite }}
            >
              {footerSections.destinations.title}
            </h4>
            <ul className="space-y-3">
              {footerSections.destinations.links.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                    style={{
                      ":hover": {
                        color: themeColors.lightOrange,
                      },
                    }}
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
            <h4
              className="text-lg font-bold mb-6"
              style={{ color: themeColors.snowWhite }}
            >
              {footerSections.support.title}
            </h4>
            <ul className="space-y-3">
              {footerSections.support.links.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                    style={{
                      ":hover": {
                        color: themeColors.lightOrange,
                      },
                    }}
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
            <h4
              className="text-lg font-bold mb-6"
              style={{ color: themeColors.snowWhite }}
            >
              Get In Touch
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => (
                <li key={index}>
                  <a
                    href={contact.link}
                    className="flex items-center space-x-3 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group"
                    style={{
                      ":hover": {
                        color: themeColors.lightOrange,
                      },
                    }}
                  >
                    <div
                      className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                      style={{
                        backgroundColor: `${themeColors.ceruleanBlue}20`,
                        color: themeColors.ceruleanBlue,
                        ":hover": {
                          backgroundColor: themeColors.ceruleanBlue,
                          color: themeColors.snowWhite,
                        },
                      }}
                    >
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
        <div
          className="rounded-3xl p-8 mb-12 border"
          style={{
            background: `linear-gradient(135deg, ${themeColors.ceruleanBlue}10, ${themeColors.mountainBlue}10)`,
            borderColor: `${themeColors.ceruleanBlue}20`,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4
                className="text-2xl font-bold mb-2"
                style={{ color: themeColors.snowWhite }}
              >
                Stay Connected
              </h4>
              <p className="text-gray-300">
                Subscribe to receive exclusive offers and spiritual wellness
                insights
              </p>
            </div>
            <div className="flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-gray-800 border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                style={{
                  backgroundColor: themeColors.darkGray,
                  borderColor: themeColors.seafoamGreen,
                  ":focus": {
                    borderColor: themeColors.ceruleanBlue,
                  },
                }}
              />
              <button
                className="px-8 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-colors duration-300"
                style={{
                  backgroundColor: themeColors.ceruleanBlue,
                  color: themeColors.snowWhite,
                  ":hover": {
                    backgroundColor: themeColors.mountainBlue,
                  },
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-gray-400 text-center lg:text-left">
              <p>
                <i className="fas fa-copyright mr-2"></i>
                2024 Uttarakhand Luxury Retreats. All rights reserved. |
                <i
                  className="fas fa-heart mx-2"
                  style={{ color: themeColors.maroon }}
                ></i>
                Crafted in the Himalayas
              </p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Partnered with:</span>
              <div className="flex items-center space-x-4">
                <span
                  className="px-3 py-1 rounded-lg"
                  style={{
                    backgroundColor: `${themeColors.seafoamGreen}20`,
                    color: themeColors.seafoamGreen,
                  }}
                >
                  Yoga Alliance
                </span>
                <span
                  className="px-3 py-1 rounded-lg"
                  style={{
                    backgroundColor: `${themeColors.lightOrange}20`,
                    color: themeColors.lightOrange,
                  }}
                >
                  Ayurveda Certified
                </span>
                <span
                  className="px-3 py-1 rounded-lg"
                  style={{
                    backgroundColor: `${themeColors.mountainBlue}20`,
                    color: themeColors.mountainBlue,
                  }}
                >
                  Eco Tourism
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          className="text-white w-16 h-16 rounded-2xl shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
          style={{
            backgroundColor: themeColors.ceruleanBlue,
            ":hover": {
              backgroundColor: themeColors.mountainBlue,
            },
          }}
        >
          <i className="fab fa-whatsapp text-2xl"></i>
          <div
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs flex items-center justify-center animate-pulse"
            style={{ backgroundColor: themeColors.maroon }}
          >
            <i className="fas fa-bolt text-white"></i>
          </div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
