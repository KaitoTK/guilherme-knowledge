#!/usr/bin/env sh
set -eu
root=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec node "$root/scripts/sync-skills.mjs" "$@"
