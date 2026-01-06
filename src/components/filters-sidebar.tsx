"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { SlidersHorizontal } from "lucide-react";

interface FiltersSidebarProps {
  priceRange: [number, number];
  selectedAmenities: string[];
  selectedPropertyTypes: string[];
  onPriceChange: (range: [number, number]) => void;
  onAmenitiesChange: (amenities: string[]) => void;
  onPropertyTypesChange: (types: string[]) => void;
}

const amenitiesList = [
  "WiFi",
  "Kitchen",
  "Pool",
  "Hot Tub",
  "Parking",
  "Gym",
  "Ocean View",
  "Mountain View",
  "Fireplace",
];

const propertyTypes = [
  "Villa",
  "Cabin",
  "Apartment",
  "Bungalow",
  "House",
  "Cottage",
  "Estate",
];

export function FiltersSidebar({
  priceRange,
  selectedAmenities,
  selectedPropertyTypes,
  onPriceChange,
  onAmenitiesChange,
  onPropertyTypesChange,
}: FiltersSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleAmenityToggle = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      onAmenitiesChange(selectedAmenities.filter((a) => a !== amenity));
    } else {
      onAmenitiesChange([...selectedAmenities, amenity]);
    }
  };

  const handlePropertyTypeToggle = (type: string) => {
    if (selectedPropertyTypes.includes(type)) {
      onPropertyTypesChange(selectedPropertyTypes.filter((t) => t !== type));
    } else {
      onPropertyTypesChange([...selectedPropertyTypes, type]);
    }
  };

  const handleClearAll = () => {
    onPriceChange([0, 1000]);
    onAmenitiesChange([]);
    onPropertyTypesChange([]);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 bg-white border-2 border-gray-200 hover:border-charcoal hover:shadow-soft transition-all"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto backdrop-blur-lg bg-white/95">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-2xl font-fraunces">Filters</SheetTitle>
        </SheetHeader>

        {/* Price Range */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Price Range</h3>
          <div className="space-y-4">
            <Slider
              value={priceRange}
              onValueChange={(value) =>
                onPriceChange(value as [number, number])
              }
              max={1000}
              step={10}
              className="py-4"
            />
            <div className="flex items-center justify-between text-sm">
              <div className="px-4 py-2 bg-gray-100 rounded-lg font-mono">
                ${priceRange[0]}
              </div>
              <span className="text-gray-500">to</span>
              <div className="px-4 py-2 bg-gray-100 rounded-lg font-mono">
                ${priceRange[1]}
              </div>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Amenities</h3>
          <div className="space-y-3">
            {amenitiesList.map((amenity) => (
              <div key={amenity} className="flex items-center space-x-3">
                <Checkbox
                  id={`amenity-${amenity}`}
                  checked={selectedAmenities.includes(amenity)}
                  onCheckedChange={() => handleAmenityToggle(amenity)}
                />
                <label
                  htmlFor={`amenity-${amenity}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {amenity}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Property Types */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Property Type</h3>
          <div className="space-y-3">
            {propertyTypes.map((type) => (
              <div key={type} className="flex items-center space-x-3">
                <Checkbox
                  id={`type-${type}`}
                  checked={selectedPropertyTypes.includes(type)}
                  onCheckedChange={() => handlePropertyTypeToggle(type)}
                />
                <label
                  htmlFor={`type-${type}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-6 border-t">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleClearAll}
          >
            Clear all
          </Button>
          <Button
            className="flex-1 bg-coral hover:bg-coral-dark text-white"
            onClick={() => setIsOpen(false)}
          >
            Show results
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
