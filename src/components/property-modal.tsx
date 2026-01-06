"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Property } from "@/types/property";
import { Star, X, ChevronLeft, ChevronRight, Users, Bed, Bath } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface PropertyModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyModal({ property, isOpen, onClose }: PropertyModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-0">
        {/* Image Carousel */}
        <div className="relative aspect-[16/9] bg-gray-100">
          <Image
            src={property.images[currentImageIndex]}
            alt={property.title}
            fill
            className="object-cover"
          />
          {property.images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {property.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentImageIndex
                        ? "bg-white w-6"
                        : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h2 className="text-3xl font-fraunces font-semibold text-charcoal mb-2">
                  {property.title}
                </h2>
                <p className="text-lg text-gray-600">{property.location}</p>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-charcoal text-charcoal" />
                <span className="text-lg font-semibold">{property.rating}</span>
                <span className="text-gray-600">
                  ({property.reviewCount} reviews)
                </span>
              </div>
            </div>
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>{property.guests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Bed className="w-5 h-5" />
                <span>{property.bedrooms} bedrooms</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-5 h-5" />
                <span>{property.bathrooms} bathrooms</span>
              </div>
            </div>
          </div>

          <hr className="my-6" />

          {/* Host */}
          <div className="mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={property.host.avatar} />
                <AvatarFallback>{property.host.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-lg">
                  Hosted by {property.host.name}
                </p>
                {property.host.verified && (
                  <Badge
                    variant="secondary"
                    className="bg-sage/20 text-sage-dark"
                  >
                    Verified Host
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <hr className="my-6" />

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xl font-fraunces font-semibold mb-3">
              About this place
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {property.description}
            </p>
          </div>

          <hr className="my-6" />

          {/* Amenities */}
          <div className="mb-6">
            <h3 className="text-xl font-fraunces font-semibold mb-3">
              What this place offers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                    ✓
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <hr className="my-6" />

          {/* Booking Section */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-mono font-semibold text-charcoal">
                  ${property.price}
                </span>
                <span className="text-gray-600">night</span>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-coral hover:bg-coral-dark text-white px-8"
            >
              Reserve
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
