#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/eshop-sut"
REPO="https://github.com/ttbhanh/eshop-sut.git"

if [[ -e "$DEST" ]]; then
  echo "Destination already exists: $DEST" >&2
  exit 1
fi

git clone "$REPO" "$DEST"
echo "EShop SUT cloned to $DEST"
