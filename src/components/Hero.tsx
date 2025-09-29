import React from 'react';
import { ArrowRight, Wrench } from 'lucide-react';

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section id="hero" className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/80 via-accent/80 to-background">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-70 animate-fade-in"
        src="/placeholder-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-10" />
      {/* Overlay Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-slide">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-xl">
          Ride <span className="text-primary">Beyond</span> Limits
        </h1>
        <p className="text-2xl sm:text-3xl text-white/80 mb-10 max-w-2xl mx-auto font-medium drop-shadow">
          Professional scooters, custom builds, and premium parts for riders who demand excellence
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button
            onClick={() => scrollToSection('products')}
            className="inline-flex items-center px-10 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/40 text-lg animate-fade-slide"
          >
            Shop Now
            <ArrowRight className="ml-3 h-6 w-6" />
          </button>
          <button
            onClick={() => scrollToSection('custom-build')}
            className="inline-flex items-center px-10 py-4 bg-white/10 border-2 border-white text-white hover:bg-white hover:text-primary font-bold rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/40 text-lg animate-fade-slide"
          >
            Build Yours
            <Wrench className="ml-3 h-6 w-6" />
          </button>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center animate-bounce">
        <div className="w-8 h-14 border-2 border-white rounded-full flex justify-center items-start">
          <div className="w-2 h-4 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
        <span className="mt-2 text-white/80 text-xs tracking-wide">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;