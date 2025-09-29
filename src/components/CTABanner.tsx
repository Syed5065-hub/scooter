import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CTABannerProps {
  scrollToSection: (sectionId: string) => void;
}

const CTABanner: React.FC<CTABannerProps> = ({ scrollToSection }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Ride the Best, Built for You
        </h2>
        <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
          Don't settle for ordinary. Create something extraordinary with our custom build service.
        </p>
        <button
          onClick={() => scrollToSection('custom-build')}
          className="inline-flex items-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Start Building
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </div>
    </section>
  );
};

export default CTABanner;