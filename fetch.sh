#!/bin/bash
set -euo pipefail
mkdir -p tools build
cd tools
get_asset() {
  if [ ! -s "$2" ]; then curl -fLsS --retry 2 "$1" -o "$2"; fi
}
maven=https://repo.maven.apache.org/maven2
get_asset https://dl.google.com/android/repository/build-tools_r35_linux.zip bt.zip
get_asset https://dl.google.com/android/repository/platform-35_r02.zip sdk.zip
get_asset "$maven/org/eclipse/jdt/ecj/3.39.0/ecj-3.39.0.jar" ecj.jar
get_asset "$maven/com/moizhassan/ffmpeg/ffmpeg-kit-16kb/6.1.1/ffmpeg-kit-16kb-6.1.1.aar" kit.aar
get_asset "$maven/com/arthenica/smart-exception-common/0.2.1/smart-exception-common-0.2.1.jar" common.jar
get_asset "$maven/com/arthenica/smart-exception-java/0.2.1/smart-exception-java-0.2.1.jar" smart.jar
sha256sum -c ../checksums.txt
unzip -oqj bt.zip '*/aapt2' '*/lib/d8.jar' '*/lib/apksigner.jar' '*/zipalign' '*/lib64/libc++.so' '*/core-lambda-stubs.jar'
unzip -oqj sdk.zip android-35/android.jar
unzip -oq kit.aar classes.jar 'jni/arm64-v8a/*'
