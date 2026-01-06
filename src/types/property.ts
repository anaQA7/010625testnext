export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  amenities: string[];
  propertyType: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  host: {
    name: string;
    avatar: string;
    verified: boolean;
  };
}

export interface SearchFilters {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  priceRange: [number, number];
  amenities: string[];
  propertyTypes: string[];
  categories: string[];
}
