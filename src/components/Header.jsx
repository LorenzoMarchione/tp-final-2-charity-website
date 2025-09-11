import React from 'react';

const Header = () => {
  return (
    <header className="flex min-h-[80px]">
      {/* Left side - Logo */}
      <div className="w-1/2 bg-crema flex items-center px-16">
        <div className="text-2xl font-bold text-azulgris">
          Ta.<span className="text-verde">´</span>
        </div>
      </div>
      
      {/* Right side - Navigation */}
      <div className="w-1/2 bg-amarillo flex items-center justify-around px-16">
        <nav className="flex items-center space-x-10">
          <a href="#about" className="text-azulgris hover:text-teal-800 transition-colors">
            About Us
          </a>
          <span className="text-azulgris">•</span>
          <a href="#campaign" className="text-azulgris hover:text-teal-800 transition-colors">
            Campaign
          </a>
          <span className="text-azulgris">•</span>
          <a href="#contact" className="text-azulgris hover:text-teal-800 transition-colors">
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

