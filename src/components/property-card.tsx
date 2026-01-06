"use client";

import { useState } from "react";
import { Star, Heart } from "lucide-react";
import { Property } from "@/types/property";
import Image from "next/image";

interface PropertyCardProps {
  property: Property;
  onCardClick: (property: Property) => void;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
  index: number;
}

export function PropertyCard({
  property,
  onCardClick,
  onWishlistToggle,
  isWishlisted,
  index,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWishlistToggle(property.id);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <div
      onClick={() => onCardClick(property)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="cursor-pointer group animate-slide-up"
      style={{
        animationDelay: `${index * 150}ms`,
        animationFillMode: "backwards",
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3 bg-gray-100">
        <Image
          src={property.images[currentImageIndex]}
          alt={property.title}
          fill
          className={`object-cover transition-transform duration-200 ${
            isHovered ? "scale-105" : "scale-100"
          }`}
        />

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
            isWishlisted
              ? "bg-white text-sage"
              : "bg-white/80 hover:bg-white text-charcoal"
          }`}
        >
          <Heart
            className={`w-5 h-5 ${
              isWishlisted ? "fill-sage animate-heart-pulse" : ""
            }`}
          />
        </button>

        {/* Image Navigation Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1">
            {property.images.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex
                    ? "bg-white w-4"
                    : "bg-white/60"
                }`}
              />
            ))}
          </div>
        )}

        {/* Navigation Arrows */}
        {property.images.length > 1 && isHovered && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ←
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              →
            </button>
          </>
        )}

        {/* Overlay on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-white font-semibold text-sm bg-charcoal/80 px-4 py-2 rounded-full">
              View Details
            </span>
          </div>
        )}
      </div>

      {/* Property Info */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-charcoal line-clamp-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-charcoal text-charcoal" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-gray-500">
              ({property.reviewCount})
            </span>
          </div>
        </div>
        <p className="text-gray-600 text-sm line-clamp-1">{property.title}</p>
        <p className="text-gray-500 text-sm">
          {property.guests} guests · {property.bedrooms} bedrooms
        </p>
        <div className="pt-1">
          <span className="font-mono font-semibold text-charcoal">
            ${property.price}
          </span>
          <span className="text-gray-600 text-sm"> night</span>
        </div>
      </div>
    </div>
  );
}
