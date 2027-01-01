# Longest Substring with Even Vowel Counts

**Difficulty:** Medium · **Source:** [LeetCode 1371](https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/)

## Problem

Find the longest substring in which every vowel appears an even number of times.

## Example

```text
input:  "eleetminicoworoep"
output: 13
```

## Approach

Keep a 5-bit **parity mask** of vowel counts. A substring has all-even vowels exactly when the mask is the same before and after it. So remember the first index of every mask.

## Complexity

- Time: O(n)
- Space: O(32)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
