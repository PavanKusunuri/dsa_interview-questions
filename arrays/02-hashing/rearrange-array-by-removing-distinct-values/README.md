# Rearrange Array by Removing Distinct Values

**Difficulty:** Easy · **Source:** [LeetCode 4065](https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/)

## Problem

Take one copy of every distinct value, in ascending order, until empty.

## Example

```text
input:  [3, 1, 3, 2, 1, 3]
output: [1, 2, 3, 1, 3, 3]
```

## Approach

Sort by **(which copy it is, value)**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
