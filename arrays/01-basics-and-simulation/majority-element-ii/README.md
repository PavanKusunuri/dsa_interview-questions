# Majority Element II

**Difficulty:** Medium · **Source:** [LeetCode 229](https://leetcode.com/problems/majority-element-ii/)

## Problem

Find all values occurring more than `n / 3` times.

## Example

```text
input:  [3, 2, 3]
output: [3]
```

## Approach

At most two can qualify, so run **Boyer-Moore with two candidates**, then verify their counts.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
