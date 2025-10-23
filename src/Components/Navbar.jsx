import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from "react-router-dom";
import { navbar } from '../Utils/constant';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const headerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  
  // ✅ useAuth must be called at the top level - before any conditional returns
  const { user, logout, isAuthenticated } = useAuth();

  // Sticky header function
  const stickyHeader = () => {
    if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
      headerRef.current?.classList.add('sticky-header');
    } else {
      headerRef.current?.classList.remove('sticky-header');
    }
  };

  // Event listener setup and cleanup
  useEffect(() => {
    const handleScroll = () => stickyHeader();
    
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Toggle the mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Close mobile menu when clicking on a link
  const closeMobileMenu = () => setIsOpen(false);

  // ✅ Corrected: logout handle function - fixed Navigate to navigate
  const handleLogout = () => {
    logout();
    navigate('/login'); // ✅ Fixed: lowercase 'navigate'
    closeMobileMenu();
  };

  // Common classes for consistent styling
  const navLinkClasses = ({ isActive }) => 
    `hover:text-blue-600 cursor-pointer italic text-lg xl:text-xl transition-colors duration-200 ${
      isActive ? 'text-orange-400' : 'text-gray-700'
    }`;

  const mobileNavLinkClasses = ({ isActive }) => 
    `block hover:text-blue-600 cursor-pointer italic p-4 font-bold text-lg sm:text-xl py-3 transition-colors duration-200 ${
      isActive ? 'text-blue-600' : 'text-gray-700'
    }`;

  // ✅ Make sure your navbar constant has 'logout' property
  // If not, add this:
  const navbarWithLogout = {
    ...navbar,
    logout: "Logout" // Add this if missing
  };

  return (
    <nav className="bg-white h-[100px] transition-all duration-300" ref={headerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center pt-5 justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to="/" onClick={closeMobileMenu}>
              <img 
                src={navbar.img1} 
                alt="Logo" 
                className="w-[100px] h-[80px] mt-[10px]" 
              />
            </NavLink>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            <ul className='flex space-x-8'>
              <li>
                <NavLink 
                  to="/" 
                  className={navLinkClasses}
                  end
                >
                  {navbar.home}
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/about" 
                  className={navLinkClasses}
                >
                  {navbar.about}  
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/tour" 
                  className={navLinkClasses}
                >
                  {navbar.tour}
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/contact" 
                  className={navLinkClasses}
                >
                  {navbar.contact}
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Desktop User Info & Logout */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            <span className="text-gray-700 italic font-bold text-lg">
              Welcome, {user?.firstName || 'Traveler'}!
            </span>
            <button
              onClick={handleLogout}
              className="cursor-pointer text-white bg-orange-400 hover:bg-orange-500 px-6 py-2 rounded-full italic font-bold text-lg transition-all duration-200 transform hover:scale-105"
            >
              {/* ✅ Use the corrected navbar object */}
              {navbarWithLogout.logout}
            </button>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={toggleMenu} 
              className="focus:outline-none cursor-pointer p-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white text-center top-25 justify-center shadow-lg absolute w-full">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <NavLink 
              to='/' 
              onClick={closeMobileMenu}
              className={mobileNavLinkClasses}
              end
            >
              {navbar.home}
            </NavLink>
            
            <NavLink 
              to='/about' 
              onClick={closeMobileMenu}
              className={mobileNavLinkClasses}
            >
              {navbar.about}
            </NavLink>
            
            <NavLink 
              to='/tour' 
              onClick={closeMobileMenu}
              className={mobileNavLinkClasses}
            >
              {navbar.tour}
            </NavLink>
            
            <NavLink 
              to='/contact' 
              onClick={closeMobileMenu}
              className={mobileNavLinkClasses}
            >
              {navbar.contact}
            </NavLink>
            
            <div className="pt-4 space-y-4 border-t border-gray-200">
              <div className="text-gray-700 font-bold py-3">
                Welcome, {user?.firstName || 'Traveler'}!
              </div>
              
              <button 
                onClick={handleLogout}
                className="w-full cursor-pointer text-white bg-orange-400 hover:bg-orange-500 py-3 px-6 rounded-full italic font-bold text-lg transition-all duration-200 transform hover:scale-105"
              >
                {navbarWithLogout.logout}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;