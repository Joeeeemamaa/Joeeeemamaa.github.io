---
title: Fabula Table Bot
tagline: A Discord bot for Fabula Ultima where the GM describes a moment and the bot rolls the right Check for every player.
category: web
stack: [TypeScript, Cloudflare Workers, D1 (SQLite), Discord Interactions, Vitest]
repo: https://github.com/Joeeeemamaa/fabula-table-bot
status: prototype
theme: jrpg
order: 6
---

Each player keeps a character sheet in the bot. In **session mode** the GM writes what happens, and the bot reads the words, picks the Check and rolls it for every player from their own sheet.

```
GM:   /session roll prompt:"The bridge collapses, jump for the ledge!"

Bot:  DEX + MIG vs Hard (13)
      Aria: [d10: 9] + [d6: 4] = 13 → success
      Bram: [d6: 2] + [d10: 7] = 9  → failure
      Dexterity + Might: "jump" → athletics. Difficulty from "collapses".
```

## What it does

- **Sheets** three ways: built with slash commands, pasted from any sheet, or imported from my **Fabula Ultima Builder** (its `.json` file or share link). HP, MP, IP and the defenses are worked out from level, attributes and class bonuses.
- **Checks** with the game's critical successes and fumbles.
- **Trackers** for HP, MP, IP and Fabula Points, with Crisis warnings. Only the GM can change someone else's numbers.
- **Session mode**: a fixed keyword table, in English and French, picks the attributes and the difficulty. It always says which word decided, and the GM can override it. I chose readable rules over AI so the GM can predict it.
- **Fights**: initiative for each player, enemies the GM adds, then turns and rounds.

## How it's built

- **Serverless.** Discord sends each slash command as a signed HTTP request to a Cloudflare Worker, so nothing needs to stay running; it fits Cloudflare's free plan.
- **D1** keeps one sheet per player per server and one session per channel.
- **Safe by default.** Every request's Ed25519 signature is checked, uploads are only fetched from Discord's CDN, and replies never ping anyone.
- **Fair dice** from `crypto.getRandomValues` with rejection sampling.
- **Shared rules.** The Check rules match the builder's engine, and the class bonuses are generated from the builder's data, keeping only names and numbers.
- **Mechanics only.** It's an unofficial fan tool: it never quotes the rulebooks.
- **24 tests** cover the rules, the keyword reading, builder imports, every command and the signature check. It also ran end to end in Cloudflare's local runtime.
