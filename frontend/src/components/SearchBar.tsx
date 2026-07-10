import React, { useState, useCallback } from "react";
import { usePlayerStore } from "../store/playerStore";

export default function SearchBar() {
  const [input, setInput] = useState("");
  const setSearchQuery = usePlayerStore((s) => s.setSearchQuery);
  const setView = usePlayerStore((s) => s.setView);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (input.trim()) {
        setSearchQuery(input.trim());
        setView("search");
      }
    },
    [input, setSearchQuery, setView]
  );

  return (
    <form onSubmit={handleSearch} className="mb-6">
      <div className="flex items-center gap-3 max-w-2xl">
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What do you want to listen to?"
            className="w-full bg-spotify-gray-mid text-white rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-spotify-green placeholder-spotify-gray-light"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-spotify-green hover:bg-spotify-green-light text-black rounded-full p-2 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </form>
  );
}
