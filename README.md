# ١٠٠ کەس چییان وت؟ — Zangola

A Sorani Kurdish two-team party quiz with original Kurdish wording, original branding, and its own curated question content.

## Project brief

See [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) for the durable product requirements, gameplay rules, design goals, and engineering acceptance checklist.

## Play

Open the GitHub Pages site after deployment:

https://hamaa313.github.io/100-kes-chiyan-wut/

## Game flow

1. The host creates a room and shares its invite link, WhatsApp invitation, or QR code.
2. Players join on their own phones, choose a name, avatar, and team.
3. One player from each team faces off at the buzzer (زەنگۆڵە).
4. The winning player chooses Play or Pass from their own phone.
5. Teammates answer in turn; the host privately sees the answer key and judges spoken answers.
6. Three strikes give the opposing team one steal attempt for the round bank.
7. A match contains **five rounds**. The final two rounds use ×2 and ×3 scoring; the end screen shows team scores and each team's top player.

## Included

- Sorani Kurdish, right-to-left interface.
- **12 categories and 100 curated questions** in the current build.
- Fixed five-round matches; unused questions are not repeated until the available pool has been exhausted.
- Answer timers, buzzer sounds, strikes, steal, scoring and final results.
- Up to 10 players online (5 per team), five visible team slots, player-controlled team switching before the judge starts, invite code, share link, WhatsApp share and QR code.
- No sign-up, subscriptions or premium locks. Each team is limited to five players.
- Same-device judge mode for offline play.
- Separate-phone rooms use PeerJS/WebRTC signaling and currently require internet access.

## Question-data integrity

The current bank is a curated party-game bank, not the result of a real survey of 100 people. Its point values are game-balancing values, **not measured survey percentages**. The question-bank audit checks structure, duplicate questions/answers, answer counts, and point totals. It cannot prove that a prompt represents real-world public opinion.

New factual or survey-backed questions should not be presented as verified until they have a traceable source, a verification date, and an explanation of how the answers and scores were obtained. AI-generated questions must remain drafts until reviewed.

## Important limitations

- Separate-phone offline play over a local Wi-Fi/hotspot network is not implemented yet; static GitHub Pages hosting does not provide a local LAN signaling server.
- Live multi-device testing is still required before calling this production-ready.

## Quality checks

Run the automated checks locally with Node.js:

```bash
npm test
```

GitHub Actions runs the same checks on pushes and pull requests.

## Publish with GitHub Pages

1. Open repository Settings → Pages.
2. Choose Deploy from a branch.
3. Select `main` and `/(root)`.
4. Save and wait for GitHub Pages to publish.
