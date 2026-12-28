# How the chat works

```
message -> normalize -> match topics -> safety check -> conversation state -> reply
```

## 1. Normalize

Lowercase, remove accents and punctuation, and expand short forms (`q` to `que`, `bateria` to `pila`). See `CORTAS` in `js/ayudante.js`.

## 2. Match words with misspellings

Each word is compared with the keywords, from strongest to weakest:

| Check | Example | Score |
|---|---|---|
| Same word | filtro = filtro | 1 |
| Sounds the same in Spanish (b/v, s/c/z, silent h) | silva = silba | 0.95 |
| One or two letters added, missing, changed or swapped (Damerau-Levenshtein) | cmabiar = cambiar | 0.8 |
| Almost the same letters in another order (Dice coefficient) | flirtor = filtro | 0.6 |

A phrase counts only if all its words are found. The topic with the highest total wins. `extra` breaks ties and `no` blocks a topic.

## 3. Safety first

Topics marked `urgente` (swallowed battery, dome stuck in the ear, bleeding, dizziness, sudden hearing loss) win over everything and stop the guided review.

## 4. Conversation

For each step the assistant asks a question first, for example whether the hearing aid was cleaned today.

- **Yes:** skip to the next step.
- **No** or **not sure:** explain the step, show the photo and the animation, and ask if it works now.
- **No entiendo:** explain it differently.
- **Another question:** answer it, then return to the pending question.
- **No steps left:** send the family to the clinic.

`filtro` is inverted (`inv`), because "yes, it looks brown" means the step is needed.

## Limits

- It cannot answer questions outside its topics, and it says so.
- It cannot look at photos.
- It does not learn from conversations. New answers must be added to `js/datos.js`.
