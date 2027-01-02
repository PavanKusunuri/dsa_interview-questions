# Maximum Size of a Set After Removals

**Difficulty:** Medium · **Source:** [LeetCode 3002](https://leetcode.com/problems/maximum-size-of-a-set-after-removals/)

## Problem

Most distinct values left after removing half of each array.

## Example

```text
input:  [1, 2, 1, 2], [1, 1, 1, 1]
output: 2
```

## Approach

Keep **values unique to each array** first, then fill spare slots with shared values.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
