import React from 'react';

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
              <div className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="w-full h-48 bg-purple-200 rounded-t-lg flex items-center justify-center">
                  <div className="text-center text-purple-600">
                    <div className="text-4xl mb-2">💉</div>
                    <p className="text-sm">Two syringes with purple liquid</p>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-700">
                    Covid-19
                  </h3>
                </div>
              </div>
              
              <div className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="w-full h-48 bg-green-200 rounded-t-lg flex items-center justify-center">
                  <div className="text-center text-green-600">
                    <div className="text-4xl mb-2">🛍️</div>
                    <p className="text-sm">Hands holding grocery bag</p>
                  </div>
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
            <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-8 flex-1 flex flex-col">
              <div className="w-full flex-1 bg-blue-200 rounded-t-lg flex items-center justify-center">
                <div className="text-center text-blue-600">
                  <div className="text-4xl mb-2">💧</div>
                  <p className="text-sm">Water bottle with cork</p>
                </div>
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

