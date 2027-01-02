# Maximum Product After K Increments

**Difficulty:** Medium · **Source:** [LeetCode 2233](https://leetcode.com/problems/maximum-product-after-k-increments/)

## Problem

Largest product after at most `k` increments.

## Example

```text
input:  [0, 4], 5
output: 20
```

## Approach

Always increment the **smallest value**, using a min-heap.

## Complexity

- Time: O((n + k) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
