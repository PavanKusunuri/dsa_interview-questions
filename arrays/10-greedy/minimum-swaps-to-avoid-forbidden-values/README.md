# Minimum Swaps to Avoid Forbidden Values

**Difficulty:** Hard · **Source:** [LeetCode 3785](https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/)

## Problem

Fewest swaps so no element sits on its forbidden value.

## Example

```text
input:  [1, 2, 3], [3, 2, 1]
output: 1
```

## Approach

Bad positions pair up unless one value dominates: **max(largest group, half the bad ones)**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
