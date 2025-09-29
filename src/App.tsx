import React, { useState } from 'react';

import { Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Products from './components/Products';
import Manufacturers from './components/Manufacturers';
import CustomBuild from './components/CustomBuild';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

import { 
  products, 
  manufacturers, 
  buildOptions, 
  categories, 
  manufacturerNames 
} from './data/mockData';

function App() {
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [selectedManufacturer, setSelectedManufacturer] = useState<string | undefined>();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (productId: number) => {
    setCartItemsCount(prev => prev + 1);
    // In a real app, you would add the product to cart state/context
    console.log(`Added product ${productId} to cart`);
  };

  const handleManufacturerClick = (manufacturerName: string) => {
    setSelectedManufacturer(manufacturerName);
    scrollToSection('products');
  };

  return (
    <div className="min-h-screen">
      <Header cartItemsCount={cartItemsCount} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/*" element={
          <>
            <Hero scrollToSection={scrollToSection} />
            <FeaturedProducts products={products} onAddToCart={handleAddToCart} />
            <Products 
              products={products} 
              manufacturers={manufacturerNames}
              categories={categories}
              onAddToCart={handleAddToCart}
              selectedManufacturer={selectedManufacturer}
            />
            <Manufacturers 
              manufacturers={manufacturers} 
              onManufacturerClick={handleManufacturerClick}
            />
            <CustomBuild buildOptions={buildOptions} />
            <CTABanner scrollToSection={scrollToSection} />
          </>
        } />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;