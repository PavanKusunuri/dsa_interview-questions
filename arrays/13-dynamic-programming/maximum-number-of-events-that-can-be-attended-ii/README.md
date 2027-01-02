# Maximum Number of Events That Can Be Attended II

**Difficulty:** Hard · **Source:** [LeetCode 1751](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/)

## Problem

Best value from at most `k` events that do not overlap.

## Example

```text
input:  [[1, 2, 4], [3, 4, 3], [2, 3, 1]], 2
output: 7
```

## Approach

Sort by start; for each event either skip it or take it and **binary search the next compatible one**.

## Complexity

- Time: O(n log n + nk)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
