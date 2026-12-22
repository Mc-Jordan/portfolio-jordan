#!/bin/sh
# Forced command for the CI deploy key (see authorized_keys line in
# deploy/README.md). The key can only do two things:
#   deploy sha-<commit>   roll out that image
#   trace                 replace live/trace.json with the JSON on stdin
set -eu
cd "$(dirname "$0")"

set -f  # no glob expansion of the client command
set -- ${SSH_ORIGINAL_COMMAND:-}
case "${1:-}" in
  deploy)
    exec ./deploy.sh "${2:-}"
    ;;
  trace)
    tmp=$(mktemp live/.trace.XXXXXX)
    head -c 200000 > "$tmp"
    if jq -e '.sha and .spans' "$tmp" > /dev/null; then
      chmod 644 "$tmp"
      mv "$tmp" live/trace.json
    else
      rm -f "$tmp"
      echo "invalid trace" >&2
      exit 1
    fi
    ;;
  *)
    echo "command not allowed" >&2
    exit 2
    ;;
esac
