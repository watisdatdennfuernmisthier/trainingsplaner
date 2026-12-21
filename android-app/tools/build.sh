#!/bin/bash
# Baut die eigenständige, offline-fähige Version aus /home/user/app nach /home/user/standalone
set -e
SRC=/home/user/app; OUT=/home/user/standalone
rm -rf "$OUT"; mkdir -p "$OUT/vendor" "$OUT/fonts" "$OUT/icons"
cp -r "$SRC/img" "$SRC/app.js" "$SRC/data.js" "$OUT/"
cp /tmp/npm/package/Sortable.min.js "$OUT/vendor/"
[ -f /tmp/font/archivo-latin.woff2 ] || curl -s -o /tmp/font/archivo-latin.woff2 https://fonts.gstatic.com/s/archivo/v25/k3kPo8UDI-1M0wlSV9XAw6lQkqWY8Q82sLydOxI.woff2
cp /tmp/font/archivo-latin.woff2 "$OUT/fonts/"
python3 /home/user/build/make.py "$SRC" "$OUT"
