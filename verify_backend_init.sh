#!/bin/bash
# verify_backend_init.sh

if [ -f "orchestrator/package.json" ] && [ -f "orchestrator/tsconfig.json" ] && grep -q "express" orchestrator/package.json; then
  echo "Backend initialized."
  exit 0
else
  echo "Backend MISSING or MISCONFIGURED."
  exit 1
fi
