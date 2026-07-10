import React from "react";
import { usePlayerStore } from "../store/playerStore";

export default function Sidebar() {
  const view = usePlayerStore((s) => s.view);
  const setView = usePlayerStore((s) => s.setView);

  const navItems = [
    { id: "search" as const, label: "Search", icon: "🔍" },
    { id: "library" as const, label: "Your Library", icon: "📚" },
    { id: "downloads" as const, label: "Downloads", icon: "⬇️" },
  ];

  return (
    <aside className="w-64 bg-spotify-black p-2 flex flex-col gap-2">
      <div className="bg-spotify-gray-mid rounded-lg p-4 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-sm">S</span>
          </div>
          <span className="font-bold text-lg">Spotify Clone</span>
        </div>
      </div>

      <nav className="bg-spotify-gray-mid rounded-lg p-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-3 transition-colors ${
              view === item.id
                ? "bg-spotify-gray-light/10 text-white"
                : "text-spotify-gray-light hover:text-white"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-semibold text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="bg-spotify-gray-mid rounded-lg p-4 flex-1">
        <p className="text-spotify-gray-light text-xs">
          Search for music via torrents. Downloads are streamed directly from
          qBittorrent.
        </p>
      </div>
    </aside>
  );
}
