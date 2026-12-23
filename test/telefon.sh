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
tap 50 "${OYNA_Y:-53}" 6; shot 2-oyun
tap 50 "${TAMAM_Y:-63}" 4; shot 3-kutu-kapandi
for y in "18 25" "50 50" "82 77"; do set -- $y   # üç parçayı tahtanın altına sürükle
  adb shell input swipe $((W*$1/100)) $((H*76/100)) $((W*$2/100)) $((H*64/100)) 1500; sleep 2
done; shot 4-hamle
adb shell am force-stop $P; adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 >/dev/null; sleep 15; shot 5-yeniden
tap 50 "${OYNA_Y:-53}" 6; shot 6-devam   # yarım bölüm aynen gelmeli
adb logcat -d > ekran/log.txt
adb shell pidof $P || { echo "Uygulama kapanmış"; exit 1; }
if grep -E "FATAL EXCEPTION|ReactNativeJS: .*Error" ekran/log.txt; then exit 1; fi
