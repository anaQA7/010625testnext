"use client";

import { useState } from "react";
import { Search, MapPin, Calendar, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";

interface SearchBarProps {
  onSearch: (params: {
    location: string;
    checkIn: Date | null;
    checkOut: Date | null;
    guests: number;
  }) => void;
  isSticky?: boolean;
}

export function SearchBar({ onSearch, isSticky = false }: SearchBarProps) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);

  const handleSearch = () => {
    onSearch({ location, checkIn, checkOut, guests });
  };

  return (
    <div
      className={`bg-white rounded-full shadow-soft hover:shadow-soft-lg transition-all duration-200 ${
        isSticky ? "py-2 px-4" : "py-4 px-6"
      }`}
    >
      <div className="flex items-center gap-4">
        {/* Location Input */}
        <div className="flex items-center gap-3 flex-1 border-r border-gray-200 pr-4">
          <MapPin className="w-5 h-5 text-gray-400" />
          <div className="flex-1">
            <label className="text-xs font-semibold text-gray-700 block">
              Where
            </label>
            <input
              type="text"
              placeholder="Search destinations"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full text-sm font-medium text-charcoal placeholder-gray-400 focus:outline-none"
            />
          </div>
          {location && (
            <button
              onClick={() => setLocation("")}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Check-in Date */}
        <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
          <PopoverTrigger asChild>
            <div className="flex items-center gap-3 flex-1 border-r border-gray-200 pr-4 cursor-pointer">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-gray-700 block">
                  Check in
                </label>
                <div className="text-sm font-medium text-charcoal">
                  {checkIn ? format(checkIn, "MMM d") : "Add dates"}
                </div>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <div className="flex gap-4 p-4">
              <div>
                <p className="text-sm font-semibold mb-2">Check in</p>
                <CalendarComponent
                  mode="single"
                  selected={checkIn || undefined}
                  onSelect={(date) => setCheckIn(date || null)}
                  disabled={(date) => date < new Date()}
                />
              </div>
              <div>
                <p className="text-sm font-semibold mb-2">Check out</p>
                <CalendarComponent
                  mode="single"
                  selected={checkOut || undefined}
                  onSelect={(date) => setCheckOut(date || null)}
                  disabled={(date) =>
                    date < new Date() || (checkIn ? date <= checkIn : false)
                  }
                />
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Guests */}
        <Popover open={showGuestPicker} onOpenChange={setShowGuestPicker}>
          <PopoverTrigger asChild>
            <div className="flex items-center gap-3 flex-1 cursor-pointer">
              <Users className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="text-xs font-semibold text-gray-700 block">
                  Who
                </label>
                <div className="text-sm font-medium text-charcoal">
                  {guests} {guests === 1 ? "guest" : "guests"}
                </div>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Guests</p>
                  <p className="text-sm text-gray-500">All ages welcome</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center font-mono">{guests}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.min(16, guests + 1))}
                    disabled={guests >= 16}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          className="bg-coral hover:bg-coral-dark text-white rounded-full px-6 h-12 gap-2"
        >
          <Search className="w-5 h-5" />
          {!isSticky && <span>Search</span>}
        </Button>
      </div>
    </div>
  );
}
