import React, { useRef, useState } from 'react';
import { ChevronRight, Volume2, VolumeX } from 'lucide-react';

const Hero = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="home" className="relative py-20 md:py-28 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          onLoadedData={() => setIsLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          poster="src/assets/backup4" // Optional: Add a poster image
        >
          <source src="src/assets/back.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-linear-to-br from-black/70 via-black/50 to-black/30" />
        
        {/* Subtle animated gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-primary/10 via-transparent to-accent/10 opacity-30" />
      </div>

      {/* Content */}
      <div className="relative section-container z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fadeIn">
            U.P.A.S.M. Udagama
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-400 mb-8 animate-fadeIn delay-100">
            Software Engineering Graduate | Full-Stack Developer
          </h2>
          <p className="text-lg text-gray-400 mb-10 leading-relaxed animate-fadeIn delay-200">
            Passionate software engineer with expertise in full-stack development, 
            mobile applications, and cutting-edge technologies. Currently enhancing 
            skills in .NET and React.js ecosystems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <a href="#contact" className="btn-primary inline-flex items-center justify-center">
               Get In Touch
               <ChevronRight className="ml-2 w-5 h-5" />
             </a>
             <a href="#projects" className="border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary/10 transition-colors duration-300 inline-flex items-center justify-center">
               View My Work
             </a>
          </div>
        </div>
      </div>

      {/* Loading indicator */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      )}
    </section>
  );
};

export default Hero;
