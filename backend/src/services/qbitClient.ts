import { QBittorrent } from "@ctrl/qbittorrent";
import { config } from "../config";
import { TorrentStatus, TorrentFile } from "../types";

class QbitClient {
  private client: QBittorrent;
  private loginPromise: Promise<void> | null = null;

  constructor() {
    this.client = new QBittorrent({
      baseUrl: config.qbit.url + "/",
      username: config.qbit.username,
      password: config.qbit.password,
    });
  }

  private async ensureAuth(): Promise<void> {
    if (!this.loginPromise) {
      this.loginPromise = (async () => {
        await this.client.getAppVersion();
      })();
    }
    await this.loginPromise;
  }

  async addTorrent(magnet: string): Promise<string> {
    await this.ensureAuth();
    await this.client.addMagnet(magnet);

    // Wait a moment for qBit to register the torrent, then find it
    await new Promise((r) => setTimeout(r, 2000));
    const torrents = await this.client.listTorrents({ sort: "added_on", reverse: true });
    if (torrents.length === 0) return "";
    return torrents[0].hash;
  }

  async getTorrentStatus(hash: string): Promise<TorrentStatus | null> {
    await this.ensureAuth();
    try {
      const torrents = await this.client.listTorrents({ hashes: hash });
      if (!torrents || torrents.length === 0) return null;
      const t = torrents[0];
      return {
        hash: t.hash,
        name: t.name,
        state: t.state,
        progress: t.progress,
        dlspeed: t.dlspeed,
        upspeed: t.upspeed,
        num_seeds: t.num_seeds,
        size: t.total_size,
        completion_on: t.completion_on,
      };
    } catch {
      return null;
    }
  }

  async getTorrentFiles(hash: string): Promise<TorrentFile[]> {
    await this.ensureAuth();
    const files = await this.client.torrentFiles(hash);
    return files.map((f, idx) => ({
      index: idx,
      name: f.name,
      size: f.size,
      progress: f.progress,
    }));
  }

  async getAllTorrents(): Promise<TorrentStatus[]> {
    await this.ensureAuth();
    const torrents = await this.client.listTorrents();
    return torrents.map((t) => ({
      hash: t.hash,
      name: t.name,
      state: t.state,
      progress: t.progress,
      dlspeed: t.dlspeed,
      upspeed: t.upspeed,
      num_seeds: t.num_seeds,
      size: t.total_size,
      completion_on: t.completion_on,
    }));
  }

  async removeTorrent(hash: string, deleteFiles = false): Promise<void> {
    await this.ensureAuth();
    await this.client.removeTorrent(hash, deleteFiles);
  }
}

export const qbitClient = new QbitClient();
