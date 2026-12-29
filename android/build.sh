#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
SDK=${SDK:-../sdk}
JAR=${JAR:-$SDK/android-35/android.jar}
BT=${BT:-$SDK/android-15}
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir "$WORK/classes"
if [ -f "$SDK/ecj.jar" ]; then
 java -jar "$SDK/ecj.jar" -proc:none -1.8 -nowarn -classpath "$JAR" -d "$WORK/classes" android/MainActivity.java
else
 javac -source 8 -target 8 -cp "$JAR" -d "$WORK/classes" android/MainActivity.java
fi
"$BT/d8" --min-api 26 --lib "$JAR" --output "$WORK" $(find "$WORK/classes" -name '*.class')
"$BT/aapt" package -f -M android/AndroidManifest.xml -I "$JAR" -S android/res -F "$WORK/base.apk"
mkdir "$WORK/assets"; cp -r www/. "$WORK/assets/"
(cd "$WORK"; zip -qr base.apk assets)
(cd "$WORK";zip -q base.apk classes.dex)
"$BT/zipalign" -f 4 "$WORK/base.apk" "$WORK/app.apk"
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass env:KEYPASS --out Axiom-Android.apk "$WORK/app.apk"
"$BT/apksigner" verify --verbose Axiom-Android.apk
