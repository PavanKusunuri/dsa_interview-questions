# Word Pattern II

**Difficulty:** Medium · **Source:** [LeetCode 291](https://leetcode.com/problems/word-pattern-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Like Word Pattern, but there are no spaces: can `s` be split so that it follows the pattern bijectively?

## Example

```text
input:  "abab", "redblueredblue"
output: true
```

## Approach

Backtrack. If the pattern letter is already mapped, `s` must continue with that word. Otherwise try every non-empty piece not used by another letter.

## Complexity

- Time: Exponential
- Space: O(p + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
