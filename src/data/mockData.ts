// Mock data for the scooter website

export interface Product {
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

export interface Manufacturer {
  id: number;
  name: string;
  logo: string;
  description: string;
}

export interface BuildComponent {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface BuildOption {
  category: string;
  options: BuildComponent[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Pro Elite Competition Scooter",
    price: 299,
    originalPrice: 399,
    image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    reviews: 124,
    category: "Complete Scooters",
    manufacturer: "RideXtreme",
    featured: true
  },
  {
    id: 2,
    name: "Street Master Urban Scooter",
    price: 199,
    image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4,
    reviews: 89,
    category: "Complete Scooters",
    manufacturer: "UrbanGlide",
    featured: true
  },
  {
    id: 3,
    name: "Aluminum Alloy Deck",
    price: 89,
    image: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    reviews: 67,
    category: "Decks",
    manufacturer: "ProParts",
    featured: false
  },
  {
    id: 4,
    name: "Carbon Fiber Pro Bars",
    price: 129,
    image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    reviews: 43,
    category: "Handlebars",
    manufacturer: "CarbonTech",
    featured: true
  },
  {
    id: 5,
    name: "High Performance Wheels Set",
    price: 79,
    originalPrice: 99,
    image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4,
    reviews: 156,
    category: "Wheels",
    manufacturer: "SpeedWheels",
    featured: true
  },
  {
    id: 6,
    name: "Precision Bearings ABEC 9",
    price: 45,
    image: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    reviews: 89,
    category: "Bearings",
    manufacturer: "PrecisionParts",
    featured: false
  },
  {
    id: 7,
    name: "Grip Tape Pro Series",
    price: 25,
    image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4,
    reviews: 234,
    category: "Accessories",
    manufacturer: "GripMaster",
    featured: false
  },
  {
    id: 8,
    name: "Freestyle Stunt Scooter",
    price: 249,
    image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5,
    reviews: 167,
    category: "Complete Scooters",
    manufacturer: "FreestylePro",
    featured: false
  }
];

export const manufacturers: Manufacturer[] = [
  {
    id: 1,
    name: "RideXtreme",
    logo: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Premium scooters for professionals"
  },
  {
    id: 2,
    name: "UrbanGlide",
    logo: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Urban mobility solutions"
  },
  {
    id: 3,
    name: "ProParts",
    logo: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "High-quality components"
  },
  {
    id: 4,
    name: "CarbonTech",
    logo: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Advanced carbon fiber parts"
  },
  {
    id: 5,
    name: "SpeedWheels",
    logo: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Performance wheels & bearings"
  },
  {
    id: 6,
    name: "FreestylePro",
    logo: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Stunt & freestyle specialists"
  },
  {
    id: 7,
    name: "GripMaster",
    logo: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Grip tapes & accessories"
  },
  {
    id: 8,
    name: "PrecisionParts",
    logo: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=100",
    description: "Precision engineered components"
  }
];

export const buildOptions: BuildOption[] = [
  {
    category: "deck",
    options: [
      {
        id: "deck-1",
        name: "Aluminum Pro Deck",
        price: 89,
        image: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "deck-2",
        name: "Steel Street Deck",
        price: 69,
        image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "deck-3",
        name: "Carbon Fiber Elite",
        price: 149,
        image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=150"
      }
    ]
  },
  {
    category: "wheels",
    options: [
      {
        id: "wheels-1",
        name: "Standard Wheels",
        price: 45,
        image: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "wheels-2",
        name: "Pro Performance",
        price: 79,
        image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "wheels-3",
        name: "Competition Grade",
        price: 129,
        image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=150"
      }
    ]
  },
  {
    category: "handlebars",
    options: [
      {
        id: "bars-1",
        name: "Standard Steel Bars",
        price: 39,
        image: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "bars-2",
        name: "Aluminum Pro Bars",
        price: 69,
        image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "bars-3",
        name: "Carbon Fiber Elite",
        price: 129,
        image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=150"
      }
    ]
  },
  {
    category: "grips",
    options: [
      {
        id: "grips-1",
        name: "Basic Grips",
        price: 15,
        image: "https://images.pexels.com/photos/7991570/pexels-photo-7991570.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "grips-2",
        name: "Pro Comfort Grips",
        price: 25,
        image: "https://images.pexels.com/photos/1556674/pexels-photo-1556674.jpeg?auto=compress&cs=tinysrgb&w=150"
      },
      {
        id: "grips-3",
        name: "Elite Performance",
        price: 35,
        image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=150"
      }
    ]
  }
];

export const categories = ["Complete Scooters", "Decks", "Handlebars", "Wheels", "Bearings", "Accessories"];

export const manufacturerNames = manufacturers.map(m => m.name);