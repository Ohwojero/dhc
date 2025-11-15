
import React from 'react';
import { Link } from 'react-router-dom';

const SocialIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <a href="#" className="text-gray-400 hover:text-primary transition duration-300">
        {children}
    </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
                <span className="text-3xl font-extrabold text-primary tracking-wider">DHC</span>
            </Link>
            <p className="text-gray-400">Delivering Speed, Reliability & Trust Worldwide.</p>
            <div className="flex space-x-4 pt-2">
                <SocialIcon>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </SocialIcon>
                <SocialIcon>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </SocialIcon>
                <SocialIcon>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995.017-2.277-1.387-2.277-1.409 0-1.626 1.1-1.626 2.206v4.248H8.014V8.588h2.557v1.174h.037c.356-.675 1.225-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.48 2.013h2.969v8.237H3.525V8.588zM17.64 5H6.36C5.609 5 5 5.609 5 6.36v11.28c0 .75.609 1.36 1.36 1.36h11.28c.75 0 1.36-.609 1.36-1.36V6.36C19 5.609 18.39 5 17.64 5z" clipRule="evenodd" /></svg>
                </SocialIcon>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white">FAQs</a></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-white">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-white">Domestic Delivery</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">International Shipping</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Express Delivery</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Freight & Cargo</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-gray-400">
                <li className="flex items-start"><span className="mr-2 mt-1">&#128205;</span> 123 Global Way, Metropolis, 10101</li>
                <li className="flex items-start"><span className="mr-2 mt-1">&#9993;</span> support@dhc.com</li>
                <li className="flex items-start"><span className="mr-2 mt-1">&#9742;</span> +1 (800) 555-0199</li>
            </ul>
          </div>

        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} DHC. All Rights Reserved.</p>
           <p className="text-sm mt-2">
            <a href="#" className="hover:text-white">Privacy Policy</a> | <a href="#" className="hover:text-white">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;