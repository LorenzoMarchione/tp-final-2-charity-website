import React from 'react';

const Hero = () => {
  return (
    <section className="flex min-h-screen">
      {/* Left side - Content section with text and buttons */}
      <div className="w-1/2 bg-amber-50 flex flex-col justify-center">
        <div className="max-w-full px-16">
          {/* Main heading */}
          <h1 className="text-5xl font-bold text-teal-800 mb-6 leading-tight">
            Charity Is An Act Of A Soft Heart.
          </h1>
          
          {/* Description paragraph */}
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            We've spent the last 5 years helping over 25,00000 teams just like yourself create and sustain successful online support.
          </p>
          
          {/* Action buttons and video player section */}
          <div className="flex justify-between items-center py-12 pr-16 space-x-6">
            {/* Donate button */}
            <button className="bg-teal-800 text-white px-8 py-4 font-semibold hover:bg-teal-700 transition-colors">
              Donate Now
            </button>
            
            {/* Arrow pointing to video button */}
            <div className="flex items-center">
              <svg className="w-16 h-8" viewBox="0 0 64 32" fill="none">
                <path 
                  d="M 8,16 Q 16,8 24,16 Q 32,24 40,16 Q 48,8 56,16" 
                  stroke="#6B7280" 
                  strokeWidth="2" 
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="56" cy="16" r="2" fill="#374151"/>
              </svg>
            </div>
            
            {/* Video player with circular text */}
            <div className="relative">
              {/* Play button circle */}
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-l-[12px] border-l-teal-800 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
              </div>
              {/* Circular text around the play button */}
              <div className="absolute -top-11.5 -right-12 w-40 h-40">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path id="circle" d="M 50,50 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"/>
                  </defs>
                  <text className="text-xs fill-gray-600" style={{ letterSpacing: '0.15em' }}>
                    <textPath href="#circle" startOffset="0%">
                      Learn about us through this video
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
          
          {/* Social media links */}
          <div className="flex justify-around py-12 items-center space-x-4 text-gray-600">
            <span>Youtube</span>
            <span>•</span>
            <span>Facebook</span>
            <span>•</span>
            <span>Instagram</span>
          </div>
        </div>
      </div>
      
      {/* Right side - Image section */}
      <div className="w-1/2 bg-yellow-400 flex items-stretch">
        {/* Main image container */}
        <div className="w-5/6 bg-gray-300 overflow-hidden">
          {/* Placeholder for the actual image */}
          <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl mb-4">👨‍👦</div>
              <p className="text-lg">Man and boy with soccer ball</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

