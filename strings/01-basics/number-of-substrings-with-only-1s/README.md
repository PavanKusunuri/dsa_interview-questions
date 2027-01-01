# Number of Substrings With Only 1s

**Difficulty:** Medium · **Source:** [LeetCode 1513](https://leetcode.com/problems/number-of-substrings-with-only-1s/)

## Problem

Count substrings made only of `1`, modulo 1e9+7.

## Example

```text
input:  "0110111"
output: 9
```

## Approach

Each `1` ends as many substrings as the length of the current run.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
