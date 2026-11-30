---
title: Cramagotchi
description: Learning app where students teach a cat that knows nothing, and the cat takes the exam using only what they taught it.
tags:
    - education
    - llm
    - generative-ai
    - nextjs
    - typescript
    - react
type: team
startedAt: 2026-11-28
completedAt: 2026-11-29

awards:
    - telit-hackathon-2026-ai-in-education

featured: false

repo: https://github.com/TomasHutnan/cramagotchi

cover: ../../assets/projects/cramagotchi/cover.webp
gallery:
    - video:
          - /media/projects/cramagotchi/demo.webm
          - /media/projects/cramagotchi/demo.mp4
      poster: ../../assets/projects/cramagotchi/poster.webp
      alt: "A student teaches the cat the first photosynthesis step in Slovak, including one wrong claim about fertilizer. The cat fails that check question and shows the student's own sentence, the student reteaches it, and the cat passes 3 of 3."
    - image: ../../assets/projects/cramagotchi/student-app.webp
      alt: "Four phone screens in Slovak: a new cat that knows nothing, the teaching chat with the cat's handwritten notes, a wrong check answer quoting what the student taught, and the diploma after the final exam."
    - image: ../../assets/projects/cramagotchi/teacher-overview.webp
      alt: The teacher app for a simulated class, with exam score and grade histograms and three class misconceptions to open the next lesson with.
    - image: ../../assets/projects/cramagotchi/class-mistakes.webp
      alt: What the class taught wrong, with the students' real sentences behind one misconception and the check questions that exposed it.
    - image: ../../assets/projects/cramagotchi/projector.webp
      alt: Projector mode turning a common class mistake into a multiple-choice question for the start of the lesson.

role: Advisor
shortRoleDescription: Advised on the technical and design decisions behind an AI learning app built on learning by teaching.
contribution: My main project at this hackathon was aicek, but I helped the team with technical issues and design decisions. I didn't write any of its code.

collaborators:
    - Robert Hudák
    - Dávid Kepič
---

Cramagotchi was built at TelIT Hackathon 2026 for the AI in Education challenge. Most AI tutors hand students the answer. Cramagotchi turns that around: you can't explain what you don't understand, so the student teaches a cat that knows nothing. The cat asks short, curious questions, and the student answers in their own words by typing or speaking, up to 300 characters, with pasting blocked. Each answer becomes a note in the cat's notebook, linked to the sentence the student wrote. If the student teaches something wrong, the cat writes it down wrong and never corrects them.

The cat then takes quick checks and the final exam using only its notebook. If no note covers a question, it answers "Nobody taught me that" and the language model is never called. A wrong answer shows the exact sentence the student taught, so they can see their own mistake and teach it again. The model never grades: every question has a fixed answer key and plain code computes the scores and the grade from 1 to 5. Evals against the live model checked how the student's messages are classified and that wrong claims stay wrong in the notes.

A teacher app without any AI shows the class's results, a coverage heatmap, who is at risk or forgetting, and what the class taught wrong with the students' real sentences behind each misconception. A projector mode turns a common mistake into an opening for the next lesson, and grades export to CSV for the school system. Topics are plain JSON files, and the demo covers photosynthesis for 8th grade and MQTT for a university Internet of Things course. It was built with Next.js, TypeScript, SQLite and Tailwind, mostly with Claude.
