#!/bin/sh
# Export index.html to a PDF using headless Google Chrome.
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="${1:-gary-saunders-resume-web.pdf}"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=10000 --print-to-pdf="$OUT" "file://$PWD/index.html" 2>/dev/null
echo "Saved $OUT"
