#!/usr/bin/env python3
"""Configure the generated Capacitor Android project for a fixed release signature."""
import os
from pathlib import Path

root = Path(__file__).resolve().parents[1]
gradle = root / "android" / "app" / "build.gradle"
if not gradle.exists():
    raise SystemExit("android/app/build.gradle not found; run cap add android first")

required = ("ANDROID_KEYSTORE_PATH", "ANDROID_KEYSTORE_PASSWORD", "ANDROID_KEY_ALIAS", "ANDROID_KEY_PASSWORD")
missing = [name for name in required if not os.environ.get(name)]
if missing:
    raise SystemExit("Missing signing environment variables: " + ", ".join(missing))

text = gradle.read_text(encoding="utf-8")
text = text.replace("versionCode 1", f"versionCode {os.environ.get('ANDROID_VERSION_CODE', '6')}", 1)
text = text.replace('versionName "1.0"', f'versionName "{os.environ.get("ANDROID_VERSION_NAME", "4.1.0.6")}"', 1)

signing_block = '''    signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
'''
if "signingConfigs {" not in text:
    text = text.replace("    buildTypes {\n", signing_block + "    buildTypes {\n", 1)

if "signingConfig signingConfigs.release" not in text:
    text = text.replace("        release {\n            minifyEnabled false", "        release {\n            signingConfig signingConfigs.release\n            minifyEnabled false", 1)

gradle.write_text(text, encoding="utf-8")
print("Configured Android release signing and version", os.environ.get("ANDROID_VERSION_NAME", "4.1.0.6"))
