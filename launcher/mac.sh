#!/bin/bash
set -eu
cd "$(dirname "$0")"
app="$(mktemp -d)/ASOSH Launcher.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
cp -R web "$app/Contents/Resources/"
for arch in arm64 x86_64;do
swiftc -target "$arch-apple-macosx13.0" App.swift -o "$app/../$arch"
done
lipo -create "$app/../arm64" "$app/../x86_64" -output "$app/Contents/MacOS/Launcher"
cat >"$app/Contents/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?><plist version="1.0"><dict>
<key>CFBundleName</key><string>ASOSH Launcher</string>
<key>CFBundleIdentifier</key><string>ru.asosh2.launcher</string>
<key>CFBundleExecutable</key><string>Launcher</string>
<key>CFBundleIconFile</key><string>Launcher</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>0.1.0</string>
<key>CFBundleVersion</key><string>1</string>
<key>NSHighResolutionCapable</key><true/>
<key>LSMinimumSystemVersion</key><string>13.0</string>
<key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict>
</dict></plist>
PLIST
cp Launcher.icns "$app/Contents/Resources/"
codesign --force --sign - --options runtime "$app"
codesign --verify --strict "$app"
ditto --noextattr --norsrc -c -k --keepParent "$app" ../ASOSH-Launcher-macOS.zip
