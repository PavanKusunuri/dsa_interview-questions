# Find the Count of Monotonic Pairs II

**Difficulty:** Hard · **Source:** [LeetCode 3251](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/)

## Problem

Count ways to split each value into a rising part and a falling part (large values).

## Example

```text
input:  [2, 3, 2]
output: 4
```

## Approach

Same **prefix-sum DP**, which is already linear in the value range.

## Complexity

- Time: O(n * max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
