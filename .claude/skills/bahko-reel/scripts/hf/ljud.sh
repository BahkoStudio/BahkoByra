#!/bin/sh
# Ljudet i v2-kedjan: röstkedja + (valfritt) musik med känslobåge och mjuk duckning.
#   sh ljud.sh render.mp4 klipp2-rost.wav ut.mp4 [musik.wav T1 T2 T3 T4]
# T1..T4 = sekunder i den klippta filmen där känslan skiftar (ur edl2.json/ordankare):
#   T1 = vändningen till lösningen, T2 = där det blir tungt (kostnad, problem),
#   T3 = där det öppnar sig igen, T4 = CTA:n.
# Musiken: EN låt från EN prompt (vidIQ vidiq_generate_music, 25 krediter). Bågen görs här i mixen.
set -e
RENDER=$1; ROST=$2; UT=$3; MUSIK=$4; T1=$5; T2=$6; T3=$7; T4=$8
[ -n "$UT" ] || { echo "användning: sh ljud.sh render.mp4 rost.wav ut.mp4 [musik.wav T1 T2 T3 T4]"; exit 1; }

# 1. Röst (uppmätt 2026-09-28 på kontorsrösten): mer närvaro vid 3,2 kHz, mindre gröt vid 300 Hz,
#    mjukare s-ljud vid 7 kHz, lätt kompression. Ingen brusreducering: rummet är tyst redan.
#    Stereo först: rösten är dubbelmono och mono normaliseras 3 dB för högt i mixen.
ffmpeg -v error -y -i "$ROST" -af "pan=stereo|c0=c0|c1=c0,highpass=f=90:poles=2,equalizer=f=300:t=q:w=1.0:g=-3,equalizer=f=3200:t=q:w=0.8:g=5,equalizer=f=7000:t=q:w=1.0:g=-3,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:knee=4" -ar 48000 -c:a pcm_s24le rost-kedja.wav
I=$(ffmpeg -hide_banner -i rost-kedja.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(awk "BEGIN{print -14.5-($I)}")
# Linjär gain till -14,5 LUFS, inte loudnorm (som pumpar mellan meningarna)
ffmpeg -v error -y -i rost-kedja.wav -af "volume=${G}dB,alimiter=limit=0.8:attack=5:release=50:level=false" -ar 48000 -c:a pcm_s24le rost-klar.wav

if [ -z "$MUSIK" ]; then
  ffmpeg -v error -y -i "$RENDER" -i rost-klar.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$UT"
  echo "skrev $UT (utan musik)"; exit 0
fi

# 2. Musikens båge (alla fyra tider krävs): dämpad och instängd före T1, full mellan T1 och T2,
#    mörk (lågpass 900 Hz) mellan T2 och T3, full igen efter T3 och +2 dB från CTA:n.
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$RENDER")
MI=$(ffmpeg -hide_banner -i "$MUSIK" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
MG=$(awk "BEGIN{print -20-($MI)}")
ffmpeg -v error -y -i "$MUSIK" -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=${MG}dB,asplit=3[x][y][z];\
[x]lowpass=f=2000:poles=2,volume='clip(($T1+0.3-t)/0.6,0,1)':eval=frame[A];\
[y]lowpass=f=900:poles=2,volume=-2dB,volume='clip(min((t-($T2-0.3))/0.6,($T3+0.3-t)/0.6),0,1)':eval=frame[B];\
[z]volume='(clip((t-($T1-0.3))/0.6,0,1)*clip(($T2+0.3-t)/0.6,0,1)+clip((t-($T3-0.3))/0.6,0,1))*(1+0.259*clip((t-$T4)/0.3,0,1))':eval=frame[C];\
[A][B][C]amix=inputs=3:normalize=0,afade=t=in:d=0.05,afade=t=out:st=$(awk "BEGIN{print $DUR-2.2}"):d=2.2,atrim=end=$DUR[ut]" \
  -map "[ut]" -ar 48000 -c:a pcm_s24le musikbadd.wav

# 3. Mix: bädden ~12 LU under rösten, mjuk sidechain (attack 80, release 1200) så att bädden inte
#    pumpar i varje ordpaus, och ett hack vid 3 kHz där rösten bor. Justera MUSIK_DB i steg om 1 dB.
ffmpeg -v error -y -i "$RENDER" -i rost-klar.wav -i musikbadd.wav -filter_complex "\
[1:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[rost][nyckel];\
[2:a]aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=100,equalizer=f=3000:t=q:w=1.2:g=-4,volume=${MUSIK_DB:--1}dB[m];\
[m][nyckel]sidechaincompress=threshold=0.063:ratio=2.5:attack=80:release=1200:knee=6[mduck];\
[rost][mduck]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.89:level=false,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$UT"
ffmpeg -hide_banner -i "$UT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
echo "skrev $UT (med musik, MUSIK_DB=${MUSIK_DB:--1}). Mål: I -14 ±0,5 LUFS, peak under -1 dBFS."
