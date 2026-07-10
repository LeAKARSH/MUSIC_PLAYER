import fs from "fs";
import path from "path";
import ffmpeg from "fluent-ffmpeg";
import { TrackMetadata } from "../types";

export async function extractMetadata(
  filePath: string
): Promise<TrackMetadata | null> {
  return new Promise((resolve) => {
    ffmpeg.ffprobe(filePath, (err, metadata) => {
      if (err) return resolve(null);
      const format = metadata.format;
      const titleTag = format.tags?.title;
      const artistTag = format.tags?.artist;
      const albumTag = format.tags?.album;

      resolve({
        title:
          (titleTag as string) ||
          path.basename(filePath, path.extname(filePath)),
        artist: (artistTag as string) || "Unknown Artist",
        album: (albumTag as string) || "Unknown Album",
        duration: format.duration || 0,
        format: format.format_name || "unknown",
        bitrate: format.bit_rate ? parseInt(String(format.bit_rate)) : 0,
      });
    });
  });
}

export async function getLibraryFromDir(
  dirPath: string,
  _hash: string
): Promise<{ filename: string; filepath: string; size: number }[]> {
  const files: { filename: string; filepath: string; size: number }[] = [];

  if (!fs.existsSync(dirPath)) return files;

  const rootStat = fs.statSync(dirPath);
  if (rootStat.isFile()) {
    const ext = path.extname(dirPath).toLowerCase();
    if ([".mp3", ".flac", ".wav", ".aac", ".ogg", ".m4a", ".opus"].includes(ext)) {
      files.push({
        filename: path.basename(dirPath),
        filepath: "",
        size: rootStat.size,
      });
    }
    return files;
  }

  const walk = (currentDir: string) => {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (
          [".mp3", ".flac", ".wav", ".aac", ".ogg", ".m4a", ".opus"].includes(
            ext
          )
        ) {
          const stat = fs.statSync(fullPath);
          files.push({
            filename: entry.name,
            filepath: path.relative(dirPath, fullPath),
            size: stat.size,
          });
        }
      }
    }
  };

  walk(dirPath);
  return files;
}
