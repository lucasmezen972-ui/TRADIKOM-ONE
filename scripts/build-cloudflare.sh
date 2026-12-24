#!/bin/sh
set -eu
# Install the OpenNext binding adapter only for the duration of a Workers build.
# Keep the normal Node, migration and Vitest entry points independent of OpenNext.
adapter=src/db/worker-database.ts
backup=$(mktemp)
cp "$adapter" "$backup"
trap 'cp "$backup" "$adapter" && rm -f "$backup"' EXIT
cp scripts/worker-database.cloudflare.ts "$adapter"
corepack pnpm@11.7.0 exec opennextjs-cloudflare build
