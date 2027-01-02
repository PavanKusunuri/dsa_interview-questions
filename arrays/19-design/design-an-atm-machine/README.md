# Design an ATM Machine

**Difficulty:** Medium · **Source:** [LeetCode 2241](https://leetcode.com/problems/design-an-atm-machine/)

## Problem

A cash machine that always pays with the largest notes first.

## Example

```text
operations: ["ATM", "deposit", "withdraw", "deposit", "withdraw", "withdraw"]
arguments:  [[], [[0, 0, 1, 2, 1]], [600], [[0, 1, 0, 1, 1]], [600], [550]]
results:    [null, null, [0, 0, 1, 0, 1], null, [-1], [0, 1, 0, 0, 1]]
```

## Approach

**Greedy from the largest note**; commit only if the amount reaches zero.

## Complexity

- Time: O(1) per call
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
