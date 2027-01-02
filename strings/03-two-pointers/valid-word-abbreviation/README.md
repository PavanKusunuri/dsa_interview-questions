# Valid Word Abbreviation

**Difficulty:** Easy · **Source:** [LeetCode 408](https://leetcode.com/problems/valid-word-abbreviation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In an abbreviation, a number replaces that many letters (no leading zeros). Does `abbr` match `word`?

## Example

```text
input:  "internationalization", "i12iz4n"
output: true
```

## Approach

Walk both. Digits accumulate a skip length; a letter first applies the skip, then must match.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
