// import React from 'react'
// import { Link, NavLink } from "react-router-dom"
// import registerimg from '../assets/registerimg.jpg'
// const Register = () => {
//   const registerpicture=registerimg
//   return (
//    <div className='lg:flex lg:flex-col-2 sm:flex-col-1 lg:justify-center lg:text-center lg:shadow-2xl lg:mb-20 lg:mt-10 lg:m-30'>
//       <div className='flex flex-col w-[50%]'>
//         <img src={registerpicture} alt="login" className='justify-center' />
//       </div>
//       <div className='bg-orange-400 flex p-[50px] w-[50%] flex-col'>
//         <h1 className='text-white text-[50px] font-bold font-inria italic mb-3'>Register</h1>
//         <input type="email" placeholder='Enter the Email' className='block mb-4 bg-white p-3 rounded' />
//         <input type="password" placeholder='Enter the Password' className='block mb-4 bg-white p-3 rounded'/>
//         <button className='block mb-4 bg-black p-3 text-white font-bold text-[20px] cursor-pointer rounded'>Create Account</button>
// <p className='text-white'> Already have on account?
//   <span className='text-black p-2'>
//         <NavLink to='/login'>Login</NavLink>
//         </span>
//         </p>
        
//       </div>
//     </div>

//   )
// }

// export default Register

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import registerimg from '../assets/registerimg.jpg'

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  //Generate unique ID
  const generateId=()=>{
    return Date.now().toString(36)+Math.random().toString(36).substr(2)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }
    
    //Check if email already exists
    const existingUsers=JSON.parse(localStorage.getItem('registeredUsers')||'[]');

    if(existingUsers.find(user=>user.email===formData.email)){
      newErrors.email='this email is already registered';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);

    try {
      console.log("starting registration process...")
      const existingUsers=JSON.parse(localStorage.getItem('registeredUsers')||'[]')
//Create new user
const newUser={
  id:generateId(),
  firstName:formData.firstName,
  lastName:formData.lastName,
  email:formData.email,
  password:formData.password,//In Real app, this should be hashed
  createdAt:new Date().toISOString()
}
//Save to LocalStorage
const updatedUsers=[...existingUsers,newUser];
localStorage.setItem('registeredUsers',JSON.stringify(updatedUsers));

      // Simulate API call - replace with your actual registration endpoint
        setTimeout(() => {
          navigate('/login',{
          state:{
            message:'Account created successfully! Please login with you credentials',
            registeredEmail:formData.email
          }
        });
        }, 1000);
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl font-bold text-orange-600">TravelExplorer</h1>
          </Link>
          <p className="text-gray-600 mt-2">Join thousands of travelers exploring the world</p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center">
          {/* Image Section */}
          <div className="lg:w-1/2 w-full max-w-lg">
            <div className="bg-white  overflow-hidden rounded-s-2xl">
              <img 
                src={registerimg} 
                alt="Travel Adventure" 
                className="w-full h-64 lg:h-96 object-cover"
              />
              <div className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <h3 className="text-2xl font-bold mb-3">Start Your Journey Today</h3>
                <p className="text-orange-100">
                  Join our community of passionate travelers. Discover hidden gems, create unforgettable memories, and explore the world like never before.
                </p>
                <div className="flex items-center mt-4 space-x-2 text-orange-200">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      <span>Personalized travel recommendations</span>
                    </div>
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      <span>Exclusive deals and offers</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      <span>24/7 customer support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:w-1/2 w-full max-w-md">
            <div className="bg-white p-6 sm:p-8 rounded-e-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                <p className="text-gray-600 mt-2">Join our travel community today</p>
              </div>

              {errors.submit && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
                  {errors.submit}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.firstName 
                          ? 'border-red-500 focus:ring-red-200' 
                          : 'border-gray-300 focus:border-orange-500 focus:ring-orange-200'
                      }`}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.lastName 
                          ? 'border-red-500 focus:ring-red-200' 
                          : 'border-gray-300 focus:border-orange-500 focus:ring-orange-200'
                      }`}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.email 
                        ? 'border-red-500 focus:ring-red-200' 
                        : 'border-gray-300 focus:border-orange-500 focus:ring-orange-200'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      Password *
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.password 
                          ? 'border-red-500 focus:ring-red-200' 
                          : 'border-gray-300 focus:border-orange-500 focus:ring-orange-200'
                      }`}
                      placeholder="Create password"
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password *
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.confirmPassword 
                          ? 'border-red-500 focus:ring-red-200' 
                          : 'border-gray-300 focus:border-orange-500 focus:ring-orange-200'
                      }`}
                      placeholder="Confirm your password"
                    />
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-3">
                  <input
                    id="agreeToTerms"
                    name="agreeToTerms"
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <label htmlFor="agreeToTerms" className="text-sm text-gray-600">
                    I agree to the{' '}
                    <Link to="/terms" className="text-orange-600 hover:text-orange-500 font-medium">
                      Terms and Conditions
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-orange-600 hover:text-orange-500 font-medium">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                {errors.agreeToTerms && (
                  <p className="text-red-500 text-sm -mt-3">{errors.agreeToTerms}</p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-200 transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                      Creating Account...
                    </div>
                  ) : (
                    'Create Account'
                  )}
                </button>

                {/* Login Link */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-gray-600">
                    Already have an account?{' '}
                    <Link 
                      to="/login" 
                      className="text-orange-600 hover:text-orange-500 font-bold transition-colors duration-200"
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;