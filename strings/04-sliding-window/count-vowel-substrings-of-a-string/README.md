# Substrings with All Five Vowels

**Difficulty:** Easy · **Source:** [LeetCode 2062](https://leetcode.com/problems/count-vowel-substrings-of-a-string/)

## Problem

Count substrings that contain only vowels and include all five.

## Example

```text
input:  "aeiouu"
output: 2
```

## Approach

For each end, valid starts lie after the last consonant and no later than the **oldest** of the five most recent vowel positions.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
