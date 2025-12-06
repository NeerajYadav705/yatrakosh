// src/components/Layouts/Header.jsx
import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

// Import your logo image
import logo from '../../../public/images/Uttarakhand-logo.png'; // Adjust path based on your file structure

const Header = () => {
    const { customer, logout, loading } = useContext(AuthContext);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [headerStyle, setHeaderStyle] = useState({
        transform: 'translateY(0)',
        transition: 'transform 0.3s ease-in-out'
    });
    const navigate = useNavigate();
    const headerRef = useRef(null);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Show header when scrolling up or at the top
            if (currentScrollY < lastScrollY || currentScrollY < 50) {
                setIsVisible(true);
                setHeaderStyle({
                    transform: 'translateY(0)',
                    transition: 'transform 0.3s ease-in-out'
                });
            } 
            // Hide header when scrolling down
            else if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
                setHeaderStyle({
                    transform: 'translateY(-100%)',
                    transition: 'transform 0.3s ease-in-out'
                });
            }
            
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    // Show loading state
    if (loading) {
        return (
            <nav 
                className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-lg shadow-xl py-4 transition-all duration-300"
                style={{ transform: 'translateY(0)' }}
            >
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center">
                        <Link to="/" className="flex items-center space-x-3">
                            {/* Logo placeholder while loading */}
                            <div className="bg-yellow-500 p-2 rounded-xl">
                                <i className="fas fa-mountain text-white text-xl"></i>
                            </div>
                        </Link>
                        <div className="text-gray-500 text-sm">Loading...</div>
                    </div>
                </div>
            </nav>
        );
    }

    return (
        <>
            <nav 
                ref={headerRef}
                className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-lg shadow-xl py-4"
                style={headerStyle}
            >
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3">
                            {/* Logo Image */}
                            <div className="flex items-center space-x-3">
                                <img 
                                    src={logo} 
                                    alt="Uttarakhand Luxury Retreats Logo"
                                    className="h-24 w-auto" // Adjust height as needed
                                    onError={(e) => {
                                        // Fallback to icon if logo doesn't load
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = `
                                            <div class="bg-yellow-500 p-2 rounded-xl">
                                                <i class="fas fa-mountain text-white text-xl"></i>
                                            </div>
                                        `;
                                    }}
                                />
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-8">
                            <Link 
                                to="/" 
                                className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                            >
                                Home
                            </Link>
                            <Link 
                                to="/hotels" 
                                className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                            >
                                Hotels
                            </Link>
                            <Link 
                                to="/vehicles" 
                                className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                            >
                                Vehicles
                            </Link>
                            <Link 
                                to="/packages" 
                                className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                            >
                                Packages
                            </Link>
                            <Link 
                                to="/about" 
                                className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                            >
                                About
                            </Link>
                            <Link 
                                to="/contact" 
                                className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                            >
                                Contact
                            </Link>
                            
                            {customer ? (
                                <div className="flex items-center space-x-4">
                                    <Link 
                                        to="/dashboard" 
                                        className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                                    >
                                        Dashboard
                                    </Link>
                                    <div className="relative group">
                                        <button className="flex items-center space-x-2 text-gray-700 hover:text-yellow-600 font-semibold transition duration-200">
                                            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                                                <span className="text-white font-semibold">
                                                    {customer.name.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <span>Hi, {customer.name.split(' ')[0]}</span>
                                            <i className="fas fa-chevron-down text-xs"></i>
                                        </button>
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                                            <Link 
                                                to="/dashboard" 
                                                className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600"
                                            >
                                                <i className="fas fa-user mr-2"></i>
                                                My Dashboard
                                            </Link>
                                            <Link 
                                                to="/dashboard?tab=bookings" 
                                                className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600"
                                            >
                                                <i className="fas fa-calendar-alt mr-2"></i>
                                                My Bookings
                                            </Link>
                                            <button 
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                                            >
                                                <i className="fas fa-sign-out-alt mr-2"></i>
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link 
                                        to="/login" 
                                        className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200"
                                    >
                                        Login
                                    </Link>
                                    <Link 
                                        to="/signup" 
                                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold transition duration-200"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button 
                            className="lg:hidden text-gray-700"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <i className="fas fa-times text-2xl"></i>
                            ) : (
                                <i className="fas fa-bars text-2xl"></i>
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
                            <div className="flex flex-col space-y-4 mt-4">
                                <Link 
                                    to="/" 
                                    className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Home
                                </Link>
                                <Link 
                                    to="/hotels" 
                                    className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Hotels
                                </Link>
                                <Link 
                                    to="/vehicles" 
                                    className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Vehicles
                                </Link>
                                <Link 
                                    to="/packages" 
                                    className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Packages
                                </Link>
                                <Link 
                                    to="/about" 
                                    className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    About
                                </Link>
                                <Link 
                                    to="/contact" 
                                    className="text-gray-700 hover:text-yellow-600 font-semibold transition duration-200 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Contact
                                </Link>
                                
                                {customer ? (
                                    <>
                                        <div className="pt-2 border-t border-gray-200">
                                            <div className="flex items-center space-x-3 py-2">
                                                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                                                    <span className="text-white font-semibold text-lg">
                                                        {customer.name.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-800">{customer.name}</p>
                                                    <p className="text-sm text-gray-600">{customer.email}</p>
                                                </div>
                                            </div>
                                            <Link 
                                                to="/dashboard" 
                                                className="block py-2 text-gray-700 hover:text-yellow-600"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                <i className="fas fa-tachometer-alt mr-3"></i>
                                                Dashboard
                                            </Link>
                                            <button 
                                                onClick={() => {
                                                    handleLogout();
                                                    setMobileMenuOpen(false);
                                                }}
                                                className="w-full text-left py-2 text-red-600 hover:text-red-800"
                                            >
                                                <i className="fas fa-sign-out-alt mr-3"></i>
                                                Logout
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="pt-2 border-t border-gray-200 space-y-3">
                                        <Link 
                                            to="/login" 
                                            className="block py-2 text-gray-700 hover:text-yellow-600 font-semibold"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Login
                                        </Link>
                                        <Link 
                                            to="/signup" 
                                            className="block bg-yellow-500 hover:bg-yellow-600 text-white text-center py-3 rounded-lg font-semibold transition duration-200"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </nav>
            
            {/* Spacer for fixed header */}
            <div className="h-20"></div>
        </>
    );
};

export default Header;