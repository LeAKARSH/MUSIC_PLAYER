import React, { useEffect, useState } from "react";
import { usePlayerStore } from "../store/playerStore";
import { getLibrary } from "../api/client";
import { LibraryTrack } from "../types";

export default function Library() {
  const [tracks, setTracks] = useState<LibraryTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const setCurrentTrack = usePlayerStore((s) => s.setCurrentTrack);
  const setQueue = usePlayerStore((s) => s.setQueue);
  const currentTrack = usePlayerStore((s) => s.currentTrack);

  useEffect(() => {
    loadLibrary();
  }, []);

  const loadLibrary = async () => {
    setLoading(true);
    try {
      const data = await getLibrary();
      setTracks(data.library);
    } catch (err) {
      console.error("Failed to load library:", err);
    }
    setLoading(false);
  };

  const handlePlay = (track: LibraryTrack) => {
    setQueue(tracks);
    setCurrentTrack(track);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Library</h2>
      {loading && (
        <div className="flex items-center gap-2 text-spotify-gray-light">
          <div className="w-5 h-5 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
          <span>Loading library...</span>
        </div>
      )}
      {!loading && tracks.length === 0 && (
        <div className="text-center text-spotify-gray-light mt-20">
          <p className="text-4xl mb-4">📚</p>
          <p className="text-lg">Your library is empty</p>
          <p className="text-sm mt-2">Search and download music to build your library</p>
          <button
            onClick={loadLibrary}
            className="mt-4 bg-spotify-green hover:bg-spotify-green-light text-black text-sm font-bold px-6 py-2 rounded-full"
          >
            Refresh
          </button>
        </div>
      )}
      {!loading && tracks.length > 0 && (
        <>
          <button
            onClick={loadLibrary}
            className="mb-4 text-spotify-gray-light hover:text-white text-sm"
          >
            Refresh
          </button>
          <div className="space-y-1">
            {tracks.map((track, idx) => (
              <div
                key={idx}
                onClick={() => handlePlay(track)}
                className={`flex items-center gap-4 px-4 py-2 rounded-md cursor-pointer transition-colors ${
                  currentTrack?.streamUrl === track.streamUrl
                    ? "bg-white/10"
                    : "hover:bg-white/5"
                }`}
              >
                <div className="w-10 h-10 bg-spotify-gray-mid rounded flex items-center justify-center flex-shrink-0">
                  {track.metadata?.coverArt ? (
                    <img
                      src={track.metadata.coverArt}
                      alt=""
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <span className="text-lg">🎵</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {track.metadata?.title || track.filename}
                  </p>
                  <p className="text-xs text-spotify-gray-light truncate">
                    {track.metadata?.artist || "Unknown Artist"}
                    {track.metadata?.album &&
                      ` · ${track.metadata.album}`}
                  </p>
                </div>
                <span className="text-xs text-spotify-gray-light flex-shrink-0">
                  {formatSize(track.size)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function formatSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}
