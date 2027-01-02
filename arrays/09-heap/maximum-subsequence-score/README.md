# Maximum Subsequence Score

**Difficulty:** Medium · **Source:** [LeetCode 2542](https://leetcode.com/problems/maximum-subsequence-score/)

## Problem

Choose `k` indices maximising (sum of one array) times (minimum of the other).

## Example

```text
input:  [1, 3, 3, 2], [2, 1, 3, 4], 3
output: 12
```

## Approach

Sort by the multiplier descending; keep the **`k` largest values** in a min-heap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
