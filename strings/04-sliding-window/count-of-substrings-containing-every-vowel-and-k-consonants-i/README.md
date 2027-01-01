# All Vowels and Exactly K Consonants I

**Difficulty:** Medium · **Source:** [LeetCode 3305](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/)

## Problem

Count substrings with all five vowels and exactly `k` consonants.

## Example

```text
input:  "aeioqq", 1
output: 0
```

## Approach

The input is short: extend from every start and stop when there are too many consonants.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
