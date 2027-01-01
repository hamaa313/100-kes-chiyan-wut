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
- 14 free categories and 112 curated questions (8 per category) in this build.
- 6–10 round match setup, answer timers, buzzer sounds, strikes, steal, scoring and final results.
- Up to 10 players online (5 per team), five visible team slots, player-controlled team switching before the judge starts, invite code, share link, WhatsApp share and QR code.
- No sign-up, subscriptions or premium locks. Each team is limited to five players.
- Same-device judge mode for offline play.
- Separate-phone rooms use PeerJS/WebRTC signaling and currently require internet access.

## Important limitations

- Separate-phone offline play over a local Wi-Fi/hotspot network is not implemented yet; static GitHub Pages hosting does not provide a local LAN signaling server.
- This project's point values are curated game values, not results from a real public survey.
- The game is an independent implementation. It does not copy the other game's proprietary code, artwork, logo or question database.
- Live multi-device testing is still required before calling this production-ready.

## Publish with GitHub Pages

1. Open repository Settings → Pages.
2. Choose Deploy from a branch.
3. Select `main` and `/(root)`.
4. Save and wait for GitHub Pages to publish.
