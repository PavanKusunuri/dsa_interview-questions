# Maximum Score of Non-overlapping Intervals

**Difficulty:** Hard · **Source:** [LeetCode 3414](https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/)

## Problem

Best total weight from at most four disjoint intervals, smallest index list on ties.

## Example

```text
input:  [[1, 3, 2], [4, 5, 2], [1, 5, 5], [6, 9, 3], [6, 7, 1], [8, 9, 1]]
output: [2, 3]
```

## Approach

Sort by right end; DP over the count, comparing **(negated score, sorted indices)**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
