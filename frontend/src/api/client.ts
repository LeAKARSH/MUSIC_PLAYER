const API_BASE = "/api";

export async function searchMusic(query: string) {
  const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}

export async function addTorrent(magnet: string) {
  const res = await fetch(`${API_BASE}/torrent/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ magnet }),
  });
  if (!res.ok) throw new Error("Failed to add torrent");
  return res.json();
}

export async function getTorrentStatus(hash: string) {
  const res = await fetch(`${API_BASE}/torrent/${hash}/status`);
  if (!res.ok) throw new Error("Failed to get status");
  return res.json();
}

export async function removeTorrent(hash: string) {
  const res = await fetch(`${API_BASE}/torrent/${hash}?deleteFiles=true`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to remove torrent");
  return res.json();
}

export async function getLibrary() {
  const res = await fetch(`${API_BASE}/library`);
  if (!res.ok) throw new Error("Failed to get library");
  return res.json();
}

export async function getAllTorrents() {
  const res = await fetch(`${API_BASE}/torrent/all`);
  if (!res.ok) throw new Error("Failed to get torrents");
  return res.json();
}
