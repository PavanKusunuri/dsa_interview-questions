# Longest Palindromic Substring

**Difficulty:** Medium · **Source:** [LeetCode 5](https://leetcode.com/problems/longest-palindromic-substring/)

## Problem

Return the longest substring of `s` that is a palindrome.

## Example

```text
input:  "babad"
output: "bab"   (other answers are also valid)
```

## Approach

**Expand around the centre.** There are `2n - 1` centres (each character and each gap). Grow outward while the two ends match, keeping the longest span.

[Manacher's algorithm](../manachers-algorithm/README.md) does this in O(n), but expanding is the expected interview answer.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
