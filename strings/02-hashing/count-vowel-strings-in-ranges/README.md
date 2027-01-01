# Vowel-Bounded Words in Ranges

**Difficulty:** Medium · **Source:** [LeetCode 2559](https://leetcode.com/problems/count-vowel-strings-in-ranges/)

## Problem

For each query range, count words that start and end with a vowel.

## Example

```text
input:  ["aba", "bcb", "ece", "aa", "e"], [[0, 2], [1, 4], [1, 1]]
output: [2, 3, 0]
```

## Approach

**Prefix sums** answer each query in O(1).

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
