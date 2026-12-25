#!/usr/bin/env bash
# Bild och film via Higgsfield. Mathias 2026-12-25: Nano Banana 3 för bild, Muse Video 2 för film.
#   bash generera.sh bild <prompt.txt> <ut.png> [förlaga.png]           0,5 krediter (1:1)
#   bash generera.sh stor <prompt.txt> <ut.png> [förlaga.png]           0,75 krediter (16:9, 2K)
#   bash generera.sh film <prompt.txt> <fore.png> <efter.png> <ut.mp4>  8 krediter (8 s, 16:9, 720p)
# Kör högst två bilder samtidigt. Adressen skrivs ut, så att en bruten hämtning går att göra om gratis.
set -euo pipefail
HF="${HIGGSFIELD:-/c/Users/mathi/.local/bin/higgsfield.exe}"
[ -f "$HF" ] || { echo "Hittar inte Higgsfield-programmet: $HF"; exit 1; }
vad="${1:-}"; [ $# -ge 3 ] || { sed -n '3,5p' "$0"; exit 1; }
prompt="$(cat "$2")"
skapa() { # modell, utfil, resten av flaggorna
  local modell="$1" ut="$2"; shift 2
  local svar url
  svar="$("$HF" generate create "$modell" --prompt "$prompt" "$@" --wait --wait-timeout 9m --no-color 2>&1)" || { echo "$svar"; exit 1; }
  url="$(printf '%s\n' "$svar" | grep -oE 'https?://[^[:space:]"]+' | tail -1)"
  [ -n "$url" ] || { echo "Ingen fil kom tillbaka:"; echo "$svar"; exit 1; }
  echo "$url"
  curl -fsSL --retry 5 --retry-all-errors --retry-delay 2 -o "$ut" "$url"
  echo "Sparad: $ut"
}
ref=(); if [ "$vad" != film ] && [ -n "${4:-}" ]; then ref=(--image "$4"); fi
case "$vad" in
  bild) skapa nano_banana_3 "$3" "${ref[@]}" --aspect_ratio 1:1 --resolution 1k --output_format png ;;
  stor) skapa nano_banana_3 "$3" "${ref[@]}" --aspect_ratio 16:9 --resolution 2k --output_format png ;;
  film) [ $# -ge 5 ] || { sed -n '5p' "$0"; exit 1; }
        prompt="The first reference image is the exact first frame of the video. The second reference image is the exact last frame. Same place, same camera, same framing throughout. $prompt"
        skapa muse_video_2_0 "$5" --image "$3" --image "$4" --duration 8 --aspect_ratio 16:9 ;;
  *) sed -n '3,5p' "$0"; exit 1 ;;
esac
