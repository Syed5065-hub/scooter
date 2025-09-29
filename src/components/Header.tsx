import React, { useState, useEffect } from 'react';
import { Menu, X, User, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartItemsCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { name: 'Home', id: 'hero' },
    { name: 'Products', id: 'products' },
    { name: 'Manufacturers', id: 'manufacturers' },
    { name: 'Custom Builds', id: 'custom-build' },
    { name: 'Featured', id: 'featured' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 border-b ${
      isScrolled ? 'bg-white shadow-lg border-primary/20' : 'bg-white/60 backdrop-blur-xl border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="inline-block w-9 h-9 rounded-full bg-primary shadow-card"></span>
            <h1 className={`text-2xl font-extrabold tracking-tight font-heading transition-colors duration-300 ${
              isScrolled ? 'text-accent drop-shadow-md' : 'text-white drop-shadow-xl'
            }`}>
              ScooterX
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative font-semibold text-lg px-2 py-1 rounded transition-all duration-200 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/40 group ${
                    isScrolled ? 'text-accent' : 'text-white'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  <span className="absolute left-0 -bottom-1 w-full h-1 bg-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-0"></span>
                </button>
              ))}
            </div>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <a
              href="/login"
              className={`hidden sm:flex items-center space-x-2 font-medium px-3 py-1 rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                isScrolled ? 'text-accent hover:text-primary' : 'text-white hover:text-primary'
              }`}
            >
              <User className="h-5 w-5" />
              <span>Login</span>
            </a>
            <a
              href="/signup"
              className={`hidden sm:flex items-center space-x-2 font-medium px-3 py-1 rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                isScrolled ? 'text-accent hover:text-primary' : 'text-white hover:text-primary'
              }`}
            >
              <span>Sign Up</span>
            </a>
            <button className={`relative px-3 py-1 rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
              isScrolled ? 'text-accent hover:text-primary' : 'text-white hover:text-primary'
            }`}>
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-tr from-primary via-orange-400 to-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow-card border-2 border-white">
                  {cartItemsCount}
                </span>
              )}
            </button>
            {/* Mobile menu button */}
            <button
              className={`md:hidden px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all duration-200 ${
                isScrolled ? 'text-accent' : 'text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 shadow-xl rounded-xl mt-2 py-2 px-2 animate-fade-slide">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2 text-accent font-medium rounded hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                {item.name}
              </button>
            ))}
            <a href="/login" className="flex items-center space-x-2 w-full text-left px-4 py-2 text-accent font-medium rounded hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/40 sm:hidden">
              <User className="h-5 w-5" />
              <span>Login</span>
            </a>
            <a href="/signup" className="flex items-center space-x-2 w-full text-left px-4 py-2 text-accent font-medium rounded hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/40 sm:hidden">
              <span>Sign Up</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;