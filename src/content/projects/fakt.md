---
title: Fakt?
description: Free Slovak party quiz game for one phone passed around the table, or everyone on their own phone with a TV as the big screen.
tags:
    - typescript
    - game-development
    - ui-development
    - backend
    - testing
    - docker
type: solo
startedAt: 2026-11-13
featured: false

repo: https://github.com/TomasHutnan/fakt
demo: https://fakt.hutnan.dev

cover: ../../assets/projects/fakt/cover.webp
gallery:
    - image: ../../assets/projects/fakt/phones.webp
      alt: Three phones on the same ten-option card about fish in Slovak rivers. One player has two correct picks, the next has the answers drawn on the grid after a wrong pick, and a room player sees the card in the dark design.
    - image: ../../assets/projects/fakt/tv.webp
      alt: The big screen in a room, showing each option with a one-line explanation and who picked it, beside the points every player scored on the card.
    - image: ../../assets/projects/fakt/designs.webp
      alt: The home screen, an order card asking to sort Tatra peaks by height, and the end of a game with the winner and a 👍 / 😐 / 👎 rating for every card, each in a different design.

role: Game Designer & Developer
shortRoleDescription: Designed and built a party quiz game, from the rules and the question packs to the realtime rooms.
contribution: Built it alone, from the game rules and the seeded engine to the Preact screens, four switchable designs, the WebSocket room server, the question pack format with its validator, and the Playwright play tests and container image.
---

Fakt? is a quiz game for a group of friends, in Slovak, free and without accounts, ads or anything to buy. Each card asks a question and shows ten options, several of them true. The first correct pick is worth 1 point, the second 2 and every one after that 3, and you can stop and keep the points at any time, or keep going and lose them all on one wrong pick. After every turn the answer is drawn on the same grid with a one-line explanation for each option, so a wrong guess is something to laugh about. A Mix mode adds other formats: put items in order, guess a number, one of four, and "which is more?".

The group can pass one phone around, with a hand-over screen so nobody sees the previous answer, or open a room where everyone answers the same card on their own phone and a TV or laptop joins as the big screen. Every third round the player in last place picks the topic of the next card, a shared lead ends in a tie-break, and the game remarks on who fell for what. After a game, players can rate each card or report a mistake, and the feedback reaches me anonymously.

The questions are the core of the game: 45 packs with 1,275 questions, from Slovak nature, towns and history to rap, film, sport and food. They're YAML files in the repository under CC0, and players can import their own. Every question cites a source and every option has an explanation. Each pack is drafted with language models from sources, fact-checked by a second model, and every finding is checked against a source before it is merged. The rules are pure functions over seeded decks, which keeps them easy to test, and the app works offline as a PWA once loaded. Rooms run on a small Node server with only `ws` as a dependency, and they survive a restart because the server saves them on shutdown.
