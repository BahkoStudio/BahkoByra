#!/bin/sh
# Vercel ignoreCommand: exit 0 = hoppa över bygget, exit 1 = bygg.
[ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- \
  '.' \
  '../../web/app/(demo)/_mall' \
  '../../web/app/(demo)/renaror' \
  '../../web/app/(demo)/gdmaleri/_gd.js' \
  '../../web/public/renaror' \
  '../../web/app/typsnitt' \
  '../../web/app/komponenter' \
  '../../web/app/formular.js'
