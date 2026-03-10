#!/bin/bash
# verify_tauri_scaffold.sh
# Check if the core Tauri v2 files exist.

if [ -f "src-tauri/tauri.conf.json" ]; then
  echo "Tauri scaffold exists."
  exit 0
else
  echo "Tauri scaffold MISSING."
  exit 1
fi
