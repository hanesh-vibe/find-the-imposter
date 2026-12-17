# Find the Imposter App Kit
The existing Node/Socket.IO server and Render backend are unchanged.

## PWA
`public/index.html` now references the manifest and service worker. The service worker caches only the shell and does not cache Socket.IO, QR, ICE, health, or live game state. Once deployed, open the HTTPS URL in Android Chrome > menu > Install app / Add to Home screen. On iPhone Safari use Share > Add to Home Screen.

## Android APK
Open the `android` folder in Android Studio, sync Gradle, then Build > Build Bundle(s) / APK(s) > Build APK(s). The WebView app points to the existing Render URL and requests microphone permission for voice chat. Alternatively upload the project to GitHub, open Actions > Build Android APK > Run workflow, then download the debug APK artifact. Debug APK is for testing; Play Store publishing requires a signed release build.

Both clients use https://find-the-imposter-v2zu.onrender.com. No second server is created.
