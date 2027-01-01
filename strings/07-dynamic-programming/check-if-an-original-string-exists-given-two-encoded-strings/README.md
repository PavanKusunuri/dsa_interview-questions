# Could Two Encodings Share an Original?

**Difficulty:** Hard · **Source:** [LeetCode 2060](https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/)

## Problem

In each string a number stands for that many unknown letters. Can both come from one original string?

## Example

```text
input:  "internationalization", "i18n"
output: true
```

## Approach

DP over `(i, j, diff)`, where `diff` is how many unknown letters one side is **ahead** by. Digit runs change `diff`; letters consume it or must match.

## Complexity

- Time: O(n * m * D), `D` the range of `diff` (about 2000)
- Space: O(n * m * D)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
