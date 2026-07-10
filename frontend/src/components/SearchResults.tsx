import React, { useEffect, useState } from "react";
import { usePlayerStore } from "../store/playerStore";
import { searchMusic, addTorrent, getTorrentStatus } from "../api/client";
import { SearchResult, TorrentStatus } from "../types";

export default function SearchResults() {
  const searchQuery = usePlayerStore((s) => s.searchQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [downloadStatus, setDownloadStatus] = useState<
    Record<string, TorrentStatus>
  >({});

  useEffect(() => {
    if (!searchQuery) return;
    setLoading(true);
    setError("");
    searchMusic(searchQuery)
      .then((data) => setResults(data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [searchQuery]);

  const handleDownload = async (result: SearchResult) => {
    try {
      const { hash } = await addTorrent(result.magnet);
      setDownloadStatus((prev) => ({
        ...prev,
        [hash]: {
          hash,
          name: result.title,
          state: "downloading",
          progress: 0,
          dlspeed: 0,
          upspeed: 0,
          num_seeds: 0,
          size: 0,
          completion_on: 0,
        },
      }));
      pollStatus(hash);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const pollStatus = async (hash: string) => {
    const interval = setInterval(async () => {
      try {
        const status = await getTorrentStatus(hash);
        setDownloadStatus((prev) => ({ ...prev, [hash]: status }));
        if (status.progress >= 1) {
          clearInterval(interval);
        }
      } catch {
        clearInterval(interval);
      }
    }, 2000);
  };

  if (!searchQuery) {
    return (
      <div className="text-center text-spotify-gray-light mt-20">
        <p className="text-4xl mb-4">🎵</p>
        <p className="text-lg">Search for your favorite music</p>
        <p className="text-sm mt-2">
          Type a song, artist, or album name above
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Search results for "{searchQuery}"
      </h2>

      {loading && (
        <div className="flex items-center gap-2 text-spotify-gray-light">
          <div className="w-5 h-5 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
          <span>Searching 1337x...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-3 mb-4 text-red-400 text-sm">
          {error}
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="space-y-2">
          <div className="grid grid-cols-[1fr_80px_80px_100px_100px] gap-4 px-4 py-2 text-spotify-gray-light text-xs uppercase tracking-wider border-b border-spotify-gray-mid">
            <span>Title</span>
            <span>Seeders</span>
            <span>Leechers</span>
            <span>Size</span>
            <span>Action</span>
          </div>
          {results.map((result, idx) => {
            const downloading = Object.values(downloadStatus).find(
              (s) => s.name === result.title
            );
            return (
              <div
                key={idx}
                className="grid grid-cols-[1fr_80px_80px_100px_100px] gap-4 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors items-center"
              >
                <div>
                  <p className="font-medium text-sm truncate">{result.title}</p>
                  <p className="text-xs text-spotify-gray-light">
                    {result.uploader}
                  </p>
                </div>
                <span className="text-green-400 text-sm">{result.seeders}</span>
                <span className="text-red-400 text-sm">{result.leechers}</span>
                <span className="text-spotify-gray-light text-sm">
                  {result.size}
                </span>
                <div>
                  {downloading ? (
                    <div className="w-full">
                      <div className="w-full bg-spotify-gray-mid rounded-full h-2 mb-1">
                        <div
                          className="bg-spotify-green h-2 rounded-full transition-all"
                          style={{
                            width: `${downloading.progress * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-spotify-gray-light">
                        {Math.round(downloading.progress * 100)}%
                        {downloading.dlspeed > 0 &&
                          ` · ${(downloading.dlspeed / 1024 / 1024).toFixed(
                            1
                          )} MB/s`}
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleDownload(result)}
                      disabled={!result.magnet}
                      className="bg-spotify-green hover:bg-spotify-green-light disabled:bg-spotify-gray-mid disabled:text-spotify-gray-light text-black text-xs font-bold px-4 py-2 rounded-full transition-colors"
                    >
                      {result.magnet ? "Download" : "No magnet"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!loading && results.length === 0 && searchQuery && !error && (
        <p className="text-spotify-gray-light text-center mt-10">
          No results found. Try a different search.
        </p>
      )}
    </div>
  );
}
