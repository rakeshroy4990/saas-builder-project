#!/usr/bin/env bash
# Deploy backend-hospital, then frontend-hospital.
#
# Usage:
#   ./scripts/deploy-hospital-cloud.sh
#
# Server runs first so the API is live before the new UI.
# Each half also has its own script:
#   ./scripts/deploy-hospital-server.sh
#   ./scripts/deploy-hospital-ui.sh

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

"$ROOT_DIR/scripts/deploy-hospital-server.sh"
"$ROOT_DIR/scripts/deploy-hospital-ui.sh"
