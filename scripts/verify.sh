#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PYTHON_BIN="${PYTHON_BIN:-python3}"
MODEL_PYTHON="$PYTHON_BIN"
ESTIMATOR_PYTHON="$PYTHON_BIN"

if [[ -x "$ROOT_DIR/services/model-api/.venv/bin/python" ]]; then
  MODEL_PYTHON="$ROOT_DIR/services/model-api/.venv/bin/python"
fi

if [[ -x "$ROOT_DIR/services/estimator-api/.venv/bin/python" ]]; then
  ESTIMATOR_PYTHON="$ROOT_DIR/services/estimator-api/.venv/bin/python"
fi

run_in() {
  local dir="$1"
  shift
  printf '\n==> (%s) %s\n' "${dir#$ROOT_DIR/}" "$*"
  (cd "$dir" && "$@")
}

run_in "$ROOT_DIR/services/model-api" "$MODEL_PYTHON" -m pytest
run_in "$ROOT_DIR/services/estimator-api" "$ESTIMATOR_PYTHON" -m pytest
if command -v java >/dev/null 2>&1 && java -version >/dev/null 2>&1; then
  run_in "$ROOT_DIR/services/market-api" ./mvnw test
else
  printf '\n==> (services/market-api) dockerized ./mvnw test\n'
  docker run --rm -v "$ROOT_DIR:/workspace" -w /workspace/services/market-api maven:3.9-eclipse-temurin-21 ./mvnw test
fi
run_in "$ROOT_DIR/apps/web" npm run typecheck
run_in "$ROOT_DIR/apps/web" npm run lint
run_in "$ROOT_DIR/apps/web" npm test -- --run
run_in "$ROOT_DIR/apps/web" npm run build

printf '\nAll automated verification commands passed.\n'
