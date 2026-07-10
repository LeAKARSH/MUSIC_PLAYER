import React from "react";
import { usePlayerStore } from "../store/playerStore";

export default function NowPlaying() {
  const currentTrack = usePlayerStore((s) => s.currentTrack);

  if (!currentTrack) return null;

  return (
    <div className="p-4">
      <h3 className="text-lg font-bold mb-4">Now Playing</h3>
      <div className="flex flex-col items-center">
        {currentTrack.metadata?.coverArt ? (
          <img
            src={currentTrack.metadata.coverArt}
            alt=""
            className="w-full aspect-square object-cover rounded-lg shadow-xl mb-4"
          />
        ) : (
          <div className="w-full aspect-square bg-spotify-gray-mid rounded-lg flex items-center justify-center mb-4">
            <span className="text-6xl">🎵</span>
          </div>
        )}
        <h4 className="font-bold text-lg text-center">
          {currentTrack.metadata?.title || currentTrack.filename}
        </h4>
        <p className="text-spotify-gray-light text-sm">
          {currentTrack.metadata?.artist || "Unknown Artist"}
        </p>
        {currentTrack.metadata?.album && (
          <p className="text-spotify-gray-light text-xs mt-1">
            {currentTrack.metadata.album}
          </p>
        )}
        {currentTrack.metadata?.format && (
          <div className="mt-4 flex gap-2">
            <span className="bg-spotify-gray-mid text-spotify-gray-light text-xs px-2 py-1 rounded">
              {currentTrack.metadata.format.toUpperCase()}
            </span>
            {currentTrack.metadata.bitrate > 0 && (
              <span className="bg-spotify-gray-mid text-spotify-gray-light text-xs px-2 py-1 rounded">
                {Math.round(currentTrack.metadata.bitrate / 1000)}kbps
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
