#!/bin/bash
# verify_tailwind.sh
# Check if tailwindcss v4 is configured.

if grep -q "tailwindcss" package.json && grep -q "@tailwindcss/vite" vite.config.ts && grep -q "@import \"tailwindcss\";" src/index.css; then
  echo "Tailwind v4 configured."
  exit 0
else
  echo "Tailwind v4 NOT CONFIGURED CORRECTLY."
  exit 1
fi
