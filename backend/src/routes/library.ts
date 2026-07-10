import { Router } from "express";
import path from "path";
import fs from "fs";
import { config } from "../config";
import { qbitClient } from "../services/qbitClient";
import { TorrentStatus } from "../types";
import {
  extractMetadata,
  getLibraryFromDir,
} from "../services/metadataService";

const router = Router();
const LOCAL_LIBRARY_HASH = "local";

function encodeStreamPath(filePath: string) {
  return filePath.split(path.sep).map(encodeURIComponent).join("/");
}

async function buildLibraryFromFilesystem() {
  const files = await getLibraryFromDir(config.paths.downloads, LOCAL_LIBRARY_HASH);
  const library: any[] = [];

  for (const file of files) {
    const relativePath = file.filepath || file.filename;
    const fullPath = path.join(config.paths.downloads, relativePath);
    const metadata = await extractMetadata(fullPath);
    const parentDir = path.dirname(relativePath);

    library.push({
      hash: LOCAL_LIBRARY_HASH,
      filename: file.filename,
      filepath: relativePath,
      torrentName: parentDir === "." ? "Local music" : parentDir,
      metadata,
      size: file.size,
      streamUrl: `/api/stream/${LOCAL_LIBRARY_HASH}/${encodeStreamPath(relativePath)}`,
    });
  }

  return library;
}

router.get("/", async (_req, res) => {
  try {
    let torrents: TorrentStatus[] = [];
    try {
      torrents = await qbitClient.getAllTorrents();
    } catch {
      const library = await buildLibraryFromFilesystem();
      return res.json({ library, source: "filesystem" });
    }

    const completed = torrents.filter(
      (t) => t.progress === 1 || t.state === "uploading" || t.state === "stalledUP"
    );

    const library: any[] = [];
    for (const torrent of completed) {
      const torrentDir = path.join(config.paths.downloads, torrent.name);
      if (!fs.existsSync(torrentDir)) continue;

      const files = await getLibraryFromDir(torrentDir, torrent.hash);
      for (const file of files) {
        const relativePath = file.filepath || file.filename;
        const fullPath = path.join(torrentDir, relativePath);
        const metadata = await extractMetadata(fullPath);
        library.push({
          hash: torrent.hash,
          filename: file.filename,
          filepath: relativePath,
          torrentName: torrent.name,
          metadata,
          size: file.size,
          streamUrl: `/api/stream/${torrent.hash}/${encodeStreamPath(relativePath)}`,
        });
      }
    }

    if (library.length === 0) {
      const filesystemLibrary = await buildLibraryFromFilesystem();
      return res.json({ library: filesystemLibrary, source: "filesystem" });
    }

    res.json({ library, source: "qbit" });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to build library" });
  }
});

export default router;
