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
  - src: /media/rb-title.webp
    alt: "The main menu: New run, The archive, How to play, Options and Credits, beside a security camera showing the Lantern Moth"
  - src: /media/rb-breach.webp
    alt: "A breach: the Hollow Guest is loose on the first floor, with its path to the exit marked and a choice of light, sound, food, an object, approaching, quiet or holding the door"
  - src: /media/rb-chamber.webp
    alt: "The test chamber: a worker tries stimuli on the Hollow Guest, which is now angry, with two of its four findings found"
---

You manage a branch hidden beneath the Ashen Reach. Each run you choose your employer: the **B.A.C.**, which contains and studies anomalies, or **Skarn Works**, a collector company that harvests them for "energy". The facility is drawn as a cutaway: a control room and a break room on top, containment floors below, an elevator shaft on the side.


## How it plays

- **Three shifts a day, for ten days.** Each shift you send staff to rooms to **Observe**, **Tend**, **Talk**, **Seal** or (collectors only) **Extract**. Then the shift plays out: staff ride the shaft down to their rooms, and each room flashes green, red or **BREACH**.
- **Every anomaly has its own rules**, taken from my [B.A.C. Compendium](/projects/bac-compendium/). Answer the Wrong Number twice and you lose that person. The Drink has to be refused out loud. Two anomalies were written for the game.
- **Test them.** Once a shift, one person goes into the test chamber to try light, sound, food, an object, coming close or silence. Some calm the anomaly, some anger it, and two of its four findings only show while it's angry. Find all four to learn its rule.
- **Breaches are played out.** A loose anomaly heads for the exit one room a turn, and you send people to calm it with what the tests taught you, or to hold a door.
- **Choose what comes in.** Every other day, three sealed files arrive with only an escort's note to go on. You take one and pick its room, and neighbours calm or upset each other.
- **People break.** When someone's Mind runs out they turn paranoid, reckless or withdrawn, or find their nerve. Staff who share shifts become friends, and take a loss hard.
- **Nothing learned is lost.** Findings go into a permanent archive kept between runs, and the main menu's cameras only show what you have on file. A run in progress is saved as you play.
- **Each side has its own story**: a briefing, a note on your desk every morning, and its own endings.

## How it's built

- **Rust, no dependencies.** The terminal version talks to the Windows console directly (`stty` on macOS/Linux) for raw keys and draws with ANSI colors.
- **One core, two screens.** The rules and screens render into one 80×25 grid of styled characters. The terminal prints it; the browser draws it on a canvas one character per cell, so symbols never shift the columns.
- **About 220 KB of WebAssembly**, with a few plain exported functions and no generated JavaScript glue. Saves go to the browser's storage, or a small file for the terminal version.
- **Saved as keys.** Every run can be replayed from its seed, so a saved run is just the seed and the keys pressed so far, played back instantly when you continue.
- **Tested and balanced.** 51 tests cover the anomaly rules, breaches, saving, every screen and every text, and a simulation plays thousands of runs to tune the difficulty.
