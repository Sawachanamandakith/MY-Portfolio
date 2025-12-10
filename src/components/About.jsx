import React from 'react';
import { GraduationCap, Users, Brain, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Education</h3>
              <div className="flex items-start mb-6">
                <GraduationCap className="w-8 h-8 text-primary mr-4 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">BSc (Hons) Software Engineering</h4>
                  <p className="text-gray-600">SLTC Research University of Sri Lanka</p>
                  <p className="text-gray-500 text-sm">School of Computing & IT</p>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-6 mt-10">Personal Attributes</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Users className="w-6 h-6 text-accent mr-4 mt-1" />
                  <p className="text-gray-700">Team-spirited individual with excellent collaboration skills</p>
                </div>
                <div className="flex items-start">
                  <Brain className="w-6 h-6 text-accent mr-4 mt-1" />
                  <p className="text-gray-700">Quick learner with strong analytical thinking abilities</p>
                </div>
                <div className="flex items-start">
                  <Target className="w-6 h-6 text-accent mr-4 mt-1" />
                  <p className="text-gray-700">Dedicated to continuous learning and skill improvement in software engineering</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-linear-to-br from-primary to-secondary rounded-xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">My Philosophy</h3>
              <p className="text-lg mb-6 leading-relaxed">
                I believe in the power of technology to solve real-world problems. 
                My approach combines technical expertise with creative problem-solving 
                to deliver efficient and scalable solutions.
              </p>
              <p className="leading-relaxed">
                I'm always eager to take on new challenges and expand my knowledge 
                in emerging technologies. My goal is to contribute to innovative 
                projects that make a positive impact.
              </p>
              <div className="mt-10 p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <p className="italic">
                  "Always trying my best to learn new skills and improve in software engineering."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;