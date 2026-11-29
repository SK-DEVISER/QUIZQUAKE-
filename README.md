# Quizquake

Quizquake is a responsive, client-side interactive quiz arcade featuring **15 knowledge categories** and **225 multiple-choice questions** (15 per category), built with semantic HTML, CSS, and vanilla JavaScript. It runs completely locally without accounts, API keys, build steps, or a backend server.

## Features

- **15 Arenas (225 Questions Total):**
  1. C++ Programming
  2. Human Psychology
  3. World History
  4. Astrophysics & Space
  5. Economics & Finance
  6. Human Biology & Anatomy
  7. Chemistry
  8. Physics
  9. World Geography
  10. Data Structures & Algorithms
  11. Philosophy & Ethics
  12. Environmental Science
  13. Literature & Linguistics
  14. General Knowledge & Logic
  15. Computer Science Fundamentals
- **Flexible Round Setup:** Choose **5, 10, or 15** questions and either **Timed Mode** (selectable **10s, 15s, 20s, 30s, or 45s** per question) or **Relaxed Mode** (unlimited time).
- **Session Randomization:** Questions and A–D answer options shuffle cleanly for every round while preserving answer-key accuracy.
- **Instant Feedback & Explanations:** Shows immediate correct/incorrect feedback, identifies the correct option, locks the selected answer against reselection, and lets you revisit earlier questions cleanly with `Previous`/`Next`.
- **Exit & Restart Protection:** Asks for confirmation before leaving or restarting an active quiz.
- **Results & Full Review:** Displays an animated score ring, points earned, percentage, encouraging feedback, celebratory animation, personal best tracking, and a full question-by-question review.
- **Accessible & Motion-Aware:** Keyboard navigation (`Tab`, `Enter`/`Space`, `1–4` / `A–D` choice shortcuts, `Escape` in modals), focus trapping in dialogs, `aria-live` announcements, and `prefers-reduced-motion` support.

## Project Structure

```text
quizquake/
├── index.html          # Semantic screens (Intro, Categories, Setup, Quiz, Results) & modals
├── styles.css          # Vivid charcoal/cream/orange/lime/cyan/coral 3D styling & responsive rules
├── data/
│   └── questions.js    # Separate 15-category, 225-question data bank
├── js/
│   └── app.js          # Quiz state machine, timer, scoring, shuffling, and DOM controller
└── README.md           # Documentation and editing guide
```

## How to Run Locally

Because Quizquake uses plain static files without ES-module CORS restrictions, you can run it either directly in a browser or via any local static server:

1. **Direct Browser Open (Fastest):**
   - Open `index.html` directly in Microsoft Edge, Google Chrome, Firefox, or Safari.
2. **Optional Local Static Server (e.g., if Node.js or Python is installed):**
   - With Python: `python -m http.server 8080` then visit `http://localhost:8080`
   - With Node.js: `npx serve .`

## How to Play

1. Click **Start Quiz** on the intro screen (or **How to Play** to view rules).
2. Select one of the **15 category cards**.
3. Pick **5, 10, or 15 questions**, choose **Timed** (with your preferred **10s–45s** limit per question) or **Relaxed** mode, then click **Start Quiz**.
4. Select option **A–D** (or press keys `1`–`4` / `A`–`D`) to lock in your choice and view the explanation.
5. Use **Previous**, **Next** / **Continue**, and **Finish Quiz** on the last question to inspect your score and review all answers.

## Browser Storage

Quizquake optionally stores your **personal best score per category** in `window.localStorage` under the key `quizquake_best_scores_v1`. No personal information, analytics, or external requests are used, and you can clear saved best scores anytime via the **Clear Bests** button on the Category Selection screen.

## Editing or Adding Questions

All quiz content is isolated in [data/questions.js](data/questions.js) inside the `QUIZQUAKE_CATEGORIES` array. Each question object follows this format:

```js
{
  id: 'cat-01',
  difficulty: 'Beginner', // 'Beginner' or 'Intermediate'
  question: 'Your question text here (wrap inline code in `backticks`).',
  choices: [
    'Choice 1',
    'Choice 2',
    'Choice 3',
    'Choice 4'
  ],
  correctIndex: 0, // 0-based index of the correct choice
  explanation: 'Brief explanation shown after the player answers.'
}
```
