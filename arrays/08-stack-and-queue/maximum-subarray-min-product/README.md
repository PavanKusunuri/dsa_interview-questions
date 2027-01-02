# Maximum Subarray Min-Product

**Difficulty:** Medium · **Source:** [LeetCode 1856](https://leetcode.com/problems/maximum-subarray-min-product/)

## Problem

Largest value of a subarray's minimum times its sum.

## Example

```text
input:  [1, 2, 3, 2]
output: 14
```

## Approach

A **monotonic stack** gives each element's widest range as minimum; prefix sums give that range's sum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
