#!/usr/bin/env bash
# Deploy backend-hospital to Cloud Run from the files on disk.
#
# Usage:
#   ./scripts/deploy-hospital-server.sh
#
# Submits cloudbuild-backend-hospital.yaml from the repo root so the image
# includes the sibling Gradle libraries. Target: Cloud Run service
# backend-hospital in asia-south1, GCP project oshucare.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GCP_PROJECT="${GCP_PROJECT:-oshucare}"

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

require_cmd gcloud
require_cmd git

sha="$(git -C "$ROOT_DIR" rev-parse --short HEAD)"
log "Deploying backend-hospital to Cloud Run (project ${GCP_PROJECT}, region asia-south1, sha ${sha})"
gcloud builds submit \
  --project="$GCP_PROJECT" \
  --config="$ROOT_DIR/cloudbuild-backend-hospital.yaml" \
  --substitutions="SHORT_SHA=${sha}" \
  "$ROOT_DIR"
log "Cloud deploy finished: backend-hospital."
