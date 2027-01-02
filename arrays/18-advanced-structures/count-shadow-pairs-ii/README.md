# Count Shadow Pairs II

**Difficulty:** Hard · **Source:** [LeetCode 4055](https://leetcode.com/problems/count-shadow-pairs-ii/)

## Problem

Count increasing pairs with no value strictly between them in the gap.

## Example

```text
input:  [3, 1, 4, 2, 5]
output: 5
```

## Approach

**Divide and conquer**: each side turns the condition into a value window, counted by an offline sweep.

## Complexity

- Time: O(n log^2 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
