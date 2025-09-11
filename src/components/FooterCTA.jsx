import React from 'react';

const FooterCTA = () => {
  return (
    <section className="bg-verde py-20 relative overflow-hidden">
      {/* lineas decorativas */}
      <div className="bg-verdeclaro absolute inset-0 mask-[url('/images/curve-lines.png')] mask-cover"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Let<span className="font-sans">'</span>s Help Other With Your Charity
            </h2>
          </div>
          
          <div className="lg:w-auto">
            <button className="bg-amarillo text-azulgris px-8 py-4 font-semibold hover:bg-yellow-500 transition-colors">
              Donate Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;


