import express from "express";
import cors from "cors";
import { config } from "./config";
import searchRoutes from "./routes/search";
import torrentRoutes from "./routes/torrent";
import streamRoutes from "./routes/stream";
import libraryRoutes from "./routes/library";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/search", searchRoutes);
app.use("/api/torrent", torrentRoutes);
app.use("/api/stream", streamRoutes);
app.use("/api/library", libraryRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(config.port, () => {
  console.log(`Backend running on port ${config.port}`);
});
