# Remove Elements by Type and Color

**Difficulty:** Medium · **Source:** [LeetCode 4103](https://leetcode.com/problems/remove-elements-by-type-and-color/)

## Problem

Can everything be removed in groups of equal neighbours?

## Example

```text
input:  [0, 1, 1, 0], [5, 3, 3, 5], [2, 2]
output: true
```

## Approach

Removal order never matters, so a **stack of runs** pops each group as soon as it is full.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
