# Maximum Number of Consecutive Values You Can Make

**Difficulty:** Medium · **Source:** [LeetCode 1798](https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/)

## Problem

How many consecutive sums starting at 0 can the coins make?

## Example

```text
input:  [1, 3]
output: 2
```

## Approach

Sorted, a coin extends the range `[0, reach)` only if it is **at most `reach`**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
