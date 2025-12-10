import React from 'react';
import { Calendar, ExternalLink, Code } from 'lucide-react';

const Training = () => {
  const trainings = [
    {
      title: 'Full-Stack Development with C# (.NET) and React.js',
      company: 'Dockyard Total Solutions',
      period: '2025 Jun - Present',
      description: 'Comprehensive training in modern full-stack development using C#, .NET, React.js with Tailwind CSS, and Windows Forms applications.',
      current: true,
    },
    {
      title: 'Mobile Application Development',
      company: 'Sri Lanka Port Authority',
      period: '2023 September - 2024 March',
      description: 'Specialized training in mobile app development covering Android Studio, Java, and mobile UX/UI design principles.',
      current: false,
    },
  ];

  return (
    <section id="training" className="py-16 bg-gray-50">
      <div className="section-container">
        <h2 className="section-title">Training & Experience</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-primary/30"></div>
            
            {trainings.map((training, index) => (
              <div key={index} className="relative mb-12">
                <div className="md:flex items-start">
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-6 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-lg"></div>
                  
                  <div className="md:ml-16">
                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                        <div className="flex items-center mb-2 sm:mb-0">
                          <Code className="w-5 h-5 text-primary mr-3" />
                          <h3 className="text-xl font-bold text-gray-900">{training.title}</h3>
                          {training.current && (
                            <span className="ml-3 px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                              Ongoing
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="text-sm">{training.period}</span>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-gray-700">{training.company}</h4>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{training.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-accent"></div>
                          <span className="text-sm text-gray-500">Professional Training</span>
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Training;