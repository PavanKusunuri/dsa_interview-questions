# Maximum Average Subarray II

**Difficulty:** Hard · **Source:** [LeetCode 644](https://leetcode.com/problems/maximum-average-subarray-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the largest average of any contiguous subarray of length at least `k`.

## Example

```text
input:  [1, 12, -5, -6, 50, 3], 4
output: 12.75
```

## Approach

**Binary search the average**: it is reachable if some long-enough subarray of `x - mid` has a non-negative sum.

## Complexity

- Time: O(n log(range / eps))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
