# Container With Most Water

**Difficulty:** Medium · **Source:** [LeetCode 11](https://leetcode.com/problems/container-with-most-water/)

## Problem

Choose two vertical lines that hold the most water between them.

## Example

```text
input:  [1, 8, 6, 2, 5, 4, 8, 3, 7]
output: 49
```

## Approach

Start with the widest pair. The **shorter line** limits the area, and no narrower pair using it can do better, so move it inward.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
