import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 85, color: 'bg-blue-500' },
        { name: 'JavaScript', level: 90, color: 'bg-yellow-500' },
        { name: 'Tailwind CSS', level: 88, color: 'bg-cyan-500' },
        { name: 'HTML/CSS', level: 95, color: 'bg-orange-500' },
        { name: 'TypeScript', level: 75, color: 'bg-blue-600' },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'C#', level: 88, color: 'bg-purple-600' },
        { name: '.NET', level: 85, color: 'bg-purple-500' },
        { name: 'Node.js', level: 80, color: 'bg-green-600' },
        { name: 'Java', level: 82, color: 'bg-red-500' },
      ],
    },
    {
      category: 'Database & Tools',
      skills: [
        { name: 'MS SQL', level: 87, color: 'bg-red-600' },
        { name: 'Firebase', level: 78, color: 'bg-yellow-600' },
        { name: 'XML', level: 85, color: 'bg-orange-600' },
        { name: 'Android Studio', level: 90, color: 'bg-green-500' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-16 bg-gray-50">
      <div className="section-container">
        <h2 className="section-title">Technical Skills</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-gray-600">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-linear-to-r from-primary to-secondary rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-6 text-center">Additional Expertise</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">AI/ML</div>
              <p className="text-sm">Machine Learning & Deep Learning</p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">Mobile</div>
              <p className="text-sm">Android Development</p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">Full-Stack</div>
              <p className="text-sm">End-to-End Solutions</p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">Cloud</div>
              <p className="text-sm">Firebase Integration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;