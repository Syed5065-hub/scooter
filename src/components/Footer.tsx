import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-xl font-bold mb-4">About Us</h3>
            <p className="text-gray-400 text-sm">
              ScooterX is dedicated to bringing you the best in electric scooters and custom builds. Our passion is performance, quality, and community.
            </p>
          </div>
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> support@scooterx.com</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> 123 Scooter Ave, City, Country</li>
            </ul>
          </div>
          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4 mt-2">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Instagram"><Instagram className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Twitter"><Twitter className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Facebook"><Facebook className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="YouTube"><Youtube className="h-6 w-6" /></a>
            </div>
          </div>
          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="px-4 py-2 rounded bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white font-semibold py-2 rounded transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="bg-gray-800 py-4 text-center text-gray-400 text-sm border-t border-gray-700">
        © {new Date().getFullYear()} – ScooterX | All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;