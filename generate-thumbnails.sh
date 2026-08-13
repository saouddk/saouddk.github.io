#!/usr/bin/env bash
# Generates static list thumbnails from post covers.
# Re-run after adding a post with a new cover.
set -u

SRC="assets/img"
OUT="assets/img/thumbs"
mkdir -p "$OUT"

# 2x the 200x125 slot the list renders them in.
BOX="400x250>"

total_before=0
total_after=0

printf "%-32s %9s %9s\n" COVER SOURCE THUMB

for cover in $(grep -h '^cover_url: .' _posts/*.markdown | sed 's/cover_url: *//' | sort -u); do
  [ -f "$SRC/$cover" ] || { echo "  missing source: $cover"; continue; }
  base="${cover%.*}"
  out="$OUT/$base.jpg"

  # [0] takes the first frame of an animated GIF. Transparency is flattened onto
  # white so dark line art stays readable against the dark list background.
  magick "$SRC/$cover[0]" -background white -alpha remove -alpha off \
    -resize "$BOX" -strip -interlace Plane -quality 80 "$out"

  b=$(stat -f%z "$SRC/$cover")
  a=$(stat -f%z "$out")
  total_before=$((total_before + b))
  total_after=$((total_after + a))
  printf "%-32s %8sK %8sK\n" "$cover" "$((b/1024))" "$((a/1024))"
done

echo
echo "list payload: $((total_before/1024))K -> $((total_after/1024))K"
