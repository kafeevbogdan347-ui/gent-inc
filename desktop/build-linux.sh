#!/bin/bash
set -eu
mkdir -p pkg/{DEBIAN,usr/bin,usr/share/{applications,asosh-launcher}}
cc -O2 desktop/launcher.c -o pkg/usr/bin/asosh-launcher $(pkg-config --cflags --libs webkit2gtk-4.1)
cp -R launcher/web pkg/usr/share/asosh-launcher/
cat >pkg/DEBIAN/control <<'CTRL'
Package: asosh-launcher
Version: 0.1.0~alpha1
Architecture: amd64
Maintainer: Gent Inc. <launcher@example.invalid>
Depends: libwebkit2gtk-4.1-0 (>= 2.40), libgtk-3-0
Description: ASOSH World public alpha companion
CTRL
cat >pkg/usr/share/applications/asosh-launcher.desktop <<'DESK'
[Desktop Entry]
Name=ASOSH Launcher
Exec=/usr/bin/asosh-launcher
Icon=/usr/share/asosh-launcher/web/icon.svg
Type=Application
Categories=Game;
Terminal=false
DESK
dpkg-deb --root-owner-group --build pkg ASOSH-Launcher-amd64.deb
