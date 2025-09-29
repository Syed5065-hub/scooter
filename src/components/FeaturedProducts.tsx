import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  featured: boolean;
}

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart: (productId: number) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products, onAddToCart }) => {
  const featuredProducts = products.filter(product => product.featured).slice(0, 5);

  return (
    <section id="featured" className="py-20 bg-gradient-to-b from-background via-white to-background">
      <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-12 text-accent drop-shadow">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-card rounded-2xl shadow-card overflow-hidden flex flex-col items-center p-8 border-2 border-transparent hover:border-primary/40 transition-all duration-300 hover:shadow-2xl relative animate-fade-slide"
          >
            <div className="w-full h-56 flex items-center justify-center overflow-hidden mb-4 rounded-xl bg-gradient-to-tr from-primary/10 via-white to-accent/10">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 drop-shadow-xl"
              />
            </div>
            <h3 className="text-2xl font-heading font-bold mb-2 text-center text-accent group-hover:text-primary transition-colors">{product.name}</h3>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              ))}
              <span className="ml-2 text-xs text-gray-400">({product.reviews})</span>
            </div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xl font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">${product.price}</span>
              {product.originalPrice && (
                <span className="text-base text-gray-400 line-through">${product.originalPrice}</span>
              )}
            </div>
            <button
              onClick={() => onAddToCart(product.id)}
              className="px-8 py-3 rounded-xl bg-primary text-white font-bold shadow-lg transition-all duration-300 group-hover:bg-primary-dark group-hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/40 text-lg flex items-center gap-2"
            >
              <ShoppingCart className="h-5 w-5" /> Buy Now
            </button>
            <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-card opacity-90">Featured</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;