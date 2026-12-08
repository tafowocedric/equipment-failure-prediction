#!/usr/bin/env bash
# Start the whole system on Linux/macOS: backend in the background, frontend in front.
cd "$(dirname "$0")"
./backend/run.sh &
BACKEND=$!
trap 'kill $BACKEND' EXIT
./frontend/run.sh
