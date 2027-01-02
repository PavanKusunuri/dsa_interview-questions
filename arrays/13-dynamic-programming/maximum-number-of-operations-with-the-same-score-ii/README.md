# Maximum Number of Operations With the Same Score II

**Difficulty:** Medium · **Source:** [LeetCode 3040](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/)

## Problem

Most removals of two end elements, all with the same sum.

## Example

```text
input:  [3, 2, 1, 2, 3, 4]
output: 3
```

## Approach

The first move allows only **three sums**; run an interval DP for each.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
