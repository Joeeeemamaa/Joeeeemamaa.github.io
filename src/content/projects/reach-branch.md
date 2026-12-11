---
title: Reach Branch
tagline: A facility-management roguelike in Rust. Run a containment branch in Veridion for ten days, in a terminal or right here in the browser.
category: games
stack: [Rust, WebAssembly, Canvas, ANSI terminal]
repo: https://github.com/Joeeeemamaa/reach-branch
play: /play/reach-branch/index.html
status: active
order: 7
media:
  - src: /media/rb-facility.webp
    alt: "Day 3, night shift: four occupied rooms with unrest bars and learned reactions, a worker talking to the Archive Cat, Exposure at 6 of 10 and one strike"
---

You manage a branch hidden beneath the Ashen Reach. Each run you choose your employer: the **B.A.C.**, which contains and studies anomalies, or **Skarn Works**, a collector company that harvests them for "energy". The facility is drawn as a cutaway: a control room and a break room on top, containment floors below, an elevator shaft on the side.


## How it plays

- **Three shifts a day, for ten days.** Each shift you send staff to rooms to **Observe**, **Tend**, **Talk**, **Seal** or (collectors only) **Extract**. Then the shift plays out: staff ride the shaft down to their rooms, and each room flashes green, red or **BREACH**.
- **Every anomaly has its own rules**, taken from my [B.A.C. Compendium](/projects/bac-compendium/). Answer the Wrong Number twice and you lose that person. The Drink has to be refused out loud. The Static Man is calm when tended and dangerous when spoken to. Two anomalies were written for the game.
- **You start blind.** A reaction stays `?` until someone tries that work or research reveals it. Observing teaches the most, and with enough research you learn the anomaly's containment rule.
- **Things go wrong.** Unrest builds up into breaches. Staff have Body and Mind and die or quit for good. Exposure, daily quotas and strikes can each end the run.

## How it's built

- **Rust, no dependencies.** The terminal version talks to the Windows console directly (`stty` on macOS/Linux) for raw keys and draws with ANSI colors.
- **One core, two screens.** The rules and screens render into one 80×25 grid of styled characters. The terminal prints it; the browser draws it on a canvas one character per cell, so symbols never shift the columns.
- **About 100 KB of WebAssembly**, with five plain exported functions and no generated JavaScript glue.
- **Seeded and tested.** Every run can be replayed from its seed, and 21 tests cover the anomaly rules, breaches, every screen and the shift animation.
