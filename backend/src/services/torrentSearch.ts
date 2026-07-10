import axios from "axios";
import { SearchResult } from "../types";

export async function search1337x(query: string): Promise<SearchResult[]> {
  try {
    // We are using APIBay (The Pirate Bay's JSON API) as it doesn't have Cloudflare protection like 1337x.
    // cat=100 is Audio (101 is Music specifically, but 100 covers all audio)
    const searchUrl = `https://apibay.org/q.php?q=${encodeURIComponent(query)}&cat=100`;
    const { data } = await axios.get(searchUrl, {
      timeout: 10000,
    });

    if (!Array.isArray(data) || (data.length > 0 && data[0].id === "0")) {
      return [];
    }

    const results: SearchResult[] = data.map((item: any) => {
      // Construct the magnet link manually since the API provides the info_hash
      const trackers = [
        "udp://tracker.opentrackr.org:1337/announce",
        "udp://tracker.openbittorrent.com:6969/announce",
        "udp://tracker.datacenterlight.ch:6969/announce",
        "udp://tracker.torrent.eu.org:451/announce"
      ];
      
      let magnet = `magnet:?xt=urn:btih:${item.info_hash}&dn=${encodeURIComponent(item.name)}`;
      trackers.forEach(tr => {
        magnet += `&tr=${encodeURIComponent(tr)}`;
      });

      // APIBay returns size in bytes, convert to human readable if needed, but our UI might handle it.
      // We will provide a simple string size for compatibility.
      const sizeBytes = parseInt(item.size);
      const sizeMB = (sizeBytes / (1024 * 1024)).toFixed(2) + " MB";

      return {
        title: item.name,
        url: `https://thepiratebay.org/description.php?id=${item.id}`,
        magnet: magnet,
        size: sizeMB,
        seeders: parseInt(item.seeders) || 0,
        leechers: parseInt(item.leechers) || 0,
        uploader: item.username || "unknown",
        category: "Music",
      };
    });

    // Filter out results with 0 seeders to ensure downloadability, and take top 15
    return results.filter(r => r.seeders > 0).slice(0, 15);
  } catch (err) {
    console.error("APIBay search error:", err);
    return [];
  }
}
