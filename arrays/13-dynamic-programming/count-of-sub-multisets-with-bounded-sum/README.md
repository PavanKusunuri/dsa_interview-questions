# Count of Sub-Multisets With Bounded Sum

**Difficulty:** Hard · **Source:** [LeetCode 2902](https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/)

## Problem

Count distinct sub-multisets with a sum in `[l, r]`.

## Example

```text
input:  [1, 2, 2, 3], 6, 6
output: 1
```

## Approach

**Bounded knapsack** per distinct value: add unlimited copies, then subtract the overshoot. Zeros multiply the count.

## Complexity

- Time: O(distinct * sum)
- Space: O(sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
