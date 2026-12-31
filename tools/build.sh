#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

VERSION=$(sed -n 's/^version=//p' module.prop)

mkdir -p dist

OUTPUT="dist/Tailscale-Watchdog-${VERSION}.zip"

rm -f "$OUTPUT"

zip -r "$OUTPUT" \
  module.prop \
  service.sh \
  banner.png \
  webui \
  LICENSE \
  -x '*/.DS_Store'

echo "Package created: $OUTPUT"
