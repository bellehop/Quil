"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const router = useRouter();

  // Debounce effect (300ms like Appsmith)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // In your Appsmith, this stores in globalSearchInput and navigates
      // We'll implement navigation to /products later
      console.log("Searching for:", searchTerm);
      // For now, just log it
    }
  };

  const handleReset = () => {
    setSearchTerm("");
    // In your Appsmith, this resets the input and runs fetchProducts
    console.log("Reset search");
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      {/* Container matching Appsmith design */}
      <div className="bg-[#240006] rounded-3xl p-4 border-2 border-[#cc6322]">
        <form onSubmit={handleSubmit} className="flex gap-2">
          {/* Search input */}
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Product"
            className="flex-1 bg-transparent text-white placeholder-gray-400 
                     border-none outline-none px-4 py-2 
                     focus:ring-0 focus:outline-none"
          />
          
          {/* Reset button */}
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg
                     hover:bg-gray-600 transition-colors"
          >
            Reset
          </button>
          
          {/* Search button */}
          <button
            type="submit"
            className="bg-[#ff6b35] text-white px-6 py-2 rounded-lg
                     hover:bg-orange-600 transition-colors"
          >
            Search
          </button>
        </form>
      </div>
      
      {/* Debug: Show debounced term */}
      <div className="text-sm text-gray-400 mt-2 text-center">
        {debouncedTerm && `Will search for: "${debouncedTerm}"`}
      </div>
    </div>
  );
}
