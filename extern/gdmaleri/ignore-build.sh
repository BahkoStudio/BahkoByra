#!/bin/sh
# Vercel ignoreCommand: exit 0 = hoppa över bygget, exit 1 = bygg.
# Jämför med senaste lyckade bygget, inte med HEAD^ (2026-12-22): när Vercels dygnstak stoppade #395 hoppades
# ändringarna annars över i alla senare byggen. Samma upplägg som extern/bromma/ignore-build.sh.
[ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- \
  '.' \
  '../../web/app/(demo)/_mall' \
  '../../web/app/(demo)/gdmaleri' \
  '../../web/public/gdmaleri' \
  '../../web/app/typsnitt' \
  '../../web/app/komponenter/DemoFormular.js' \
  '../../web/app/formular.js'
