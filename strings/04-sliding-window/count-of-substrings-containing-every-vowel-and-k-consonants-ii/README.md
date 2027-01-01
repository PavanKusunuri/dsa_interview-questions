# All Vowels and Exactly K Consonants II

**Difficulty:** Medium · **Source:** [LeetCode 3306](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/)

## Problem

The same count for long strings.

## Example

```text
input:  "aeioqq", 1
output: 0
```

## Approach

`exactly(k) = atLeast(k) - atLeast(k + 1)`, and "at least" is monotonic, so each needs one sliding window.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
