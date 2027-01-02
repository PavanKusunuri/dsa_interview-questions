# Find the Count of Monotonic Pairs I

**Difficulty:** Hard · **Source:** [LeetCode 3250](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/)

## Problem

Count ways to split each value into a rising part and a falling part (small values).

## Example

```text
input:  [2, 3, 2]
output: 4
```

## Approach

The first part must rise by **at least the increase of `nums`**: prefix-sum DP over its value.

## Complexity

- Time: O(n * max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
