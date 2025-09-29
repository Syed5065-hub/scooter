import React, { useState } from 'react';
import { Wrench, ArrowRight } from 'lucide-react';

interface BuildComponent {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface BuildOption {
  category: string;
  options: BuildComponent[];
}

interface CustomBuildProps {
  buildOptions: BuildOption[];
}

const CustomBuild: React.FC<CustomBuildProps> = ({ buildOptions }) => {
  const [selectedComponents, setSelectedComponents] = useState<Record<string, BuildComponent>>({});

  const handleComponentSelect = (category: string, component: BuildComponent) => {
    setSelectedComponents(prev => ({
      ...prev,
      [category]: component
    }));
  };

  const getTotalPrice = () => {
    return Object.values(selectedComponents).reduce((total, component) => total + component.price, 0);
  };

  const getPreviewImage = () => {
    // In a real app, this would generate a composite image based on selected components
    return "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=600";
  };

  return (
    <section id="custom-build" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Build Your Dream Scooter
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create a custom scooter tailored to your style and performance needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Builder */}
          <div className="space-y-8">
            {buildOptions.map((category) => (
              <div key={category.category} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 capitalize">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleComponentSelect(category.category, option)}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                        selectedComponents[category.category]?.id === option.id
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 bg-white hover:border-orange-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={option.image}
                          alt={option.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-semibold text-gray-900">{option.name}</h4>
                          <p className="text-orange-500 font-bold">${option.price}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Your Custom Build
              </h3>
              
              <div className="bg-white rounded-lg p-6 mb-6">
                <img
                  src={getPreviewImage()}
                  alt="Custom scooter preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              <div className="space-y-3 mb-6">
                {Object.entries(selectedComponents).map(([category, component]) => (
                  <div key={category} className="flex justify-between items-center">
                    <span className="text-gray-600 capitalize">{category}:</span>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{component.name}</div>
                      <div className="text-orange-500 font-bold">${component.price}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-orange-500">${getTotalPrice()}</span>
                </div>
              </div>

              <button
                disabled={Object.keys(selectedComponents).length === 0}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center"
              >
                <Wrench className="h-5 w-5 mr-2" />
                Build & Buy
                <ArrowRight className="h-5 w-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomBuild;