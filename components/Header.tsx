
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const MenuIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const CloseIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', text: 'Home' },
    { to: '/track', text: 'Track' },
    { to: '/shipping', text: 'Shipping' },
    { to: '/services', text: 'Services' },
    { to: '/about', text: 'About Us' },
    { to: '/contact', text: 'Contact' },
  ];
  
  const linkClass = "py-2 px-3 text-gray-700 transition duration-300 ease-in-out hover:text-primary";
  const activeLinkClass = "text-primary font-semibold";

  return (
    <header className="bg-accent shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl font-extrabold text-primary tracking-wider">DHC</span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to}
                className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}
              >
                {link.text}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/login" className="text-gray-700 hover:text-primary transition duration-300">Login</Link>
            <Link to="/shipping" className="bg-primary text-white font-semibold py-2 px-5 rounded-full hover:bg-orange-700 transition duration-300 ease-in-out transform hover:scale-105">
              Get Quote
            </Link>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-secondary">
              {isMenuOpen ? <CloseIcon className="h-6 w-6"/> : <MenuIcon className="h-6 w-6"/>}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden bg-accent border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => `block w-full text-center ${linkClass} ${isActive ? activeLinkClass : ''}`}
              >
                {link.text}
              </NavLink>
            ))}
             <div className="border-t w-full my-2"></div>
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block w-full text-center py-2 px-4 text-gray-700 hover:text-primary transition duration-300">Login</Link>
            <Link to="/shipping" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-primary text-white font-semibold py-2 px-5 rounded-full hover:bg-orange-700 transition duration-300 ease-in-out transform hover:scale-105 mt-2 mb-2">
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;