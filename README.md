# ١٠٠ کەس چییان وت؟ — 100 Kes Chiyan Wut

A free Sorani Kurdish two-team party quiz inspired by popular-answer game shows. It uses original Kurdish wording, original branding, and its own question content.

## Play

Open the GitHub Pages site after deployment:

https://hamaa313.github.io/100-kes-chiyan-wut/

## Game flow

1. The host creates a room and shares its invite link, WhatsApp invitation, or QR code.
2. Players join on their own phones, choose a name, avatar, and team.
3. One player from each team faces off at the buzzer.
4. The winning player chooses Play or Pass from their own phone.
5. Teammates answer in turn; the host privately sees the answer key and judges spoken answers.
6. Three strikes give the opposing team one steal attempt for the whole round bank.
7. The final rounds use ×2 and ×3 scoring; the end screen shows team scores and each team's top player.

## Included

- Sorani Kurdish, right-to-left interface.
- 12 curated Sorani Kurdish categories and 120 easy family-survey questions. Each question has 5–8 distinct answers; every question's answer points total 100.
- Five rounds by default (judge-configurable from 1 to 20), face-off and answer timers, buzzer sounds, three strikes, one steal, ×2/×3 final-round scoring, and final results.
- Up to 10 players online (5 per team), four-digit room codes, team switching before the game starts, native share/copy and optional QR invite.
- No sign-up, subscriptions or premium locks. Each team is limited to five players.
- Same-device judge mode for offline play.
- Separate-phone rooms use PeerJS for signaling and WebRTC data channels for direct host/player gameplay updates. Internet is required for online rooms; same-device judge mode works offline. The signaling endpoint can be overridden with `window.ZANGOLA_PEER_OPTIONS` before the game script (default: PeerJS Cloud). A dedicated authoritative game server has not been provisioned.

## Important limitations

- Separate-phone offline play over a local Wi-Fi/hotspot network is not implemented yet; static GitHub Pages hosting does not provide a local LAN signaling server.
- This project's point values are curated game values, not results from a real public survey. Answer counts vary from 5 to 8; the judge/player board renders every answer dynamically.
- The game is an independent implementation. It does not copy the other game's proprietary code, artwork, logo or question database.
- Live multi-device testing is still required before calling this production-ready. GitHub Actions runs source, manifest, service-worker, duplicate-ID and question-bank checks on pushes and pull requests.

## Publish with GitHub Pages

1. Open repository Settings → Pages.
2. Choose Deploy from a branch.
3. Select `main` and `/(root)`.
4. Save and wait for GitHub Pages to publish.


## v122 question-bank and performance notes
- The game remains peer-to-peer: PeerJS handles room signaling, while gameplay data travels directly between the host and players over WebRTC. The public PeerJS service is not a dedicated authoritative game server.
- Player snapshots omit unused answer arrays for all non-current rounds, reducing repeated data sent to connected players.
- Duplicate join messages from an already connected peer no longer create duplicate player slots; malformed message payloads are guarded and host notices are shown to players.
- The service worker aborts a stalled navigation request after 3.5 seconds and falls back to the cached app shell. Cache cleanup remains limited to this app's own cache namespace.
- Real browser and two-device testing remains necessary for network, TURN relay, reconnect, and mobile PWA behavior.
