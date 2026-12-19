# Find the Imposter App Kit
The existing Node/Socket.IO server and Render backend are unchanged.

## V1.7 Reborn
The client now opens with a splash and a simple name/create/join flow. Room setup keeps the existing categories, difficulty, custom word pairs, conversation modes, turn timers, optional modes, and championship lengths. Custom pairs are entered as separate word fields. Existing QR invitations and room-code joining remain supported.

Disconnected players keep their in-memory identity and round state and can resume with the token saved for that room in the same browser. During STOP and voting, the host can force completion after confirming the disconnected players. There is no automatic phase timeout. Forced votes treat missing votes as abstentions. Room state still disappears if the server restarts.

Text Mode retains required text descriptions and also supports the existing continuous WebRTC voice chat, microphone controls, and speaking indicators. Android microphone permissions remain handled by the existing WebView permission implementation.

## PWA
`public/index.html` now references the manifest and service worker. The service worker caches only the shell and does not cache Socket.IO, QR, ICE, health, or live game state. Once deployed, open the HTTPS URL in Android Chrome > menu > Install app / Add to Home screen. On iPhone Safari use Share > Add to Home Screen.

## Android APK
Open the `android` folder in Android Studio, sync Gradle, then Build > Build Bundle(s) / APK(s) > Build APK(s). The WebView app points to the existing Render URL and requests microphone permission for voice chat. Alternatively upload the project to GitHub, open Actions > Build Android APK > Run workflow, then download the debug APK artifact. Debug APK is for testing; Play Store publishing requires a signed release build.

Both clients use https://find-the-imposter-v2zu.onrender.com. No second server is created.
