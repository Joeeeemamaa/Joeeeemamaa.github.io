---
title: Miku Companion
tagline: A Live2D desktop companion that acts out any text, with an optional AI brain.
category: web
stack: [JavaScript, Live2D, Ollama, OpenAI-compatible APIs]
repo: https://github.com/Joeeeemamaa/miku-companion
private: false
status: active
theme: miku
media:
  - src: /media/miku-act.webp
    alt: "Acting out a paragraph: each sentence gets its own feeling, face and gesture"
  - src: /media/miku-touch.webp
    alt: "Following the cursor, then head pats"
order: 4
---

A Live2D model that lives on your desktop. She breathes, blinks, follows your cursor, gets bored and falls asleep if you leave her alone.

## Acting out text

Each sentence gets a feeling, a facial expression, an arm pose and a body gesture. Plug in an AI and she acts out her own replies.

## API side

The chat works with any OpenAI-compatible API. The default is **Ollama**, running free on your own PC; LM Studio, OpenAI, OpenRouter or a custom URL also work.

## About the repo

The code is public, but the Live2D models aren't in it: they belong to their creators. The repo ships a sample picture-pack character so it runs as-is, and Live2D's Cubism Core runtime is a separate free download (see the README).
