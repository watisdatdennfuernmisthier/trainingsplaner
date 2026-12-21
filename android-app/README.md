# Android-App (Capacitor)

Verpackt die Web-App als APK. Der Signaturschlüssel liegt bewusst **nicht** im Repository.
Gebaut wird mit `tools/build_apk.sh <versionCode> <versionName>`; die fertige APK hängt an den GitHub-Releases.
Neue Versionen immer mit demselben Schlüssel signieren und den versionCode erhöhen, sonst lässt sich die APK nicht über die alte installieren.
