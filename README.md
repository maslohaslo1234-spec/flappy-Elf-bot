# Flappy Elf - Slack Welcomer Bot

<img width="704" height="142" alt="image" src="https://github.com/user-attachments/assets/8d6337a7-7c97-4c9f-80e3-064be6b27772" />

## What it is?
A custom Slack welcomer bot built for Hack Club Advent Calendar (Day 4), themed around my Day 2 game (*Flappy Santa*) and Day 3 PCB project (*Flappy Santa NFC Game Card*).

## What It Does?
Whenever a new Hack Clubber joins `#maslo-north-pole`, Flappy Elf welcomes them with a custom message mentioning the user. On top of that I added three extra features:

1. **Interactive Block Kit Buttons (`app.action`)**
   - **Unwrap Gift** - randomly gives the user a festive present, including links to my Advent creations (*Flappy Santa* on itch.io and *Flappy Santa NFC Card* on GitHub).
   - **Christmas Countdown** - calculates the exact days, hours, and minutes remaining until Christmas Day in real time.
   - **Throw Snowball** - a live workshop snowball-fight counter.
2. **Automatic Emoji Reactions (`reactions:write`)**
   - Reacts to every welcome message with `:christmas_tree:` and `:sparkles:`.
3. **Secret Codewords Listener (`app.message`)**
   - Responds when someone in `#maslo-north-pole` types trigger words like `flappy`, `maslo`, or `ho ho ho`.

## Live Demo
Come say hi and test Flappy Elf in my public Slack channel:  
👉 [#maslo-north-pole](https://hackclub.slack.com/archives/C0CU07BDMGC)

## Built With
- **TypeScript** & **Node.js**
- **Slack Bolt SDK** (`@slack/bolt`) & **`@vercel/slack-bolt`**
- **Hack Club Nest** (24/7 Debian Linux container running via `systemd` service)
- **Piskel** (hand-drawn 16×16 pixel-art bot icon)


> *Note: I Followed the Hack Club Advent Day 4 tutorial and I used AI to help write and debug the TypeScript code.*
