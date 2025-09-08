import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-amber-50 py-20">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Newsletter Column */}
          <div className="col-span-2">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Newsletter</h3>
            <p className="text-gray-600 mb-4">
              Subscribe to our newsletter to get more informations
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-3 border-0 bg-white focus:outline-none focus:ring-2 focus:ring-teal-800"
              />
              <button className="bg-teal-800 text-white px-6 py-3 hover:bg-teal-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
          
          {/* Navigation Column */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-600 hover:text-teal-800 transition-colors">Home</a></li>
              <li><a href="#campaign" className="text-gray-600 hover:text-teal-800 transition-colors">Campaign</a></li>
              <li><a href="#team" className="text-gray-600 hover:text-teal-800 transition-colors">Team</a></li>
            </ul>
          </div>
          
          {/* About Us Column */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">About Us</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-600 hover:text-teal-800 transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-teal-800 transition-colors">Contact</a></li>
              <li><a href="#address" className="text-gray-600 hover:text-teal-800 transition-colors">Address</a></li>
            </ul>
          </div>
          
          {/* Help Column */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Help</h3>
            <ul className="space-y-2">
              <li><a href="#donor-guide" className="text-gray-600 hover:text-teal-800 transition-colors">Donar Guide</a></li>
              <li><a href="#faq" className="text-gray-600 hover:text-teal-800 transition-colors">FAQ</a></li>
              <li><a href="#hiring" className="text-gray-600 hover:text-teal-800 transition-colors">We Are Hiring</a></li>
              <li><a href="#returns" className="text-gray-600 hover:text-teal-800 transition-colors">Returns</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 text-sm mb-4 md:mb-0">
            Designed By Tanım Khos
          </div>
          <div className="text-gray-600 text-sm">
            <a href="https://dribbble.com/Tanım_ui" className="hover:text-teal-800 transition-colors">
              WWW.Dribbble.Com/Tanım_ui
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

