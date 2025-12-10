import React from 'react';
import { 
  Smartphone, 
  Database, 
  Globe, 
  Users, 
  Leaf, 
  CreditCard, 
  ExternalLink,
  Github,
  Code,
  Eye
} from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Plant Leaf Care System',
      description: 'Mobile application for detecting diseases in tea and coffee leaves using AI/ML with automatic solution recommendations.',
      icon: <Leaf className="w-6 h-6" />,
      technologies: ['Android Studio', 'Java', 'XML', 'Machine Learning', 'AI', 'Image Processing'],
      color: 'from-green-500 to-emerald-600',
      githubLink: null,
      liveLink: null,
      category: 'Mobile AI',
    },
    {
      title: 'Learning Management System',
      description: 'Mobile application for SLTC IT faculty with course management, assignments, and grading system.',
      icon: <Smartphone className="w-6 h-6" />,
      technologies: ['Android Studio', 'Java', 'Firebase', 'XML'],
      color: 'from-blue-500 to-cyan-600',
      githubLink: null,
      liveLink: null,
      category: 'Mobile',
    },
    {
      title: 'Employee Management System (EMP HRM)',
      description: 'Full-stack employee management system with HR features, attendance tracking, and payroll management.',
      icon: <Users className="w-6 h-6" />,
      technologies: ['C#', '.NET', 'React.js', 'Tailwind', 'MS SQL'],
      color: 'from-purple-500 to-indigo-600',
      githubLink: null,
      liveLink: null,
      category: 'Full-Stack',
    },
    {
      title: 'Expenses Tracking System',
      description: 'Complete expense management solution with analytics, reporting, and budget tracking features.',
      icon: <CreditCard className="w-6 h-6" />,
      technologies: ['ASP.NET', 'React.js', 'Tailwind', 'MS SQL'],
      color: 'from-orange-500 to-amber-600',
      githubLink: null,
      liveLink: 'https://expensetracker.dockyardsoftware.com/',
      category: 'Full-Stack',
    },
    {
      title: 'Rent Hub - Construction Rental',
      description: 'Online platform for renting construction equipment with booking system, payment processing, and inventory management.',
      icon: <Globe className="w-6 h-6" />,
      technologies: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
      color: 'from-red-500 to-pink-600',
      githubLink: null,
      liveLink: null,
      category: 'Web Development',
    },
    {
      title: 'Employee Management (Windows Form)',
      description: 'Desktop application for employee management using Windows Forms with DevExpress components.',
      icon: <Database className="w-6 h-6" />,
      technologies: ['C#', 'MS SQL', 'DevExpress', 'Windows Forms'],
      color: 'from-indigo-500 to-violet-600',
      githubLink: null,
      liveLink: null,
      category: 'Desktop',
    },
  ];

  return (
    <section id="projects" className="py-16">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Projects</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work, from AI-powered mobile apps to full-stack web applications
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-primary to-accent mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Project Header */}
              <div className={`relative h-40 bg-linear-to-br ${project.color} p-6`}>
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                    {project.icon}
                  </div>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
                
            
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <Code className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-xs font-semibold text-gray-500">Technologies</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded-full border border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-gray-600 hover:text-primary transition-colors duration-300 text-sm"
                      >
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    )}
                    
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-primary hover:text-secondary transition-colors duration-300 text-sm font-medium"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Live Demo
                      </a>
                    )}
                  </div>
                  
                  <button className="inline-flex items-center text-gray-500 hover:text-primary transition-colors duration-300 text-sm">
                    View Details
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </div>
              
              {/* Live Link Badge */}
              {project.liveLink && (
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white text-primary text-xs font-medium rounded-full shadow-sm animate-pulse">
                    🔥 Live
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Featured Project Section */}
        <div className="mt-16 bg-linear-to-r from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-primary/20 rounded-lg mr-3">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-primary/90">FEATURED PROJECT</span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Expenses Tracking System
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                A comprehensive full-stack expense management application built with ASP.NET, React.js, 
                and MS SQL. Features include real-time analytics, automated reporting, and budget tracking.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">ASP.NET</span>
                <span className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">React.js</span>
                <span className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">Tailwind CSS</span>
                <span className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">MS SQL</span>
                <span className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">Stored Procedures</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://expensetracker.dockyardsoftware.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-all duration-300 hover:shadow-lg"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Visit Live Website
                </a>
                <button className="inline-flex items-center justify-center border border-gray-600 text-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors duration-300">
                  <Github className="w-5 h-5 mr-2" />
                  View Source Code
                </button>
              </div>
            </div>
            
            <div className="relative lg:p-4">
              <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-accent/20"></div>
              <div className="relative h-full min-h-[300px] lg:min-h-0 bg-gray-900/50 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="inline-block p-4 bg-white/10 rounded-xl backdrop-blur-sm mb-6">
                    <CreditCard className="w-16 h-16 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Live Demo Available</h4>
                  <p className="text-gray-300 mb-4">Experience the application in action</p>
                  <div className="inline-flex items-center space-x-2 text-primary">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <span className="text-sm">Real-time updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Projects Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-primary mb-2">13+</div>
            <div className="text-gray-600 text-sm">Completed Projects</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-gray-600 text-sm">Technologies</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-primary mb-2">1</div>
            <div className="text-gray-600 text-sm">Live Project</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-primary mb-2">4</div>
            <div className="text-gray-600 text-sm">Project Categories</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;