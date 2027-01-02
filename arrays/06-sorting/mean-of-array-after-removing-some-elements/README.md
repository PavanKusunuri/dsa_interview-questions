# Mean of Array After Removing Some Elements

**Difficulty:** Easy · **Source:** [LeetCode 1619](https://leetcode.com/problems/mean-of-array-after-removing-some-elements/)

## Problem

Average after removing the lowest and highest 5%.

## Example

```text
input:  [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3]
output: 2.0
```

## Approach

**Sort and slice** off a twentieth from each end.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
