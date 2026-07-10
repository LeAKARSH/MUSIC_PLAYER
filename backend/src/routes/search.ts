import { Router } from "express";
import { search1337x } from "../services/torrentSearch";

const router = Router();

router.get("/", async (req, res) => {
  const q = req.query.q as string;
  if (!q || q.trim().length === 0) {
    return res.status(400).json({ error: "Query parameter 'q' is required" });
  }

  try {
    const results = await search1337x(q.trim());
    res.json({ results, query: q.trim() });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Search failed" });
  }
});

export default router;
