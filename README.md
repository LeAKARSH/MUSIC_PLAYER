# Spotify Clone Music Player

A self-hosted Spotify-style music player with a React frontend, Node/Express backend, qBittorrent integration, and direct audio streaming from your local download library.

## Features

- Spotify-inspired library, downloads, search, now-playing, queue, shuffle, repeat, seek, and volume controls
- Streams audio from completed qBittorrent downloads
- Falls back to scanning `qbit/downloads` directly, so manually added music appears in the library too
- Dockerized frontend, backend, and qBittorrent services
- Works on Windows, macOS, and Linux with Docker Desktop or Docker Engine

## Requirements

- Git
- Docker Desktop, or Docker Engine with Docker Compose
- At least one audio file if you want to test playback immediately

Supported audio formats include `.mp3`, `.flac`, `.wav`, `.aac`, `.ogg`, `.m4a`, and `.opus`.

## Quick Start

```bash
git clone <your-github-repo-url>
cd Spotify-clone
docker compose up -d --build
```

Open the app:

- App: http://localhost:3000
- Backend health: http://localhost:4000/api/health
- qBittorrent Web UI: http://localhost:8080

On Windows PowerShell you can also run:

```powershell
.\start.ps1
```

On macOS/Linux:

```bash
chmod +x start.sh
./start.sh
```

## Add Music Manually

Drop music files into:

```text
qbit/downloads
```

Then open the app, go to **Your Library**, and click **Refresh**. This is the most reliable way to confirm playback after cloning.

## Download Music Through the App

1. Open http://localhost:3000
2. Search for an artist, album, or song
3. Click **Download** on a torrent result
4. Watch progress in **Downloads**
5. Completed audio appears in **Your Library**

Torrent search depends on public tracker availability and may fail if a site blocks automated requests. You can always use the qBittorrent Web UI directly and the app will scan finished files.

## Configuration

Defaults work for most machines. To override them:

```bash
cp .env.example .env
```

Available values:

```env
TZ=UTC
PUID=1000
PGID=1000
QBIT_USERNAME=admin
QBIT_PASSWORD=adminadmin
```

The included qBittorrent config allows local Docker-network access so the backend can manage torrents reliably after a fresh clone.

## Common Commands

Start or rebuild everything:

```bash
docker compose up -d --build
```

View logs:

```bash
docker compose logs -f
```

Stop services:

```bash
docker compose down
```

Stop services and remove generated containers/volumes:

```bash
docker compose down -v
```

## Project Structure

```text
backend/           Express API, qBittorrent client, library scanner, streamer
frontend/          React/Vite/Tailwind app
qbit/config/       qBittorrent default config for clone-and-run setup
qbit/downloads/    Local music and torrent downloads, ignored by Git
docker-compose.yml Full app stack
```

## Publishing to GitHub

From this folder:

```bash
git init
git add .
git commit -m "Package Spotify clone for Docker"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

After pushing, anyone can clone the repo and run:

```bash
docker compose up -d --build
```
