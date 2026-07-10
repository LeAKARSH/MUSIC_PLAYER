$ErrorActionPreference = "Stop"

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
  Write-Error "Docker is required. Install Docker Desktop first."
}

$composeWorks = $false
try {
  docker compose version | Out-Null
  $composeWorks = $true
} catch {
  $composeWorks = $false
}

if (-not $composeWorks) {
  Write-Error "Docker Compose is required. Install or update Docker Desktop."
}

docker compose up -d --build

Write-Host ""
Write-Host "Spotify Clone is starting:"
Write-Host "  App:        http://localhost:3000"
Write-Host "  Backend:    http://localhost:4000/api/health"
Write-Host "  qBit WebUI: http://localhost:8080"
Write-Host ""
Write-Host "Put existing music files in qbit/downloads and refresh Your Library."
