---
title: Dragon Flight
tagline: Low-poly dragon-riding and survival game where the feel of flight comes first.
category: games
stack: [Godot 4.5, GDScript, GDShader, Blender]
repo: https://github.com/Joeeeemamaa/dragon-flight
private: true
status: active
featured: true
theme: map
media:
  - src: /media/df-dive.webp
    alt: "Diving: from a natural glide into a full tuck, then the dragon pulls out on its own"
  - src: /media/df-loop.webp
    alt: "A loop on Expert, where you fly every part yourself"
  - src: /media/df-skip.webp
    alt: "Water skip: touch the sea shallow and fast, bounce off and keep the speed"
  - src: /media/df-landing.webp
    alt: "Flare landing: brake and pitch up just before the ledge"
order: 1
---

A dragon flight and survival game built in Godot 4, in a PS1-to-3DS low-poly style.

## What makes it interesting

- **Flight model first.** The HUD is minimal: you read the wind from the dragon itself (tail, wing membranes) instead of from an arrow.
- **Trust system instead of difficulty.** Beginner lets the dragon do most of the work, Normal shares control, Expert gives you every part. You can switch mid-flight.
- **Seeded world.** Islands, sea stacks, floating islands and caves, with wind, thermals, ridge lift and storms.
- **Partner dragons** with their own breeds, abilities and temperaments. Combat runs through the flight model, with no health bar.
- **Headless regression tests** check the trust levels, tuning targets and a full-game smoke run after every gameplay change.

## Art

Every character is box-modelled from one cube as a single mesh, so it's easy to rig. Geometry goes into the silhouette, detail goes into the texture, and a DS-style outline shader finishes it.
