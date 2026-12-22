#!/usr/bin/env bash
# Start the Sashvin Physio website.
#   ./start.sh          development mode (hot reload: edits show up instantly, no restart)
#   ./start.sh prod     production mode (builds first; restart after every change)
# Env: PORT=3000 (default)
set -euo pipefail
cd "$(dirname "$0")"

MODE="${1:-dev}"
PORT="${PORT:-3000}"
IP="$(hostname -I 2>/dev/null | awk '{print $1}')"

# First-run setup
[ -d node_modules ] || { echo "→ Installing dependencies…"; npm install; }
if [ ! -f .env ]; then
  echo "→ Creating .env with a random AUTH_SECRET"
  cp .env.example .env
  sed -i "s|replace-with-a-long-random-string|$(openssl rand -base64 32)|" .env
fi
npx prisma generate >/dev/null
npx prisma db push --skip-generate >/dev/null

# Free the port if a previous run is still using it
if command -v fuser >/dev/null 2>&1 && fuser "$PORT/tcp" >/dev/null 2>&1; then
  echo "→ Port $PORT busy, stopping the old process"
  fuser -k "$PORT/tcp" >/dev/null 2>&1 || true
  sleep 1
fi

echo
echo "  Local:   http://localhost:$PORT"
[ -n "$IP" ] && echo "  Network: http://$IP:$PORT   (other devices on your Wi-Fi/LAN)"
echo "  Admin:   /admin/login/"
echo "  Stop:    Ctrl+C"
echo

if [ "$MODE" = "dev" ]; then
  # dev mode only accepts other devices if their origin is allowed in next.config.mjs (allowedDevOrigins)
  if [ -n "$IP" ] && ! grep -q "\"$IP\"" next.config.mjs; then
    sed -i "s|allowedDevOrigins: \[.*\]|allowedDevOrigins: [\"$IP\"]|" next.config.mjs
  fi
  exec npx next dev -H 0.0.0.0 -p "$PORT"
else
  npm run build
  exec npx next start -H 0.0.0.0 -p "$PORT"
fi
