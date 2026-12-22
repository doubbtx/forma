#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/sync-ios.py
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
xcodebuild -project ios/FORMA.xcodeproj -target FORMA -configuration Release \
  -sdk iphoneos ARCHS=arm64 ONLY_ACTIVE_ARCH=NO CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO CODE_SIGN_ENTITLEMENTS= \
  SWIFT_ACTIVE_COMPILATION_CONDITIONS=SIDELOAD \
  INFOPLIST_KEY_NSHealthShareUsageDescription= \
  CURRENT_PROJECT_VERSION="${GITHUB_RUN_NUMBER:-1}" \
  CONFIGURATION_BUILD_DIR="$work/out" OBJROOT="$work/obj" build
mkdir -p "$work/Payload"
app="$work/Payload/FORMA.app"
ditto "$work/out/FORMA.app" "$app"
plutil -lint "$app/Info.plist"
test -x "$app/FORMA"
lipo -verify_arch arm64 "$app/FORMA"
for file in index.html app.js fit.js zxing.js 0-0.jpg; do
  test -s "$app/Web/$file"
done
(cd "$work" && zip -qry FORMA.ipa Payload)
unzip -tq "$work/FORMA.ipa"
mv "$work/FORMA.ipa" FORMA.ipa
shasum -a 256 FORMA.ipa
