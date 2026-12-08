#!/usr/bin/env bash
# Start the frontend on Linux/macOS: installs packages once, builds and serves the app.
set -e
cd "$(dirname "$0")"

[ -d node_modules ] || npm install
npm run build
echo "App: http://localhost:4173"
npm run preview
