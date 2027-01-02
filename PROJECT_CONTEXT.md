# Zangola — project context and acceptance criteria

This document is the durable product brief for future contributors and ChatGPT sessions. Read it before changing game behavior or question content.

## Product goal

Build a polished, dependable Sorani Kurdish two-team quiz/party game. The experience should feel like a professional live game show, work on phones, be easy to operate for the judge, and recover gracefully from errors or interrupted connections. Players should remain inside the game experience; do not send them to unrelated pages or external apps to complete a match.

## Locked gameplay requirements

- A standard match has **exactly five rounds**.
- The final two rounds use the ×2 and ×3 scoring multipliers.
- The game supports two teams. Each player enters their own player name; team names are optional.
- The judge may enter team names before the match. If a team name is left blank, allow the team to provide its own name where the lobby flow supports it; otherwise use a clear default team name.
- The judge must have one visible match timer only. Do not show a duplicate timer in the lower judge panel.
- Show the current team's three-strike indicator beside the main judge timer. Do not put strike counters beside the team scores at the bottom of the judge scoreboard.
- At the start of every new round, reset the round bank, strike state, buzzer state, and face-off readiness. Both teams must be able to compete in the new face-off.
- Use the Sorani Kurdish word **زەنگۆڵە** for the buzzer; do not replace it with the English word “buzz”.
- During face-off, the selected players' buzzer control must remain visible and usable until one player presses it. The first valid press wins; later presses must not overwrite the winner. Play a clear sound on a valid press.
- A steal round must reset the three-X indicator for the team attempting the steal. Keep steal scoring isolated so the bank can only be awarded once.
- The judge can change the current question at any time. The change-question action should be visually easy to find and highlighted yellow.
- Wrong answers, correct answers, scoring, undo, timers, face-off, steal, and round transitions must be deterministic and protected against double actions.
- Keep judge and player experiences inside the same game. Avoid unnecessary navigation or opening external apps during play.
- Same-device/offline judge mode must be reachable from the home screen. Separate-phone rooms may require internet while using the current PeerJS/WebRTC architecture.

## Language and content requirements

- Use natural Sorani Kurdish and correct Kurdish-script spelling. Do not substitute Arabic-script variants where Kurdish forms are required.
- Questions must be clear, logical, non-ambiguous, culturally appropriate, and not repetitive.
- Every answer must genuinely fit the question. Remove implausible answers, near-duplicates, and answers that belong to a different question.
- Never claim that curated points are real survey results. The current bank contains 100 questions across 12 categories; its point values are curated game-balancing values, not measured answers from 100 respondents.
- New factual questions need reliable source URLs, source titles, verification dates, and a short explanation. New survey-backed questions need actual sample, method, date, and results provenance. AI-generated content stays draft until reviewed by a human.
- Keep a clear audit trail when changing the question bank. Do not silently replace user-edited content.

## Design requirements

- Professional, cinematic game-show presentation with clear hierarchy and responsive mobile layouts.
- Large, readable timer, buzzer, score, strikes, and current-player information.
- Distinct team identities and high-contrast judge controls.
- Sound and animation should reinforce meaningful game events without blocking controls.
- Respect reduced-motion settings and avoid decorative effects that reduce readability or responsiveness.

## Engineering and reliability requirements

- Preserve the single-page game experience unless a deliberate architecture change is reviewed.
- Validate data before saving or importing questions; back up invalid stored data rather than silently discarding it.
- Persist judge-edited questions across reloads.
- Prevent duplicate question prompts and duplicate answers.
- Test local mode and online multi-device mode separately.
- Test first buzz wins, timer start/pause/expiry, face-off outcomes, three strikes, steal success/failure, bank awards, score multipliers, undo, question changes, and next-round resets.
- Handle player disconnect/reconnect without duplicating players, losing teams, or granting a second buzz.
- Do not call the game production-ready until real multi-device testing has passed.

## Current baseline (2027-01-02)

- Repository: https://github.com/hamaa313/100-kes-chiyan-wut
- Main application: `index.html` (single-page app).
- Question bank: 100 prompts across 12 categories.
- Online rooms: PeerJS/WebRTC; requires internet.
- Same-device mode: `startJudge()`.
- The current automated CI checks JavaScript syntax, question-bank structure, duplicate prompts/answers, point totals, fixed five-round configuration, and selected judge-screen invariants.
- Structural checks do not prove factual accuracy, Kurdish fluency, cultural representativeness, or genuine survey provenance.
- A full browser-based end-to-end test suite and live multi-device test are still required.

## Working agreement

Before making changes:
1. Read this file and inspect the current implementation.
2. Work on a branch; do not silently overwrite the production branch.
3. Make the smallest safe change that meets the requirement.
4. Add a regression test for every fixed bug.
5. Run CI and inspect the result before claiming success.
6. Report what changed, what was tested, what remains unverified, and the branch/PR link.
