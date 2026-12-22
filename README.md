# CFA Level I review

A study app for the **February 2027 CFA Level I exam**, built on the 2027 curriculum (10 topics, 102 learning modules).

**Open it:** https://xiaowen-chen-learner.github.io/cfa-level1-review/

## How it works

- **Usernames** come first. The app opens by asking for one, and each username keeps its own progress, mistakes, bookmarks, imported questions, exam date and appearance, so people who share a browser never overwrite one another. Today shows whose record is open, with a link to switch. Settings renames or removes a username. There is no password and nothing leaves the device: a username only keeps study records apart in one browser.
- **Today** resumes an unfinished set or the last unfinished chapter you opened. The study plan uses the date in Settings and reserves the final two weeks for review. A 10-question light exercise starts from here in one tap.
- **Chapters** searches the lessons, key ideas, formulas and exam traps. A chapter counts as complete when you finish its quiz.
- **Formulas** brings together 202 formula and reference entries and seven ethics standards. Search by topic, bookmark individual entries, or hide answers and reveal them one at a time.
- **Mistakes** records incorrect answers and “I don’t know” answers by concept. Two consecutive correct answers on that same concept clear a weak spot. A drill can use another draw from a calculation generator, a different statement combination or a matching written question.
- **Practice** starts with the **light exercise**: 10 concept questions with the explanation after each one, no calculations and no timer. It draws from the chapters you have opened once there are five of them, and from all chapters before that. Below it, mixed practice offers sets of 10, 30 or 90 questions across all chapters, opened chapters, either exam session or one topic. It uses midpoint topic weights and shows the available question count before you begin. A timed set gives you 90 seconds per question on a shared clock. The clock keeps running when you leave. Flag questions and revisit blanks before submitting. Unanswered questions lower the set score and can be retried separately. Only attempted questions affect topic accuracy and the mistake notebook.
- **I don’t know** is a fourth choice under every question. In a study set it shows the answer and explanation straight away and files the question in the mistake notebook. In a timed set it marks the question, which is filed when you submit unless you replace the mark with an answer. Either way it counts as a miss for that concept.
- **Reveal detailed explanation** appears under every question once its answer is shown: after you answer in a study set, and in the review after a timed set and in the mistake notebook. It opens a fuller walk-through: why each of the other choices is wrong, then the part of the chapter’s lesson the question draws on (the key ideas, formulas and exam traps that match it, and the lesson’s worked example when a calculation resembles it), with a link to the full lesson.

Progress is stored in this browser, one record per username. In Settings, copy or download progress to transfer your study record and bookmarks. An in-progress set stays on the original device. Restoring a backup replaces the destination record after validation and confirmation. An “I don’t know” answer is saved with `idk: 1` and a wrong choice in `p` as a stand-in, so backups stay readable by earlier versions of the app. The app works offline once Settings confirms the files have been saved. The first username uses the storage keys the app has always used (`cfa27.state` and `cfa27.session`), so progress saved before usernames existed carries over to it. Later usernames use `cfa27.state.2`, `cfa27.session.2` and so on, and the list itself is in `cfa27.users`.

See the [CFA Institute Level I exam guide](https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam) for the official session format and 2027 topic weights.

## What is in it

| Topic | Exam weight | Modules |
|---|---|---|
| Quantitative Methods | 11–14% | 11 |
| Economics | 6–9% | 8 |
| Corporate Finance | 6–9% | 7 |
| Financial Statement Analysis | 11–14% | 12 |
| Equities | 11–14% | 12 |
| Fixed Income | 11–14% | 19 |
| Derivatives and Risk Management | 6–9% | 10 |
| Alternative Investments | 6–9% | 7 |
| Portfolio Construction | 8–12% | 6 |
| Ethical and Professional Standards | 10–15% | 10 |

226 written questions, each with a reason for both of its wrong answers, 102 statement pools that produce about 2,100 different concept questions, and 153 calculation generators that produce new numbers every time.

## Adding questions

Content lives in `data/`, one file per topic. Each module can have:

```js
qs:  [['Concept', 'Question', 'Correct answer', 'Wrong answer', 'Wrong answer', 'Explanation',
       ['Why the first wrong answer is wrong', 'Why the second is']]],
st:  [['Concept', ['True statement', ...], [['False statement', 'Why it is false'], ...]]],
gen: [['Concept', (R, F, M) => ({ q: 'Question', a: 'answer', w: ['wrong', 'wrong'], e: ['step', 'step'] })]]
```

The correct answer is always written first; the app orders the options. The two reasons at the end of a written question feed its detailed explanation. The rest of that explanation is chosen from the chapter’s own lesson by the words it shares with the question, so a new question needs nothing more. Run `node tools/validate.mjs` after any change. It checks every question and its reasons, runs every generator 300 times and builds a detailed explanation for every kind of question. Add `--sample qm` to print one question from each generator in a topic.

To check question selection, progress compatibility, timed review and grading, run the dependency-free tests.

```sh
node tools/test-engine.mjs
node tools/test-progress.mjs
node tools/test-study.mjs
```

The mistake notebook can also build a request for an AI assistant and import the questions it returns.

## Notes

This is an independent study aid. The lessons and questions are original summaries written for review and are not a substitute for the official curriculum, which is the final word on what is examined. It is not affiliated with or endorsed by CFA Institute. CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.

Fonts: IBM Plex, under the SIL Open Font License (see `assets/fonts/OFL-IBM-Plex.txt`).
