#!/usr/bin/env bash
set -euo pipefail

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required. Install Docker Desktop or Docker Engine first."
  exit 1
fi

if docker compose version >/dev/null 2>&1; then
  COMPOSE="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
  COMPOSE="docker-compose"
else
  echo "Docker Compose is required."
  exit 1
fi

$COMPOSE up -d --build

echo ""
echo "Spotify Clone is starting:"
echo "  App:        http://localhost:3000"
echo "  Backend:    http://localhost:4000/api/health"
echo "  qBit WebUI: http://localhost:8080"
echo ""
echo "Put existing music files in qbit/downloads and refresh Your Library."
