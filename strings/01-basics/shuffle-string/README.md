# Shuffle String

**Difficulty:** Easy · **Source:** [LeetCode 1528](https://leetcode.com/problems/shuffle-string/)

## Problem

The character at position `i` of `s` belongs at position `indices[i]`. Rebuild the string.

## Example

```text
input:  "codeleet", [4, 5, 6, 7, 0, 2, 1, 3]
output: "leetcode"
```

## Approach

Write each character straight into its target slot of a result array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
