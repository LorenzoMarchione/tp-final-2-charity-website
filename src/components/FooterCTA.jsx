import React from 'react';

const FooterCTA = () => {
  return (
    <section className="bg-teal-800 py-20 relative overflow-hidden">
      {/* lineas decorativas */}
      <div className="bg-teal-600 absolute inset-0 mask-[url('/images/curve-lines.png')] mask-cover"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Let's Help Other With Your Charity
            </h2>
          </div>
          
          <div className="lg:w-auto">
            <button className="bg-yellow-400 text-teal-800 px-8 py-4 font-semibold hover:bg-yellow-300 transition-colors">
              Donate Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;


