# Maximum Total Reward Using Operations II

**Difficulty:** Hard · **Source:** [LeetCode 3181](https://leetcode.com/problems/maximum-total-reward-using-operations-ii/)

## Problem

Largest total reward when each pick must exceed the current total (large values).

## Example

```text
input:  [1, 1, 3, 3]
output: 4
```

## Approach

The same **bitset** recurrence: shift the totals below `v` up by `v`.

## Complexity

- Time: O(n * max / 64)
- Space: O(max / 64)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
