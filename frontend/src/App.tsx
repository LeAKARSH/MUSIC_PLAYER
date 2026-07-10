import React from "react";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import Library from "./components/Library";
import Downloads from "./components/Downloads";
import Player from "./components/Player";
import NowPlaying from "./components/NowPlaying";
import { usePlayerStore } from "./store/playerStore";

export default function App() {
  const view = usePlayerStore((s) => s.view);
  const currentTrack = usePlayerStore((s) => s.currentTrack);

  return (
    <div className="flex flex-col h-screen bg-spotify-black">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-spotify-gray-dark rounded-lg m-2 ml-0">
          <div className="p-6">
            <SearchBar />
            {view === "search" && <SearchResults />}
            {view === "library" && <Library />}
            {view === "downloads" && <Downloads />}
          </div>
        </main>
        {currentTrack && (
          <div className="w-80 bg-spotify-gray-dark rounded-lg m-2 ml-0 overflow-y-auto">
            <NowPlaying />
          </div>
        )}
      </div>
      <Player />
    </div>
  );
}
