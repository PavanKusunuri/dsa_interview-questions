# Maximum Total Reward Using Operations I

**Difficulty:** Medium · **Source:** [LeetCode 3180](https://leetcode.com/problems/maximum-total-reward-using-operations-i/)

## Problem

Largest total reward when each pick must exceed the current total (small values).

## Example

```text
input:  [1, 1, 3, 3]
output: 4
```

## Approach

**Bitset DP** over totals, processing values in increasing order.

## Complexity

- Time: O(n * max / 64)
- Space: O(max / 64)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
