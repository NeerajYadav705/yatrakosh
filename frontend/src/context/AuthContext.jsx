// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { customerService } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [customer, setCustomer] = useState(() => {
        const storedCustomer = localStorage.getItem('customer');
        return storedCustomer ? JSON.parse(storedCustomer) : null;
    });
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Check if user is already logged in
        const token = localStorage.getItem('customer_token');
        const storedCustomer = localStorage.getItem('customer');
        
        if (token && storedCustomer) {
            // Verify token is still valid
            verifyToken(token);
        } else {
            setLoading(false);
        }
    }, []);

    const verifyToken = async (token) => {
        try {
            const response = await customerService.getProfile();
            if (response.data.success) {
                // Token is valid, update customer data
                setCustomer(response.data.data.customer);
            } else {
                // Token invalid, clear storage
                clearAuthData();
            }
        } catch (err) {
            console.error('Token verification failed:', err);
            clearAuthData();
        } finally {
            setLoading(false);
        }
    };

    const clearAuthData = () => {
        setCustomer(null);
        localStorage.removeItem('customer_token');
        localStorage.removeItem('customer');
    };

    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        
        try {
            // Call the API login endpoint
            const response = await customerService.login({ 
                email: email.trim(), 
                password 
            });
            
            console.log('Login API Response:', response.data); // Debug
            
            if (response.data.success) {
                const { customer, token } = response.data.data;
                
                // Set customer in state
                setCustomer(customer);
                
                // Store in localStorage
                localStorage.setItem('customer_token', token);
                localStorage.setItem('customer', JSON.stringify(customer));
                
                return { 
                    success: true,
                    message: 'Login successful!'
                };
            } else {
                setError(response.data.message || 'Login failed');
                return { 
                    success: false, 
                    error: response.data.message || 'Login failed' 
                };
            }
        } catch (err) {
            console.error('Login error details:', {
                response: err.response?.data,
                status: err.response?.status,
                message: err.message
            });
            
            let errorMessage = 'Login failed. Please try again.';
            
            if (err.response?.data?.errors?.email) {
                errorMessage = err.response.data.errors.email[0];
            } else if (err.response?.data?.message) {
                errorMessage = err.response.data.message;
            } else if (err.response?.status === 422) {
                errorMessage = 'Invalid email or password format.';
            }
            
            setError(errorMessage);
            return { 
                success: false, 
                error: errorMessage 
            };
        } finally {
            setLoading(false);
        }
    };

    const register = async (customerData) => {
        setLoading(true);
        setError(null);
        
        try {
            const response = await customerService.register(customerData);
            
            if (response.data.success) {
                const { customer, token } = response.data.data;
                setCustomer(customer);
                localStorage.setItem('customer_token', token);
                localStorage.setItem('customer', JSON.stringify(customer));
                return { 
                    success: true,
                    message: 'Registration successful!' 
                };
            } else {
                setError(response.data.message || 'Registration failed');
                return { 
                    success: false, 
                    error: response.data.message 
                };
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Registration failed. Please try again.';
            setError(errorMsg);
            return { 
                success: false, 
                error: errorMsg 
            };
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (profileData) => {
        setLoading(true);
        setError(null);
        
        try {
            const response = await customerService.updateProfile(profileData);
            
            if (response.data.success) {
                const updatedCustomer = response.data.data.customer;
                setCustomer(updatedCustomer);
                localStorage.setItem('customer', JSON.stringify(updatedCustomer));
                return { 
                    success: true,
                    message: 'Profile updated successfully!' 
                };
            } else {
                setError(response.data.message || 'Profile update failed');
                return { 
                    success: false, 
                    error: response.data.message 
                };
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Profile update failed. Please try again.';
            setError(errorMsg);
            return { 
                success: false, 
                error: errorMsg 
            };
        } finally {
            setLoading(false);
        }
    };

    const changePassword = async (passwordData) => {
        setLoading(true);
        setError(null);
        
        try {
            const response = await customerService.changePassword(passwordData);
            
            if (response.data.success) {
                return { 
                    success: true,
                    message: 'Password changed successfully!' 
                };
            } else {
                setError(response.data.message || 'Password change failed');
                return { 
                    success: false, 
                    error: response.data.message 
                };
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Password change failed. Please try again.';
            setError(errorMsg);
            return { 
                success: false, 
                error: errorMsg 
            };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        
        try {
            // Try to call logout API
            const token = localStorage.getItem('customer_token');
            if (token) {
                await fetch('http://localhost:8000/api/customer/logout', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                });
            }
        } catch (err) {
            console.error('Logout API error:', err);
        } finally {
            // Always clear local data
            clearAuthData();
            setLoading(false);
            
            // Redirect to home page
            window.location.href = '/';
        }
    };

    return (
        <AuthContext.Provider value={{
            customer,
            loading,
            error,
            login,
            register,
            logout,
            updateProfile,
            changePassword,
            isAuthenticated: !!customer
        }}>
            {children}
        </AuthContext.Provider>
    );
};