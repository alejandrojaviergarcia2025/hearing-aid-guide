# Hearing Aid Helper

A free, family-friendly website (in Spanish) that helps relatives troubleshoot and care for a ReSound Savi 3 hearing aid.

**Live site:** https://alejandrojaviergarcia2025.github.io/hearing-aid-guide/

No account, no payment, no server and no installation are needed.

## What it does

| Section | Purpose |
|---|---|
| ¿Qué pasa con el audífono? | Pick a problem and follow one step at a time. Cleaning always comes first. |
| Mira cómo se hace | Animated lessons with pause and optional voice: cleaning, wax filter, battery, putting it on |
| Pregúntale al ayudante | Chat that asks questions, tolerates misspellings and guides the family to a solution |
| ¿Cuándo se cambió? | Battery and filter log, saved only in the visitor's browser |
| Llamar a la clínica | Phone numbers and a message ready to copy |

## Project structure

```
index.html                 Page, styles, animations and interface code
js/datos.js                All content: steps, questions, topics and answers
js/ayudante.js             Chat engine (text matching and conversation)
fotos/                     Reference photos of each part
tests/ayudante.test.js     Automated conversation tests
docs/how-the-chat-works.md Technical explanation (English)
docs/como-editar.md        How to change texts (Spanish)
```

## How the chat works

The chat is **not** generative AI. It is a small rule-based assistant written in plain JavaScript that runs entirely in the browser, so it needs no API key. It only knows about this hearing aid. See [docs/how-the-chat-works.md](docs/how-the-chat-works.md).

When the same page is opened as an artifact inside Claude, the chat uses Claude instead, with the visitor's own account. If that is not available, it falls back to the built-in assistant.

## Run and test

Open `index.html` in a browser. To run the tests you need Node.js 18 or newer:

```
npm test
```

## Repositories

- `hearing-aid-helper` (private): working copy
- `hearing-aid-guide` (public): the copy that GitHub Pages serves from the `main` branch

Both hold the same files. Push changes to both. The site refreshes one or two minutes after a push to `hearing-aid-guide`.

## Privacy

- Typed messages stay on the device.
- The optional "Hablar" button uses the browser's speech recognition, which may send audio to Apple or Google.
- Fonts load from Google Fonts.
- Never add names, serial numbers or medical records to these files, because the site is public.

## Disclaimer

This is a family guide. It is not affiliated with ReSound or GN Hearing, and it does not replace a doctor or an audiologist.
