# Number of Good Ways to Split a String

**Difficulty:** Medium · **Source:** [LeetCode 1525](https://leetcode.com/problems/number-of-good-ways-to-split-a-string/)

## Problem

Count split points where both sides have the same number of distinct letters.

## Example

```text
input:  "aacaba"
output: 2
```

## Approach

Record distinct counts for every prefix, then scan from the right counting the suffix's distinct letters and compare.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
