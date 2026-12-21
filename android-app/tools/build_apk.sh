#!/bin/bash
# Baut die signierte Android-APK aus der eigenständigen Version.
# Aufruf: build_apk.sh <versionCode> <versionName>
set -e
export PATH=/home/user/node24/bin:$PATH ANDROID_HOME=/home/user/android-sdk ANDROID_SDK_ROOT=/home/user/android-sdk
VC=${1:?versionCode}; VN=${2:?versionName}
/home/user/build/build.sh >/dev/null
cd /home/user/apk
rm -rf www && cp -r /home/user/standalone www && rm -f www/sw.js
npx cap sync android >/dev/null
sed -i -E "s/versionCode [0-9]+/versionCode $VC/; s/versionName \"[^\"]*\"/versionName \"$VN\"/" android/app/build.gradle
python3 /home/user/build/android_assets.py android/app/src/main/res >/dev/null
echo "sdk.dir=$ANDROID_HOME" > android/local.properties
(cd android && ./gradlew assembleRelease --no-daemon -q 2>&1 | grep -vE "Picked up|^Note:" || true)
cp android/app/build/outputs/apk/release/app-release.apk /tmp/trainingsplaner-$VN.apk
$ANDROID_HOME/build-tools/37.0.0/apksigner verify /tmp/trainingsplaner-$VN.apk && echo "OK /tmp/trainingsplaner-$VN.apk"
