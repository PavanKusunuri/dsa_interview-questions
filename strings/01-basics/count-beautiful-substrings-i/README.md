# Count Beautiful Substrings I

**Difficulty:** Medium · **Source:** [LeetCode 2947](https://leetcode.com/problems/count-beautiful-substrings-i/)

## Problem

Count substrings with as many vowels as consonants, where `vowels * consonants` is divisible by `k`.

## Example

```text
input:  "baeyh", 2
output: 2
```

## Approach

The length is at most 1000, so extend from every start while keeping both counts.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
