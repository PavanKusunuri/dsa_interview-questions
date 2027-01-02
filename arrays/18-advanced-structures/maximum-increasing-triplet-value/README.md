# Maximum Increasing Triplet Value

**Difficulty:** Medium · **Source:** [LeetCode 3073](https://leetcode.com/problems/maximum-increasing-triplet-value/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Over `i < j < k` with `nums[i] < nums[j] < nums[k]`, return the largest `nums[i] - nums[j] + nums[k]`.

## Example

```text
input:  [5, 6, 9]
output: 8
```

## Approach

For each middle element take the **largest smaller value before** it and the **largest value after** it.

## Complexity

- Time: O(n log n) comparisons
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
