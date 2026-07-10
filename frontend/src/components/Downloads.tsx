import React, { useEffect, useState } from "react";
import { getAllTorrents } from "../api/client";
import { TorrentStatus } from "../types";

export default function Downloads() {
  const [torrents, setTorrents] = useState<TorrentStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTorrents();
    const interval = setInterval(loadTorrents, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadTorrents = async () => {
    try {
      const data = await getAllTorrents();
      setTorrents(data.torrents);
    } catch (err) {
      console.error("Failed to load torrents:", err);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Downloads</h2>
      {loading && (
        <div className="flex items-center gap-2 text-spotify-gray-light">
          <div className="w-5 h-5 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
          <span>Loading downloads...</span>
        </div>
      )}
      {!loading && torrents.length === 0 && (
        <div className="text-center text-spotify-gray-light mt-20">
          <p className="text-4xl mb-4">⬇️</p>
          <p className="text-lg">No active downloads</p>
          <p className="text-sm mt-2">Search for music to start downloading</p>
        </div>
      )}
      {!loading && torrents.length > 0 && (
        <div className="space-y-2">
          {torrents.map((t) => (
            <div
              key={t.hash}
              className="bg-spotify-gray-mid rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium truncate pr-4">{t.name}</p>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    t.progress >= 1
                      ? "bg-green-900/50 text-green-400"
                      : "bg-yellow-900/50 text-yellow-400"
                  }`}
                >
                  {t.progress >= 1 ? "Complete" : "Downloading"}
                </span>
              </div>
              <div className="w-full bg-spotify-black rounded-full h-2 mb-2">
                <div
                  className="bg-spotify-green h-2 rounded-full transition-all"
                  style={{ width: `${t.progress * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-spotify-gray-light">
                <span>{Math.round(t.progress * 100)}%</span>
                {t.dlspeed > 0 && (
                  <span>{(t.dlspeed / 1024 / 1024).toFixed(1)} MB/s</span>
                )}
                <span>{t.num_seeds} seeds</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
