# Zangola question-bank audit

## Baseline audit (2027-01-02)

- 12 categories.
- 100 questions in the current source bank.
- No exact duplicate prompts found by normalized-text comparison.
- No repeated answers found inside an individual question.
- Every question has 5–8 answers.
- Every answer has an integer, non-negative point value.
- Every question's point values total 100.

## What this audit does not prove

These checks are structural. They do not prove that a question is culturally representative, that answer rankings match a real population, or that a score is based on a real survey. The current values are curated game values. Do not describe them as results from 100 respondents.

## Rules for future additions

1. Keep AI-generated content in a draft state until a human reviewer approves it.
2. For factual prompts, record a reliable source URL, source title, verification date, and a short explanation.
3. For survey-style prompts, record the survey population, sample size, collection date, method, and raw/aggregated result source. If those do not exist, label the points as curated game values.
4. Check Sorani spelling, ambiguity, answer overlap, duplicate prompts, and cultural neutrality.
5. Never silently overwrite the original bank; retain a reviewed change history.
