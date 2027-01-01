# Original Typed String I

**Difficulty:** Easy · **Source:** [LeetCode 3330](https://leetcode.com/problems/find-the-original-typed-string-i/)

## Problem

At most one key was held too long once. How many originals are possible?

## Example

```text
input:  "abbcccc"
output: 5
```

## Approach

Either nothing was held, or one run was shortened: one option per **repeated neighbour**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
