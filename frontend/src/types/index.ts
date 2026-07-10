export interface SearchResult {
  title: string;
  url: string;
  magnet: string;
  size: string;
  seeders: number;
  leechers: number;
  uploader: string;
  category: string;
}

export interface TorrentStatus {
  hash: string;
  name: string;
  state: string;
  progress: number;
  dlspeed: number;
  upspeed: number;
  num_seeds: number;
  size: number;
  completion_on: number;
  files?: TorrentFile[];
}

export interface TorrentFile {
  index: number;
  name: string;
  size: number;
  progress: number;
}

export interface TrackMetadata {
  title: string;
  artist: string;
  album: string;
  duration: number;
  format: string;
  bitrate: number;
  coverArt?: string;
}

export interface LibraryTrack {
  hash: string;
  filename: string;
  filepath: string;
  torrentName: string;
  metadata: TrackMetadata | null;
  size: number;
  streamUrl: string;
}

export type View = "search" | "library" | "downloads";
