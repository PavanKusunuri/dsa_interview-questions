# Minimize OR of Remaining Elements Using Operations

**Difficulty:** Hard · **Source:** [LeetCode 3022](https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/)

## Problem

Smallest OR after at most `k` AND-merges of neighbours.

## Example

```text
input:  [3, 5, 3, 2, 7], 2
output: 3
```

## Approach

Try to clear **bits from high to low**, counting the merges needed to zero every piece on the tried bits.

## Complexity

- Time: O(30n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
