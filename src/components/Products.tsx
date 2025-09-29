import React, { useState } from 'react';
import { Filter, ShoppingCart, Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  manufacturer: string;
  featured: boolean;
}

interface ProductsProps {
  products: Product[];
  manufacturers: string[];
  categories: string[];
  onAddToCart: (productId: number) => void;
  selectedManufacturer?: string;
}

const Products: React.FC<ProductsProps> = ({ 
  products, 
  manufacturers, 
  categories, 
  onAddToCart,
  selectedManufacturer 
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedMfg, setSelectedMfg] = useState(selectedManufacturer || 'All Manufacturers');

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All Categories' || product.category === selectedCategory;
    const manufacturerMatch = selectedMfg === 'All Manufacturers' || product.manufacturer === selectedMfg;
    return categoryMatch && manufacturerMatch;
  });

  React.useEffect(() => {
    if (selectedManufacturer && selectedManufacturer !== selectedMfg) {
      setSelectedMfg(selectedManufacturer);
    }
  }, [selectedManufacturer]);

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-background via-white to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-heading font-bold text-accent mb-4 drop-shadow">Our Products</h2>
          <p className="text-2xl text-gray-500 max-w-2xl mx-auto font-medium">
            Discover our complete collection of premium scooters, parts, and accessories
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center animate-fade-slide">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary" />
            <select
              value={selectedMfg}
              onChange={(e) => setSelectedMfg(e.target.value)}
              className="pl-10 pr-8 py-3 border-2 border-primary rounded-lg focus:ring-2 focus:ring-primary focus:border-primary appearance-none bg-white min-w-[200px] font-medium text-gray-700 shadow-sm hover:border-orange-400 transition"
            >
              <option>All Manufacturers</option>
              {manufacturers.map(manufacturer => (
                <option key={manufacturer} value={manufacturer}>
                  {manufacturer}
                </option>
              ))}
            </select>
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-3 border-2 border-primary rounded-lg focus:ring-2 focus:ring-primary focus:border-primary appearance-none bg-white min-w-[200px] font-medium text-gray-700 shadow-sm hover:border-orange-400 transition"
            >
              <option>All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 animate-fade-slide">
          {filteredProducts.map((product, idx) => (
            <div
              key={product.id}
              className={`group bg-card border-2 border-gray-100 rounded-2xl overflow-hidden relative animate-heavy-fade-slide`}
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-tr from-primary/10 via-white to-accent/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-2 group-hover:brightness-110 group-hover:contrast-125 drop-shadow-2xl"
                />
                {product.featured && (
                  <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-card opacity-90 animate-bounce-in">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-5 flex flex-col h-full">
                <h3 className="text-xl font-heading font-bold text-accent mb-2 group-hover:text-primary transition-colors duration-500 line-clamp-2 animate-fade-in">
                  {product.name}
                </h3>
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 transition-all duration-500 ${i < product.rating ? 'text-yellow-400 fill-current scale-110' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 ml-2 animate-fade-in">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-primary bg-primary/10 px-3 py-1 rounded-full animate-pop-in">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-base text-gray-400 line-through animate-fade-in">${product.originalPrice}</span>
                  )}
                </div>
                <button
                  onClick={() => onAddToCart(product.id)}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-xl transition-all duration-500 flex items-center justify-center text-base shadow group-hover:scale-110 group-hover:shadow-2xl group-hover:-rotate-1 focus:outline-none focus:ring-2 focus:ring-primary/40 animate-heavy-pop"
                >
                  <ShoppingCart className="h-5 w-5 mr-2 animate-bounce-in" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
/* Animations for heavy transitions */
/* Add these to your global CSS or Tailwind config */

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 animate-fade-slide">
            <p className="text-xl text-gray-500">No products found matching your filters.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;