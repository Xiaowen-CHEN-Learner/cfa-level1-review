# CFA Level I review

A study app for the **February 2027 CFA Level I exam**, built on the 2027 curriculum (10 topics, 102 learning modules).

**Open it:** https://xiaowen-chen-learner.github.io/cfa-level1-review/

## How it works

1. **Each chapter is a short lesson, then questions.** A lesson has the main idea, the key points, the formulas, a worked example for calculation chapters and the usual exam traps. The questions follow straight after.
2. **Every question you miss is filed in the mistake notebook**, under the concept it tests.
3. **The notebook writes new questions on those concepts.** Calculation questions come back with new numbers; concept questions come back as new combinations of statements or as questions you have not seen. A weak spot clears after two correct answers in a row.
4. **Mixed practice** draws questions across topics in proportion to the exam weights, with an optional timed mode at 90 seconds a question.

Progress is stored in your browser only. Use *Settings → Copy my progress* (or download it as a file) to move it between your phone and your laptop. The app works offline after the first visit and can be added to a phone's home screen.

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

226 written questions, 102 statement pools that produce about 2,100 different concept questions, and 153 calculation generators that produce new numbers every time.

## Adding questions

Content lives in `data/`, one file per topic. Each module can have:

```js
qs:  [['Concept', 'Question', 'Correct answer', 'Wrong answer', 'Wrong answer', 'Explanation']],
st:  [['Concept', ['True statement', ...], [['False statement', 'Why it is false'], ...]]],
gen: [['Concept', (R, F, M) => ({ q: 'Question', a: 'answer', w: ['wrong', 'wrong'], e: ['step', 'step'] })]]
```

The correct answer is always written first; the app orders the options. Run `node tools/validate.mjs` after any change. It checks every question and runs every generator 300 times. Add `--sample qm` to print one question from each generator in a topic.

The mistake notebook can also build a request for an AI assistant and import the questions it returns.

## Notes

This is an independent study aid. The lessons and questions are original summaries written for review and are not a substitute for the official curriculum, which is the final word on what is examined. It is not affiliated with or endorsed by CFA Institute. CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.

Fonts: IBM Plex, under the SIL Open Font License (see `assets/fonts/OFL-IBM-Plex.txt`).
