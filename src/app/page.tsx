"use client";

import { useState, useEffect } from "react";
import { SearchBar } from "@/components/search-bar";
import { FilterChips } from "@/components/filter-chips";
import { PropertyCard } from "@/components/property-card";
import { PropertyModal } from "@/components/property-modal";
import { FiltersSidebar } from "@/components/filters-sidebar";
import { mockProperties } from "@/data/properties";
import { Property } from "@/types/property";
import { Map } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isSticky, setIsSticky] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>(
    []
  );

  // Filter properties based on all filters
  useEffect(() => {
    let filtered = mockProperties;

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === selectedCategory
      );
    }

    // Price filter
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Amenities filter
    if (selectedAmenities.length > 0) {
      filtered = filtered.filter((p) =>
        selectedAmenities.every((amenity) => p.amenities.includes(amenity))
      );
    }

    // Property type filter
    if (selectedPropertyTypes.length > 0) {
      filtered = filtered.filter((p) =>
        selectedPropertyTypes.includes(p.propertyType)
      );
    }

    setProperties(filtered);
  }, [
    selectedCategory,
    priceRange,
    selectedAmenities,
    selectedPropertyTypes,
  ]);

  // Handle scroll for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCardClick = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleWishlistToggle = (propertyId: string) => {
    setWishlist((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handleSearch = (params: {
    location: string;
    checkIn: Date | null;
    checkOut: Date | null;
    guests: number;
  }) => {
    // In a real app, this would filter properties based on search params
    console.log("Search params:", params);
  };

  return (
    <div className="min-h-screen">
      {/* Sticky Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ${
          isSticky
            ? "bg-cream/80 backdrop-blur-lg shadow-soft py-3"
            : "bg-transparent py-0"
        }`}
      >
        {isSticky && (
          <div className="container mx-auto px-6">
            <SearchBar onSearch={handleSearch} isSticky={true} />
          </div>
        )}
      </div>

      {/* Hero Section with Search */}
      <div className="container mx-auto px-6 pt-20 pb-8 animate-fade-in">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-fraunces font-semibold text-charcoal text-center mb-8">
            Find your next stay
          </h1>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="border-b border-gray-200 bg-cream sticky top-0 z-40">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <FilterChips onCategoryChange={setSelectedCategory} />
            <div className="ml-auto">
              <FiltersSidebar
                priceRange={priceRange}
                selectedAmenities={selectedAmenities}
                selectedPropertyTypes={selectedPropertyTypes}
                onPriceChange={setPriceRange}
                onAmenitiesChange={setSelectedAmenities}
                onPropertyTypesChange={setSelectedPropertyTypes}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="container mx-auto px-6 py-12">
        {properties.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl font-fraunces text-gray-600 mb-2">
              No properties found
            </p>
            <p className="text-gray-500">
              Try adjusting your filters or search criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {properties.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                onCardClick={handleCardClick}
                onWishlistToggle={handleWishlistToggle}
                isWishlisted={wishlist.includes(property.id)}
                index={index}
              />
            ))}
          </div>
        )}
      </div>

      {/* Map Toggle Button */}
      <Button
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-charcoal hover:bg-charcoal/90 text-white px-6 py-6 rounded-full shadow-soft-lg gap-2 z-40"
        size="lg"
      >
        <Map className="w-5 h-5" />
        Show map
      </Button>

      {/* Property Detail Modal */}
      <PropertyModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
