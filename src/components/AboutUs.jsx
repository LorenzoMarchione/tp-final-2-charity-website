import React from 'react';

const AboutUs = () => {
  return (
    <section className="bg-amber-50 py-20 relative">
     
      <div className="container mx-auto px-4 pt-8 border-t-1 border-gray-800">
        <div className="flex flex-col lg:flex-row items-end gap-0">
          {/* Left side - Image */}
          <div className="z-10">
            <div className="static">
              <div className="w-96 h-96 bg-gray-300 overflow-hidden" style={{borderRadius: '100% 100% 0 0'}}>
                {/* Placeholder for the actual image */}
                <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">👨‍👩‍💼</div>
                    <p className="text-lg">Man and woman with volunteer lanyards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right side - Content */}
          <div className="lg:w-1/2 h-80 bg-white flex items-center pl-32 z-0 absolute left-1/3 shadow-lg">
            <div className="max-w-lg p-8">
              <h2 className="text-4xl font-bold text-teal-800 mb-4">
                About Us
              </h2>
              <div className="w-24 h-1 bg-teal-800 mb-6"></div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                The legal definition of a charitable organization (and of charity) varies between countries and in some instances regions of the country. The regulation, the fox treatment, and the way in which charity low affects charitable organizations also vary.
              </p>
              <a href="#read-more" className="text-gray-600 hover:text-teal-800 transition-colors underline text-lg">
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;

