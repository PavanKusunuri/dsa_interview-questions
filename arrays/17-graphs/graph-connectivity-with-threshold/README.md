# Graph Connectivity With Threshold

**Difficulty:** Hard · **Source:** [LeetCode 1627](https://leetcode.com/problems/graph-connectivity-with-threshold/)

## Problem

Cities are linked when they share a divisor above the threshold. Answer connectivity queries.

## Example

```text
input:  6, 2, [[1, 4], [2, 5], [3, 6]]
output: [false, false, true]
```

## Approach

For every divisor above the threshold, **union all its multiples** (a sieve).

## Complexity

- Time: O(n log n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
