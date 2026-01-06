"use client";

import { useState } from "react";
import {
  Home,
  Waves,
  TreePine,
  TrendingUp,
  Mountain,
  Droplet,
  Trees,
} from "lucide-react";

interface FilterChipsProps {
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", name: "All", Icon: Home },
  { id: "beachfront", name: "Beachfront", Icon: Waves },
  { id: "cabins", name: "Cabins", Icon: TreePine },
  { id: "trending", name: "Trending", Icon: TrendingUp },
  { id: "amazing-views", name: "Amazing Views", Icon: Mountain },
  { id: "lakefront", name: "Lakefront", Icon: Droplet },
  { id: "countryside", name: "Countryside", Icon: Trees },
];

export function FilterChips({ onCategoryChange }: FilterChipsProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange(categoryId);
  };

  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex gap-4 min-w-max pb-2">
        {categories.map((category, index) => {
          const Icon = category.Icon;
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`flex flex-col items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-200 whitespace-nowrap animate-slide-up ${
                isActive
                  ? "bg-white shadow-soft border-2 border-charcoal"
                  : "bg-white shadow-soft hover:shadow-soft-lg hover:scale-102 border-2 border-transparent"
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: "backwards",
              }}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive ? "text-coral" : "text-gray-600"
                }`}
              />
              <span
                className={`text-sm font-medium ${
                  isActive ? "text-charcoal" : "text-gray-700"
                }`}
              >
                {category.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
