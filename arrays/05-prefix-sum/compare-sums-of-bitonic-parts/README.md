# Compare Sums of Bitonic Parts

**Difficulty:** Medium · **Source:** [LeetCode 3909](https://leetcode.com/problems/compare-sums-of-bitonic-parts/)

## Problem

Which side of a bitonic array has the larger sum?

## Example

```text
input:  [1, 3, 2, 1]
output: 1
```

## Approach

**Sum both sides** of the peak, counting the peak in each.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
