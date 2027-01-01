#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

VERSION=$(sed -n 's/^version=//p' module.prop)
UPDATE_URL=$(tr -d '\r' < update.url | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')

case "$UPDATE_URL" in
  http://*|https://*) ;;
  *)
    echo "update.url must contain the remote manifest URL" >&2
    exit 1
    ;;
esac

mkdir -p dist

OUTPUT="dist/Tailscale-Watchdog-${VERSION}.zip"

rm -f "$OUTPUT"

STAGE=$(mktemp -d)
trap 'rm -rf "$STAGE"' EXIT

cp module.prop service.sh banner.png LICENSE "$STAGE/"
cp -R webui "$STAGE/webui"
# Shizuku Next reads update.json from the installed module as a URL, not as the manifest.
printf '%s\n' "$UPDATE_URL" > "$STAGE/update.json"

(
  cd "$STAGE"
  zip -r "$OLDPWD/$OUTPUT" \
    module.prop \
    service.sh \
    banner.png \
    webui \
    LICENSE \
    update.json \
    -x '*/.DS_Store'
)

echo "Package created: $OUTPUT"
