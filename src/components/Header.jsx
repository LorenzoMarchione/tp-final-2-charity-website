import React from 'react';

const Header = () => {
  return (
    <header className="flex min-h-[80px]">
      {/* Left side - Logo */}
      <div className="w-1/2 bg-amber-50 flex items-center px-16">
        <div className="text-2xl font-bold text-teal-800">
          Ta!
        </div>
      </div>
      
      {/* Right side - Navigation */}
      <div className="w-1/2 bg-yellow-400 flex items-center justify-around px-16">
        <nav className="flex items-center space-x-10">
          <a href="#about" className="text-gray-700 hover:text-teal-800 transition-colors">
            About Us
          </a>
          <span className="text-gray-700">•</span>
          <a href="#campaign" className="text-gray-700 hover:text-teal-800 transition-colors">
            Campaign
          </a>
          <span className="text-gray-700">•</span>
          <a href="#contact" className="text-gray-700 hover:text-teal-800 transition-colors">
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

