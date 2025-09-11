import React from 'react';
import persona1 from '../assets/images/persona1-removebg.png';
import persona2 from '../assets/images/persona2-removebg.png';
import persona3 from '../assets/images/persona3-removebg.png';
import persona4 from '../assets/images/persona4-removebg.png';

const Team = () => {
  const teamMembers = [
    {
      name: "Lily Gomez",
      position: "Founder",
      image: <img src={persona1} alt="persona1" className="absolute bottom-7 right-0.5 w-full h-full object-cover" style={{borderBottomLeftRadius: '50% 35%', borderBottomRightRadius: '50% 35%'}} />,
      bgColor: "bg-yellow-300",
      accentColor: "border-yellow-500"
    },
    {
      name: "Dm Lincoln",
      position: "Co-Founder",
      image: <img src={persona2} alt="persona2" className="absolute bottom-7 right-0.5 w-full h-full object-cover" style={{borderBottomLeftRadius: '50% 35%', borderBottomRightRadius: '50% 35%'}} />,
      bgColor: "bg-teal-600",
      accentColor: "border-teal-800"
    },
    {
      name: "Serena Mei",
      position: "Manager",
      image: <img src={persona3} alt="persona3" className="absolute bottom-7 right-0.5 w-full h-full object-fill" style={{borderBottomLeftRadius: '50% 35%', borderBottomRightRadius: '50% 35%'}} />,
      bgColor: "bg-yellow-300",
      accentColor: "border-yellow-500"
    },
    {
      name: "Abdel Latif",
      position: "Supervisor",
      image: <img src={persona4} alt="persona4" className="absolute bottom-7 right-0.5 w-full h-full object-cover" style={{borderBottomLeftRadius: '50% 35%', borderBottomRightRadius: '50% 35%'}} />,
      bgColor: "bg-teal-600",
      accentColor: "border-teal-800"
    }
  ];

  return (
    <section className="bg-amber-50 py-20 relative">
      {/* Top divider line */}
      
      <div className="container mx-auto px-4 pt-8 border-t-1 border-gray-800">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 font-serif">
            Our Team
          </h2>
          <div className="w-24 h-px bg-gray-400 mx-auto"></div>
        </div>
        
        {/* Team members grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center">
              {/* Profile image container */}
              <div className="relative mb-6">
                {/* Background circle with accent lines */}
                <div className={`w-32 h-32 ${member.bgColor} rounded-full mx-auto relative flex items-center justify-center`}>
                  {/* Accent curved lines */}
                  <div className={`absolute w-40 h-40 border-2 ${member.accentColor} rounded-full opacity-30`} style={{top: '-16px', left: '-16px'}}></div>
                  <div className={`absolute w-36 h-36 border-2 ${member.accentColor} rounded-full opacity-50`} style={{top: '-8px', left: '-8px'}}></div>
                  
                  {/* Profile image */}
                  <div className="w-48 h-48 rounded-full flex items-center justify-center text-4xl relative z-10">
                    {member.image}
                  </div>
                </div>
              </div>
              
              {/* Member info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {member.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
