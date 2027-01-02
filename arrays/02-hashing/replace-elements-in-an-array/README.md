# Replace Elements in an Array

**Difficulty:** Medium · **Source:** [LeetCode 2295](https://leetcode.com/problems/replace-elements-in-an-array/)

## Problem

Apply a series of value replacements to an array of distinct numbers.

## Example

```text
input:  [1, 2, 4, 6], [[1, 3], [4, 7], [6, 1]]
output: [3, 2, 7, 1]
```

## Approach

Map each value to its **index**, and move the entry on each replacement.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
