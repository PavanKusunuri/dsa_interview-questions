# Max Number of Unique Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1593](https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/)

## Problem

Split `s` into as many pieces as possible with all pieces different.

## Example

```text
input:  "ababccc"
output: 5
```

## Approach

Backtrack over the next piece, keeping a set of used pieces. Prune when even one-character pieces for the remainder cannot beat the best.

## Complexity

- Time: O(n * 2^n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
