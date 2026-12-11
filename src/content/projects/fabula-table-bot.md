---
title: Fabula Table Bot
tagline: A Discord bot for Fabula Ultima with a GM roll panel built for voice games, rolling every player's Check from their own sheet.
category: web
stack: [TypeScript, Cloudflare Workers, D1 (SQLite), Discord Interactions, Vitest]
repo: https://github.com/Joeeeemamaa/fabula-table-bot
status: prototype
theme: jrpg
order: 6
---

Each player keeps a character sheet in the bot. In **session mode** the GM gets a private **roll panel**, made for games played over voice chat: the GM talks, then picks the check, the players and the Difficulty from menus and presses **Roll**. The bot rolls for each player from their own sheet and posts the results for the table.

```
Panel (GM only):  Awareness · Insight + Willpower
                  vs Hard (13) · for everyone (2)
                  [Roll] [Bonus −1] [Bonus +1]

Channel:          Awareness: INS + WLP vs Hard (13)
                  Aria: [d8: 8] + [d8: 5] = 13 → success
                  Bram: [d8: 3] + [d8: 5] = 8  → failure
```

## What it does

- **Sheets** three ways: built with slash commands, pasted from any sheet, or imported from my **Fabula Ultima Builder** (its `.json` file or share link). HP, MP, IP and the defenses are worked out from level, attributes and class bonuses.
- **Checks** with the game's critical successes and fumbles.
- **Trackers** for HP, MP, IP and Fabula Points, with Crisis warnings. Only the GM can change someone else's numbers.
- **GM roll panel**: eight common checks (Athletics, Awareness, Knowledge…) with their Attributes, a **custom check** popup to name any action and pick two Attributes, a menu for who rolls, the Difficulty, and bonus buttons. The panel keeps its choices between rolls.
- **Typed prompts too**: `/session roll` reads the GM's sentence with a fixed keyword table in English and French ("jump" → DEX + MIG, "collapses" → Hard), and says which word decided. I chose readable rules over AI so the GM can predict it.
- **Fights**: initiative for each player, enemies the GM adds, then turns and rounds.

## How it's built

- **Serverless.** Discord sends each slash command as a signed HTTP request to a Cloudflare Worker, so nothing needs to stay running; it fits Cloudflare's free plan.
- **D1** keeps one sheet per player per server and one session per channel.
- **Safe by default.** Every request's Ed25519 signature is checked, uploads are only fetched from Discord's CDN, and replies never ping anyone.
- **Fair dice** from `crypto.getRandomValues` with rejection sampling.
- **Shared rules.** The Check rules match the builder's engine, and the class bonuses are generated from the builder's data, keeping only names and numbers.
- **Mechanics only.** It's an unofficial fan tool: it never quotes the rulebooks.
- **30 tests** cover the rules, the keyword reading, builder imports, every command, the panel's buttons, menus and popup, and the signature check. It also ran end to end in Cloudflare's local runtime.
