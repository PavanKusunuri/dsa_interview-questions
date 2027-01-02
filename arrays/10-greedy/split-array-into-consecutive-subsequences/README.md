# Split Array into Consecutive Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 659](https://leetcode.com/problems/split-array-into-consecutive-subsequences/)

## Problem

Can a sorted array be split into runs of consecutive values, each of length 3 or more?

## Example

```text
input:  [1, 2, 3, 3, 4, 5]
output: true
```

## Approach

For each value, **extend an existing run** if one ends just below it; otherwise start a new run of three.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
