import React from 'react';

const Statistics = () => {
  const stats = [
    {
      icon: (
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
          <div className="text-teal-800 text-2xl">👥❤️</div>
        </div>
      ),

        number: "985+",
        description: "Donation Received"

    },
    {
      icon: (
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
          <div className="text-teal-800 text-2xl">🎁❤️</div>
        </div>
      ),
      number: "$10 M",
      description: "Money Donated"
    },
    {
      icon: (
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
          <div className="text-teal-800 text-2xl">📢</div>
        </div>
      ),
      number: "12+",
      description: "Active Campaigns"
    },
    {
      icon: (
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
          <div className="text-teal-800 text-2xl">🤝❤️</div>
        </div>
      ),
      number: "$60 M",
      description: "Charity in last Year"
    }
  ];

  return (
    <section className="bg-teal-800 py-20 relative overflow-hidden">
      {/* Background decorative semicircles */}
      {/* Top semicircles container - aligned with 2nd and 4th icons */}
      <div className="absolute top-0 left-0 w-full h-8">
        <div className="absolute left-3/10 w-16 h-8 bg-teal-600 opacity-30" style={{borderRadius: '0 0 32px 32px'}}></div>
        <div className="absolute left-7/10 w-16 h-8 bg-teal-600 opacity-30" style={{borderRadius: '0 0 32px 32px'}}></div>
      </div>
      
      {/* Bottom semicircles container - aligned with 1st and 3rd icons */}
      <div className="absolute bottom-0 left-0 w-full h-8">
        <div className="absolute left-1/10 w-16 h-8 bg-teal-600 opacity-30" style={{borderRadius: '32px 32px 0 0'}}></div>
        <div className="absolute left-5/10 w-16 h-8 bg-teal-600 opacity-30" style={{borderRadius: '32px 32px 0 0'}}></div>
      </div>
      
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center space-x-4">
              {/* Icon on the left */}
              <div className="flex-shrink-0">
                {stat.icon}
              </div>
              {/* Number and description stacked vertically */}
              <div className="flex flex-col">
                <div className="text-4xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-white text-lg">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;

