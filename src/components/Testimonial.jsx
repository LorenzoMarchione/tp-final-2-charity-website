import React from 'react';

const Testimonial = () => {
  return (
    <section className="bg-amber-50 py-20">
      <div className="container mx-auto px-4 pt-8 border-t-1 border-gray-800">
        <div className="max-w-4xl mx-auto">

          <div className="p-8 flex flex-col lg:flex-row justify-between">
            <div className="absolute bg-white w-3/4 h-3/4 z-0"></div>
            {/* Left side - Image and Rating */}
            <div className="lg:w-1/3 text-center">
              <div className="relative mb-6">
                {/* Image with semicircular top */}
                <div className="w-96 h-96 bg-gray-300 overflow-hidden mx-auto relative" style={{borderRadius: '0 0 50% 50%'}}>
                  <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl">👨‍💼</div>
                    </div>
                  </div>
                  
                  {/* Rating Badge - positioned on top-left corner of image */}
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-yellow-400 px-3 py-1 rounded-lg flex items-center space-x-1">
                      <span className="text-green-600 text-sm">⭐</span>
                      <span className="text-white text-sm font-semibold">5.0</span>
                    </div>
                  </div>
                </div>
                
                {/* Yellow background rectangle */}
                <div className="absolute inset-0 bg-yellow-400 -z-10 transform scale-110" style={{borderRadius: '0 0 24px 24px'}}></div>
              </div>
            </div>
            
            {/* Right side - Quote and Navigation */}
              <div className="lg:w-1/2 h-3/4 justify-self-stretch z-10">
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                "We're very happy that the challenge went well, and we're grateful that we have a partner in Charity Challenge whom we could trust to take the best possible care of our supporters."
              </blockquote>
              
              <div className="mb-6">
                <cite className="not-italic">
                  <div className="font-bold text-gray-700 text-lg">Mustafa Kamal</div>
                  <div className="text-gray-600">Ceo, Taogle</div>
                </cite>
              </div>
              
              {/* Navigation Arrows */}
              <div className="flex space-x-4">
                <button className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
                  <div className="w-0 h-0 border-r-[8px] border-r-gray-600 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"></div>
                </button>
                <button className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                  <div className="w-0 h-0 border-l-[8px] border-l-gray-600 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

