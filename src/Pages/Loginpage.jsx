// import React from 'react'
// import loginimg from '../assets/loginimg.svg'
// import { Link, NavLink } from "react-router-dom"
// import Register from './Registerpage'
// const Login = () => {
//   const loginpicture=loginimg
//   const emailuser =document.getElementById('usermail')
//   const userpassword=document.getElementById('userpassward')

//   const loginclick=(e)=>{
//     if(emailuser===''||userpassword===""){
//       e.prevent.default()
//     alert('Required All the fields')
// emailuser.value=''
// userpassword.value=''
//     }
//   }
//   return (
//     <div className='grid grid-cols-2 justify-center text-center shadow-2xl mb-20 mt-10 m-30'>
//       <div className='flex flex-col'>
//         <img src={loginpicture} alt="login" className='justify-center h-[400px]'/>
//       </div>
//       <div className='bg-orange-400 flex p-[50px] flex-col  justify-center text-center'>
//         <h1 className='text-white text-[50px] font-bold font-inria italic mb-3'>Login</h1>
//         <input type="email" placeholder='Enter the Email' id='useremail' className='block mb-4 bg-white p-3 rounded' />
//         <input type="password" placeholder='Enter the Password' id='userpassword' className='block mb-4 bg-white p-3 rounded'/>
//         <button className='block mb-4 bg-black p-3 text-white font-bold text-[20px] cursor-pointer rounded' onClick={loginclick}>Login</button>
// <p className='text-white'> Don't have an account? 
//   <span className='text-black p-2'>
//         <NavLink to='/register'>Register</NavLink>
//         </span>
//         </p>
        
//       </div>
//     </div>

//   )
// }

// export default Login

// pages/Login.jsx
import React, { useState,useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from 'react-router-dom';
const Login = () => {
  const location=useLocation()
  //Pre fill email if coming from registration
   useEffect(() => {
    if (location.state?.registeredEmail) {
      setFormData(prev => ({
        ...prev,
        email: location.state.registeredEmail
      }));
    }
  }, [location.state]);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCreateAccountMessage, setShowCreateAccountMessage] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Check if user exists in localStorage (simulating database check)
  const checkUserExists = (email) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return users.find(user => user.email === email);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear messages when user starts typing
    setError('');
    setShowCreateAccountMessage(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setShowCreateAccountMessage(false);

    try {
      // Check if user is registered first
      const userExists = checkUserExists(formData.email);

      if (!userExists) {
        setShowCreateAccountMessage(true);
        setLoading(false);
        return;
      }

      // If user exists, verify credentials
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = registeredUsers.find(
        user => user.email === formData.email && user.password === formData.password
      );

      if (user) {
        // Successful login
        const userData = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email
        };
        
        login(userData, 'auth-token');
        navigate('/', { replace: true });
      } else {
        setError('Invalid email or password');
      }

    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Welcome Back
            </h2>
            <p className="mt-2 text-gray-600">Sign in to your account</p>
          </div>
          
          {/* Create Account Message */}
          {showCreateAccountMessage && (
            <div className="mt-4 bg-orange-50 border border-orange-200 text-orange-700 px-4 py-3 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Account not found</span>
              </div>
              <p className="mt-1 text-sm">You need to create an account first.</p>
              <Link 
                to="/register" 
                className="mt-2 inline-block bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors duration-200"
              >
                Create Account Now
              </Link>
            </div>
          )}

          {/* Error Message */}
          {error && !showCreateAccountMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}
          
          <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="mt-1 appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-full text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-all duration-200 transform hover:scale-105"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  'Sign In'
                )}
              </button>
            </div>

            <div className="text-center">
              <span className="text-gray-600">Don't have an account? </span>
              <Link 
                to="/register" 
                className="font-medium text-orange-600 hover:text-orange-500 transition-colors duration-200"
              >
                Create one now
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;