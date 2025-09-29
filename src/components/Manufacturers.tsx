import React from 'react';

interface Manufacturer {
  id: number;
  name: string;
  logo: string;
  description: string;
}

interface ManufacturersProps {
  manufacturers: Manufacturer[];
  onManufacturerClick: (manufacturerName: string) => void;
}

const Manufacturers: React.FC<ManufacturersProps> = ({ manufacturers, onManufacturerClick }) => {
  return (
    <section id="manufacturers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Trusted Manufacturers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We partner with the world's leading scooter manufacturers to bring you the best quality products
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {manufacturers.map((manufacturer) => (
            <button
              key={manufacturer.id}
              onClick={() => onManufacturerClick(manufacturer.name)}
              className="group bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-50 transition-colors">
                  <img
                    src={manufacturer.logo}
                    alt={`${manufacturer.name} logo`}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-500 transition-colors mb-2">
                  {manufacturer.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {manufacturer.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Manufacturers;