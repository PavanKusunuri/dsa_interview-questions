# Vowel Removal Game

**Difficulty:** Medium · **Source:** [LeetCode 3227](https://leetcode.com/problems/vowels-game-in-a-string/)

## Problem

Alice removes a substring with an odd number of vowels, Bob one with an even number. Who wins?

## Example

```text
input:  "leetcoder"
output: true
```

## Approach

With at least one vowel Alice wins: she can take everything, or leave Bob a position with no reply. With none she cannot move.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
