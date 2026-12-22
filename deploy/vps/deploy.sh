#!/bin/sh
# Rolls the site to a new image tag, checks it, and rolls back if the check
# fails. Called by ci-gate.sh from GitHub Actions: deploy.sh sha-<commit>
set -eu
cd "$(dirname "$0")"

TAG=${1:?usage: deploy.sh <image-tag>}
case "$TAG" in
  sha-[0-9a-f]*) ;;
  *) echo "refusing tag '$TAG'" >&2; exit 2 ;;
esac

# The footer of the new build prints "build <first 7 chars of the commit>".
SHORT=$(printf %s "${TAG#sha-}" | cut -c1-7)
PREV=$(sed -n 's/^WEB_TAG=//p' .env 2>/dev/null || true)
set_tag() {
  if grep -q '^WEB_TAG=' .env; then sed -i "s/^WEB_TAG=.*/WEB_TAG=$1/" .env; else echo "WEB_TAG=$1" >> .env; fi
}

# Pull before touching .env: if the registry refuses, nothing has changed.
# The image is public. Pull it with an empty Docker config: the server's own
# ~/.docker/config.json holds ghcr.io credentials for other projects, and
# GHCR denies this package to them instead of falling back to anonymous.
mkdir -p .docker-anon
DOCKER_CONFIG="$PWD/.docker-anon" WEB_TAG="$TAG" docker compose pull --quiet web
set_tag "$TAG"
docker compose up -d --no-deps web

i=0
while [ $i -lt 20 ]; do
  if curl -fsS -o /dev/null http://172.17.0.1:8095/healthz \
     && curl -fsS http://172.17.0.1:8095/fr/ | grep -q "build $SHORT"; then
    echo "deployed $TAG"
    exit 0
  fi
  i=$((i + 1))
  sleep 2
done

echo "healthcheck failed for $TAG, rolling back to ${PREV:-none}" >&2
if [ -n "$PREV" ] && [ "$PREV" != "$TAG" ]; then
  set_tag "$PREV"
  docker compose up -d --no-deps web
fi
exit 1
