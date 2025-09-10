import React from 'react';
import covid from '../assets/images/covid.jpg';
import food from '../assets/images/food.jpg';
import waterbottle from '../assets/images/water-bottle.jpg';

const Campaigns = () => {
  return (
    <section className="bg-amber-50 py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="text-left mb-16">
              <h2 className="text-4xl font-bold text-teal-800 mb-4">
                Support Your Community
              </h2>
              <div className="w-24 h-1 bg-teal-800 mb-6"></div>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                The legal definition of a charitable organization (and of charity) between countries and in charity low affects charitable organizations also vary.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white overflow-hidden shadow-lg">
                <div className="w-full h-48 bg-purple-200 flex items-center justify-center">
                  <img src={covid} alt="covid" className="w-full h-full object-fill" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-700">
                    Covid-19
                  </h3>
                </div>
              </div>
              
              <div className="bg-white overflow-hidden shadow-lg">
                <div className="w-full h-48 bg-green-200 flex items-center justify-center">
                  <img src={food} alt="foodbag" className="w-full h-full object-fill" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-700">
                    Food Bank
                  </h3>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/3 flex flex-col">
            <div className="bg-white overflow-hidden shadow-lg mb-8 flex-1 flex flex-col">
              <div className="w-full flex-1 bg-blue-200 flex items-center justify-center">
                <img src={waterbottle} alt="waterbottle" className="w-full max-h-96" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-700">
                  Safe Water
                </h3>
              </div>
            </div>
            
            <div className="text-center py-2 underline">
              <a href="#all-campaigns" className="text-gray-600 hover:text-teal-800 transition-colors text-lg">
                View All Campaign
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Campaigns;

