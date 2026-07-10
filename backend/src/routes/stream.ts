import { Router } from "express";
import path from "path";
import fs from "fs";
import { config } from "../config";
import { streamAudio } from "../services/ffmpegService";
import { qbitClient } from "../services/qbitClient";

const router = Router();
const LOCAL_LIBRARY_HASH = "local";

function resolveSafeDownloadPath(...parts: string[]) {
  const downloadsRoot = path.resolve(config.paths.downloads);
  const target = path.resolve(downloadsRoot, ...parts);

  if (target !== downloadsRoot && !target.startsWith(downloadsRoot + path.sep)) {
    return null;
  }

  return target;
}

router.get("/:hash/*", async (req, res) => {
  try {
    const hash = req.params.hash;
    const filePath = decodeURIComponent((req.params as any)[0] || "");
    let fullPath: string | null = null;

    if (hash === LOCAL_LIBRARY_HASH) {
      fullPath = resolveSafeDownloadPath(filePath);
    } else {
      const status = await qbitClient.getTorrentStatus(hash);
      if (!status) {
        return res.status(404).json({ error: "Torrent not found" });
      }

      fullPath = resolveSafeDownloadPath(status.name, filePath);
    }

    if (!fullPath || !fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      return res.status(404).json({ error: "File not found" });
    }

    const range = req.headers.range;
    streamAudio(fullPath, res, range);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Stream error" });
  }
});

export default router;
