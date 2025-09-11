import React from 'react';
import { Gift, HandHeart, Megaphone, Icon } from "lucide-react";
import { peace } from "@lucide/lab";

const Statistics = () => {
  const stats = [
    {
      icon: (
        <HandHeart className="w-16 h-16 text-white" />
      ),

        number: "985+",
        description: "Donation Received"

    },
    {
      icon: (
        <Gift className="w-16 h-16 text-white" />
      ),
      number: "$10 M",
      description: "Money Donated"
    },
    {
      icon: (
        <Megaphone className="w-16 h-16 text-white" />
      ),
      number: "12+",
      description: "Active Campaigns"
    },
    {
      icon: (
        <Icon iconNode={peace} className="w-16 h-16 text-white" />
      ),
      number: "$60 M",
      description: "Charity in last Year"
    }
  ];

  return (
    <section className="bg-verde py-20 relative overflow-hidden">
      {/* Background decorative semicircles */}
      {/* Top semicircles container - aligned with 2nd and 4th icons */}
      <div className="absolute top-0 left-0 w-full h-8">
        <div className="absolute left-3/10 w-16 h-8 bg-verdeoscuro opacity-30" style={{borderRadius: '0 0 32px 32px'}}></div>
        <div className="absolute left-7/10 w-16 h-8 bg-verdeoscuro opacity-30" style={{borderRadius: '0 0 32px 32px'}}></div>
      </div>
      
      {/* Bottom semicircles container - aligned with 1st and 3rd icons */}
      <div className="absolute bottom-0 left-0 w-full h-8">
        <div className="absolute left-1/10 w-16 h-8 bg-verdeoscuro opacity-30" style={{borderRadius: '32px 32px 0 0'}}></div>
        <div className="absolute left-5/10 w-16 h-8 bg-verdeoscuro opacity-30" style={{borderRadius: '32px 32px 0 0'}}></div>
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

