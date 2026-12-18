---
title: DeckPress
description: Self-hosted studio for designing tabletop card games from a spreadsheet and exporting print-ready PDFs.
tags:
    - typescript
    - react
    - game-development
    - backend
    - ui-development
    - docker
type: solo
startedAt: 2026-11-20
featured: false

repo: https://github.com/TomasHutnan/deckpress

cover: ../../assets/projects/deckpress/cover.webp
gallery:
    - image: ../../assets/projects/deckpress/noir.webp
      alt: The Cards studio showing the bundled playing card deck in the Midnight Noir design variant, with sidebar controls for palette, pips and card backs.
    - image: ../../assets/projects/deckpress/data.webp
      alt: The built-in spreadsheet editor, listing card rows with their rank, suit, type group and count.
    - image: ../../assets/projects/deckpress/docs.webp
      alt: The Rules & Docs studio, with Markdown on the left and a three-column printable rulebook on the right that embeds live card thumbnails.

role: Full-Stack Engineer
shortRoleDescription: Designed and built a card game design studio, from the template engine to the PDF press.
contribution: Built it alone, from the card data model, template runtime and seeded randomization to the React studio, the rulebook directives, the Chromium PDF export with duplex imposition, per-project Git versioning and the container setup.
---

DeckPress is the tool I design my own tabletop card games in. Cards are rows in a spreadsheet: edited in the built-in data editor, imported from CSV or synced from a published Google Sheet. Each project owns its card template in plain HTML, CSS and JavaScript, which I edit in the browser with an instant preview, and a sidebar whose controls are declared in JSON. Named design variants let me try a different look without losing the old one, and a seeded random generator gives each card its own variation that stays the same until I re-roll or lock it.

Rulebooks are written in Markdown split into sections, with directives that embed live cards, rows of cards and counts taken from the data, so the rules never drift from the deck. Both cards and rulebooks export to PDF through headless Chromium on the server, with bleed, one card per page for print shops or packed sheets with crop marks, and front, back or mirrored duplex imposition.

Every game lives in its own Git repository, so saving a version is a commit and any version can be restored, pulled or pushed. The app runs as a single container, with a playing card deck, rulebook and three design variants bundled as a demo. The code is open source, and I host my own instance on my VPS behind my single sign-on.
