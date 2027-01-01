# Best Score Moving Ones Left

**Difficulty:** Medium · **Source:** [LeetCode 3781](https://leetcode.com/problems/maximum-score-after-binary-swaps/)

## Problem

A `1` may swap left past `0`s. Score the values under the `1`s; maximise it.

## Example

```text
input:  [2, 1, 5, 2, 3], "01010"
output: 7
```

## Approach

Each `1` can take any unclaimed position **at or before** its own, so take the largest available value with a max-heap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
