---
title: Capri (personal mod)
tagline: My mod of mochiiwuff's Capri desktop companion, adding a voice, moods, long-term memory and a notebook.
category: web
stack: [Electron, JavaScript, GPT-SoVITS, MCP, Node test runner]
repo: https://github.com/Joeeeemamaa/capri-desktop
private: true
basedOn:
  name: capri-desktop
  author: mochiiwuff
  url: https://github.com/mochiiwuff/capri-desktop
status: active
featured: true
theme: cyber
media:
  - src: /media/capri-demo.webp
    alt: "A demo agent session running in my fork: the action ticker, her reports and a permission call (animation by mochiiwuff)"
order: 3
---

## The original

**[Capri](https://github.com/mochiiwuff/capri-desktop) is mochiiwuff's work, not mine.** It's a desktop overlay where Capri, the Project Capricorn construct from *Cyberpunk: Edgerunners*, watches your coding agent (Claude Code, Codex or Antigravity). She narrates each action, teleports and glitches, comes to find you when the agent needs permission, and has a long animated intro. The sprite rig, the animation, the overlay window and the agent hooks are all theirs.

## What I added

My fork adds 5 commits on top: about 3,500 lines across 36 files, including 1,000 lines of tests.

- **A real voice.** A local GPT-SoVITS voice with 8 emotion presets (calm by default). The voice server starts with the app, gets a silent warm-up line, and its start-up is checked with a TCP connection and logged. Her greetings are rendered with your name.
- **Moods.** Mood tags in her replies drive her face and her voice together.
- **Persona and long-term memory.** An editable character sheet, plus a memory that digests your chats after 10 quiet minutes or 40 lines. It keeps facts about you and about her plus a running summary, merges related facts when the lists are full, and skips anything that looks like a password or key. "Remember that…" works in 5 languages, and a tray submenu lets you see, edit or forget what she remembers.
- **A notebook.** A Basic Memory MCP server that she can write to, started once with the app as a local HTTP server. The stdio start-up took about 38 s, past Claude Code's 30 s limit.
- **Screen glance.** Opt-in: she can look at your screen and react to it, and it works in fullscreen too.
- **Staying on top.** A watchdog puts her back on top every 8 s and re-arms her mouse hook every 2 min, but never while you're typing to her.
- **A help mode** panel for long answers, and a cheaper model for the memory digest.
- **Tests** for the memory, the LLM calls, vision, the reactions and the notebook.
