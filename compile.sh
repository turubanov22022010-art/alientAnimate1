set -eu
export LD_LIBRARY_PATH="$PWD/tools"
mkdir -p build/ids build/classes build/dex
tools/aapt2 compile --dir res -o build/res.zip
tools/aapt2 link -I tools/android.jar --manifest AndroidManifest.xml --java build/ids -o build/base.apk build/res.zip
java -jar tools/ecj.jar -8 -bootclasspath tools/android.jar:tools/core-lambda-stubs.jar -proc:none -d build/classes -cp 'tools/classes.jar:tools/common.jar:tools/smart.jar' build/ids/ru/adpause/R.java src/ru/adpause/*.java
java -Xmx768m -cp tools/d8.jar com.android.tools.r8.D8 --min-api 29 --lib tools/android.jar --output build/dex tools/classes.jar tools/common.jar tools/smart.jar build/classes/ru/adpause/*.class
