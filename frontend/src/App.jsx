// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Hotels from './pages/Hotels';
import About from './pages/About';
import Contact from './pages/Contact';
import Header from './components/Layouts/Header';
import Footer from './components/Layouts/Footer';
import './index.css';
import Vehicles from './pages/Vehicles';
import Packages from './pages/Packages';
import { AuthProvider } from './context/AuthContext';
import CustomerLogin from './components/CustomerAuth/Login';
import CustomerSignup from './components/CustomerAuth/Signup';
import CustomerDashboard from './pages/CustomerDashboard'; // Add this import

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App flex flex-col min-h-screen">
                    <Header />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/hotels" element={<Hotels />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/vehicles" element={<Vehicles />} />
                            <Route path="/packages" element={<Packages />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/login" element={<CustomerLogin />} />
                            <Route path="/signup" element={<CustomerSignup />} />
                            <Route path="/dashboard" element={<CustomerDashboard />} /> {/* Add this route */}
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;