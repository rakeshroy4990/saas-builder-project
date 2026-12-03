#!/usr/bin/env bash
# Deploy frontend-hospital to Firebase Hosting from the files on disk.
#
# Usage:
#   ./scripts/deploy-hospital-ui.sh
#
# Builds frontend-hospital and publishes hosting to Firebase project oshucare-clinic.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend-hospital"
FIREBASE_PROJECT="${FIREBASE_PROJECT:-oshucare-clinic}"

log() {
  printf '%s\n' "$*"
}

die() {
  printf '%s\n' "$*" >&2
  exit 1
}

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || die "Missing command: $1"
}

if ! git -C "$ROOT_DIR" diff --quiet || ! git -C "$ROOT_DIR" diff --cached --quiet; then
  log "Working tree has uncommitted changes. This deploy uses the files on disk."
fi

require_cmd npm
[[ -d "$FRONTEND_DIR" ]] || die "Missing frontend directory: $FRONTEND_DIR"

log "Deploying frontend-hospital to Firebase Hosting (project ${FIREBASE_PROJECT})"
(
  cd "$FRONTEND_DIR"
  npm run build
  if command -v firebase >/dev/null 2>&1; then
    firebase deploy --only hosting --project "$FIREBASE_PROJECT"
  else
    npx -y firebase-tools@latest deploy --only hosting --project "$FIREBASE_PROJECT"
  fi
)
log "Cloud deploy finished: frontend-hospital."
