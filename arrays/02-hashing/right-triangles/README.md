# Right Triangles

**Difficulty:** Medium · **Source:** [LeetCode 3128](https://leetcode.com/problems/right-triangles/)

## Problem

Count right triangles formed by three ones.

## Example

```text
input:  [[0, 1, 0], [0, 1, 1], [0, 1, 0]]
output: 2
```

## Approach

For each corner cell multiply the **other ones in its row and column**.

## Complexity

- Time: O(mn)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
