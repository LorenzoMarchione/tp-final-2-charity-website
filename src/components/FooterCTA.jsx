import React from 'react';

const FooterCTA = () => {
  return (
    <section className="bg-teal-800 py-20 relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-teal-600 rounded-full opacity-30"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-teal-600 rounded-full opacity-30"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-teal-600 rounded-full opacity-30"></div>
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Let's Help Other With Your Charity
            </h2>
          </div>
          
          <div className="lg:w-auto">
            <button className="bg-yellow-400 text-teal-800 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
              Donate Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;


