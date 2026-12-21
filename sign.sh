set -eu
export LD_LIBRARY_PATH="$PWD/tools"
mkdir -p build
if [ ! -e build/key.p12 ]; then
  umask 077
  openssl rand -hex 22 >build/key.pass
  keytool -genkeypair -keystore build/key.p12 -storetype PKCS12 -storepass:file build/key.pass -alias AdPause -keyalg RSA -keysize 3072 -validity 10000 -dname 'CN=AdPause' </dev/null
fi
python3 - <<'PY'
from pathlib import Path
import shutil,zipfile
shutil.copyfile('build/base.apk','build/app-unaligned.apk')
with zipfile.ZipFile('build/app-unaligned.apk','a',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
 z.write('build/dex/classes.dex','classes.dex')
 for f in Path('tools/jni/arm64-v8a').glob('*.so'): z.write(f,'lib/arm64-v8a/'+f.name)
 z.write('LICENSE','assets/LICENSE.txt')
 z.write('NOTICE.txt','assets/NOTICE.txt')
PY
tools/zipalign -f 4 build/app-unaligned.apk build/app.apk
java -jar tools/apksigner.jar sign --ks build/key.p12 --ks-pass file:build/key.pass --out AdPause.apk build/app.apk
java -jar tools/apksigner.jar verify --verbose AdPause.apk
tools/zipalign -c 4 AdPause.apk
tools/aapt2 dump badging AdPause.apk |head -23
sha256sum AdPause.apk
