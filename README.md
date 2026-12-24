# Find the Imposter 1.2
Extract to a new folder. Install Node.js LTS, open CMD in the folder containing package.json, run npm install then npm start. Open http://localhost:3000. For LAN use the computer IPv4 address and port 3000 with HTTP. Keep the old version as backup.

Host selects mode, category, difficulty or custom pairs (one pair per line separated by |). Custom pairs override category and difficulty. Library contains 216 generated combinations from curated groups; difficulty is a rough heuristic, not playtested. Sound is opt-in per device. Reconnection uses a private token in sessionStorage. Offline players retain their places; the host can manually complete STOP or voting as described in V1.7 below. Rooms live in memory and disappear on restart; empty offline rooms expire after 30 minutes. No permanent database is implemented.

Public hosting: upload the extracted source to a GitHub repository, create a Node web service on Render (or import render.yaml as a Blueprint), set build command npm install and start command npm start. Use one instance and the HTTPS URL provided by the host. Hosting requires your account and may incur fees; sleeping/restarting instances lose rooms. No public deployment has been performed. Voice is inherited experimental WebRTC; HTTPS and microphone permission required, TURN may be needed. Test voice and reconnection before public use.

Smoke test: create room in three independent tabs, join, start, verify private words, submit turns, toggle STOP for all, vote, check scores, reload same tab during a round and verify identity and progress. Syntax checks only were performed in the build environment.

## V1.2.1 Live Conversation Update
Voice mode now has microphone controls in the lobby, description, voting and result phases. Enable once with permission, then mute/unmute manually. Turns and STOP do not change microphone state. The lobby test displays a local input meter; use headphones to avoid feedback. Speaking status is estimated from microphone volume. Echo cancellation, noise suppression and automatic gain control are requested from the browser. WebRTC negotiation, ICE buffering and reconnect handling have been updated. HTTPS or a trusted local origin is still required. STUN is configured; TURN is not included. Full multi-device audio testing is pending. Browser permissions and autoplay restrictions still apply. Existing scoring and word library are unchanged.

## V1.2.2 Turn Indicator Update
All players see the current player’s name in a prominent turn banner in all three description modes. The active player sees Your turn and Finish my turn (or Submit description in text mode). Other players see the current player’s name and cannot advance the turn. Voice and server logic are unchanged. Syntax checked; multi-device playtest pending.

## V1.3
Private tap-animated pictograms for built-in words (generic lightbulb for unknown custom words), room-wide floating emoji reactions with a server-enforced 900 ms per-player cooldown, and persistent per-room arrest counts. Arrest only when all non-imposters vote correctly. Arrests do not change scores. The three reveal outcomes have distinct visuals and optional tones. Records survive reconnects while the room exists, not server restarts. Voice and existing game mechanics retained. Start with npm install then npm start. Browser multiplayer/audio playtest still required.

## V1.4 Most Wanted Edition
- Prison record sorted by arrests; ties share Most Wanted.
- Avatar selection in lobby and between rounds.
- Escape streak counts consecutive imposter assignments with zero correct guesses; ordinary rounds do not reset it.
- Statistics show regular-player guess accuracy and imposter escape rate, not an overall win rate (the game has no overall win condition).
- Spectators enter the room code and select Watch as spectator. They see public turns, text descriptions, reactions and results, but cannot vote, play or listen to voice chat. Up to 50 spectators per room.
- Public hosting: upload this folder to a Git repository, connect it to a Node web service on Render using the included render.yaml (or use npm install and npm start), and share its HTTPS URL. Use a single instance; rooms and statistics are in memory. Hosting is not provisioned by this package. Voice across different networks may require a TURN relay; existing STUN configuration is retained.

## V1.5 Chaos Edition
Choose optional modes when creating a room. Double Imposter requires six players; both imposters receive the same alternate word. Each regular player votes for one suspect; either imposter is a correct guess. Each imposter receives the existing wrong-guess and escape bonuses independently; both are arrested if every regular vote is correct. Detective is a regular player with one private alignment check per round. Timed turns advance automatically (text timeout posts a notice). Championship ends after 3, 5 or 10 rounds; ties share the title. Mystery wheel selects a category each round unless custom pairs are supplied. Themes are local to each device. Enable Sound to hear synthesized soundboard effects. Soundboard cooldown is 2.5 seconds. Wanted posters are available in statistics area after arrests.

## V1.6 Online Edition

Local: npm install, npm start. Open http://localhost:3000 on the host. For QR invitations to other LAN devices, open the game on the host using its LAN IP instead of localhost. The QR is generated locally by the server; no external QR service is used.

### Public HTTPS deployment (Render)
1. Create a private GitHub repository and upload the extracted files at its root (package.json, server.js, words.js, public/, render.yaml).
2. Sign in to Render, create a Web Service from that repository, choose Node, build command `npm install`, start command `npm start`. Alternatively use the included Blueprint. Choose an available instance plan.
3. Set PUBLIC_ORIGIN to the actual HTTPS service URL (no trailing path). Deploy/redeploy. Render terminates HTTPS and supports WebSocket connections. The app listens on the platform PORT.
4. Open the public HTTPS URL on two phones on different networks. Create a room, scan its QR, join, and test voice permissions and audio in both directions.
5. If voice fails across networks, configure a TURN provider with TURN_URLS (comma-separated TURN/TURNS URLs), TURN_USERNAME and TURN_CREDENTIAL in Render environment settings, then redeploy. These credentials are delivered to browsers for WebRTC; use restricted, expiring credentials or a production token service for public use. Do not use unrestricted permanent credentials for an open public deployment.

Rooms and scores are in memory: restart, redeploy, or instance sleep may erase them. Use one instance; multi-instance scaling requires shared state and a Socket.IO adapter. HTTPS hosting is not yet deployed or verified. Free hosting availability and limits depend on provider. Existing game rules are unchanged.


## V1.6 QR/LAN invite correction
The invite URL and QR code are now generated by the server. If the host opens the game at localhost, the server resolves a private IPv4 address from the computer's network interfaces and puts that LAN address in the QR/link, retaining the six-digit room code. If the host opens the game using its LAN address, that host is preserved. On Render or another public host, set PUBLIC_ORIGIN to the public HTTPS origin if proxy headers are not configured. The QR invite only works for phones on the same local network when using a LAN address; public HTTPS hosting is required for remote players.

## V1.7 Reborn Edition
- The launch flow now has a splash screen, a simple player name lobby, separate room setup and join screens, and separate custom word inputs. Existing game modes, categories, difficulty, optional rules, timers, QR invitations, themes, and PWA support remain available.
- Text Mode supports the existing WebRTC voice chat in parallel with required text descriptions. Voice signaling remains peer-to-peer and uses the configured ICE servers.
- Players can resume their room session using the secure token stored for that room in the same browser. The server retains room data in memory only; reconnect does not survive a server restart.
- During STOP or voting, the host can confirm manual completion for disconnected players. There is no automatic timeout. Missing forced votes are abstentions: they do not count as wrong votes, do not trigger the +3 escape bonus by themselves, and do not qualify the imposter for arrest. At least one valid regular-player vote is required for the bonus; it is awarded only if no valid regular vote identifies an imposter. The rule applies to both single and double imposter rounds.
- Between rounds, the host can change settings for the next round, end the game, or manage the championship. Scores and player records remain through results and settings changes; returning to the lobby begins a fresh score/statistics set. All room data remains in memory only.

## V1.8 Wanted Edition
Includes the South Indian word-pair additions, five locally hosted soundboard effects (police siren, chicken, explosion, door opening, funny burp), a synchronized server-triggered arrest scene, host migration on disconnect, and the imposter disconnect score bonus. Room state remains in memory and is lost when the server restarts.

V1.8 also adds stable-ID human, anthropomorphic animal, and legacy emoji character selections with locally cached transparent artwork.
