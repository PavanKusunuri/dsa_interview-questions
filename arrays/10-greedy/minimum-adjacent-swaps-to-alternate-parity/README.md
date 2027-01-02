# Minimum Adjacent Swaps to Alternate Parity

**Difficulty:** Medium · **Source:** [LeetCode 3587](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/)

## Problem

Fewest adjacent swaps so parities alternate.

## Example

```text
input:  [2, 4, 6, 5, 7]
output: 3
```

## Approach

Match the even numbers, in order, to the **even or the odd slots** and sum the distances.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
