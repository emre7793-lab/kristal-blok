#!/usr/bin/env bash
# Sanal telefonda: kur, aç, oyna, kapat-aç, ekran görüntüsü al; çökerse hata ver
set -euo pipefail
P=com.kristalblok.oyun; mkdir -p ekran
shot() { adb exec-out screencap -p > "ekran/$1.png"; }
adb install -r cikti/deneme.apk || exit 1
adb shell svc wifi disable; adb shell svc data disable   # internetsiz çalışmalı
adb logcat -c; adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 >/dev/null
sleep 25; shot 1-menu
read -r W H < <(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1 | tr x ' ')
tap() { adb shell input tap $((W * $1 / 100)) $((H * $2 / 100)); sleep "$3"; }
tap 50 "${OYNA_Y:-45}" 6; shot 2-oyun
tap 50 "${TAMAM_Y:-60}" 4; shot 3-kutu-kapandi
adb shell input swipe $((W*18/100)) $((H*80/100)) $((W*45/100)) $((H*58/100)) 1200; sleep 3; shot 4-hamle
adb shell am force-stop $P; adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 >/dev/null; sleep 15; shot 5-yeniden
adb logcat -d > ekran/log.txt
adb shell pidof $P || { echo "Uygulama kapanmış"; exit 1; }
if grep -E "FATAL EXCEPTION|ReactNativeJS: .*Error" ekran/log.txt; then exit 1; fi
