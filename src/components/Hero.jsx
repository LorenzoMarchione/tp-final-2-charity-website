import React from 'react';
import arrow from '../assets/ondulating_arrow.svg';
import fatherSon from '../assets/images/father-son.jpg';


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
          <div className="flex justify-around py-12 pr-16 space-x-6">
            {/* Donate button */}
            <button className="bg-teal-800 text-white self-center px-8 py-4 font-semibold hover:bg-teal-700 transition-colors">
              Donate Now
            </button>
            
            {/* Arrow pointing to video button */}
            <div className="flex items-center pr-12">
              <img className="w-24 h-8" src={arrow} alt="arrow" />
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
        <div className="w-5/6 overflow-hidden">
            <img className="w-full h-full" src={fatherSon} alt="hero" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

