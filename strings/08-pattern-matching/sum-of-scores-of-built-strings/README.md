# Sum of Scores of Built Strings

**Difficulty:** Hard · **Source:** [LeetCode 2223](https://leetcode.com/problems/sum-of-scores-of-built-strings/)

## Problem

The score of a suffix is the length of its common prefix with `s`. Sum the scores of all suffixes.

## Example

```text
input:  "babab"
output: 9
```

## Approach

That is the sum of the **Z-function**, plus `n` for the whole string.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
