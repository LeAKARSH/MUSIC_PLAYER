import { Router } from "express";
import { qbitClient } from "../services/qbitClient";

const router = Router();

router.post("/add", async (req, res) => {
  const { magnet } = req.body;
  if (!magnet) {
    return res.status(400).json({ error: "magnet link is required" });
  }

  try {
    const hash = await qbitClient.addTorrent(magnet);
    res.json({ success: true, hash });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to add torrent" });
  }
});

router.get("/:hash/status", async (req, res) => {
  try {
    const status = await qbitClient.getTorrentStatus(req.params.hash);
    if (!status) {
      return res.status(404).json({ error: "Torrent not found" });
    }

    const files = await qbitClient.getTorrentFiles(req.params.hash);
    status.files = files;

    res.json(status);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to get status" });
  }
});

router.delete("/:hash", async (req, res) => {
  const deleteFiles = req.query.deleteFiles === "true";
  try {
    await qbitClient.removeTorrent(req.params.hash, deleteFiles);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to remove torrent" });
  }
});

router.get("/all", async (req, res) => {
  try {
    const torrents = await qbitClient.getAllTorrents();
    res.json({ torrents });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to list torrents" });
  }
});

export default router;
