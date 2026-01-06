"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DeepDiveProps {
  title: string;
  description?: string;
  children: ReactNode;
  variant?: "default" | "elevated" | "minimal";
  className?: string;
}

export function DeepDive({
  title,
  description,
  children,
  variant = "default",
  className,
}: DeepDiveProps) {
  const variantStyles = {
    default: "bg-white shadow-lg rounded-xl p-8",
    elevated: "bg-white shadow-[0_12px_40px_rgba(0,0,0,0.12)] rounded-xl p-10",
    minimal: "bg-[#FAF8F5] border border-gray-200 rounded-xl p-6",
  };

  return (
    <div
      className={cn(
        "transition-all duration-200 ease-out",
        variantStyles[variant],
        className
      )}
    >
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-[#2B2B2B] mb-2">{title}</h2>
        {description && (
          <p className="text-gray-600 text-base leading-relaxed">
            {description}
          </p>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
