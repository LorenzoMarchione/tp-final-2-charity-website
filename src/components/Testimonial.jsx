import React from 'react';
import fotofrente from '../assets/images/foto-frente.png';

const Testimonial = () => {
  return (
    <section className="bg-crema py-20">
      <div className="container mx-auto px-4 pt-8 border-t-1 border-azulgris">
        <div className="max-w-4xl mx-auto">

          <div className="p-8 flex flex-col lg:flex-row justify-between">
            {/* fondo blanco del testimonio */}
            <div className="absolute bg-white w-3/4 h-52 z-0 shadow-lg"></div>
            {/* Left side - Image and Rating */}
            <div className="lg:w-1/3 text-center">
              <div className="relative mb-6">
                {/* Image with semicircular top */}
                <div className="w-96 h-96 bg-amarillo overflow-hidden mx-auto relative" style={{borderRadius: '0 0 50% 50%'}}>
                  <div className="w-full h-full bg-amarillo flex items-center justify-center">
                    <img src={fotofrente} alt="fotofrente" className="absolute bottom-0 left-10 w-full h-full object-cover" />
                  </div>
                  
                  {/* Rating Badge - positioned on top-left corner of image */}
                  <div className="absolute top-0 left-0 z-10">
                    <div className="bg-verde px-3 py-6 flex items-center space-x-1" style={{borderRadius: '0 0 50% 50%'}}>
                      <span className="text-verde text-sm">⭐</span>
                      <span className="text-white text-sm font-semibold">5.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right side - Quote and Navigation */}
              <div className="lg:w-1/2 h-3/4 justify-self-stretch z-10">
              <blockquote className="text-azulgris text-lg leading-relaxed mb-6">
                "We're very happy that the challenge went well, and we're grateful that we have a partner in Charity Challenge whom we could trust to take the best possible care of our supporters."
              </blockquote>
              
              <div className="mb-6">
                <cite className="not-italic">
                  <div className="font-bold text-azulgris text-lg">Mustafa Kamal</div>
                  <div className="text-azulgris">Ceo, Taogle</div>
                </cite>
              </div>
              
              {/* Navigation Arrows */}
              <div className="flex space-x-4 pt-12">
                <button className="w-10 h-10 bg-inherit rounded-full flex items-center justify-center hover:bg-verdeoscuro transition-colors">
                  <div className="w-0 h-0 border-r-[8px] border-r-pantano border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"></div>
                </button>
                <button className="w-10 h-10 bg-amarillo rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                  <div className="w-0 h-0 border-l-[8px] border-l-pantano border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"></div>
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

