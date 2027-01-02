# Sum of Matrix After Queries

**Difficulty:** Medium · **Source:** [LeetCode 2718](https://leetcode.com/problems/sum-of-matrix-after-queries/)

## Problem

Matrix total after overwriting whole rows and columns.

## Example

```text
input:  3, [[0, 0, 1], [1, 2, 2], [0, 2, 3], [1, 0, 4]]
output: 23
```

## Approach

Go through the queries **backwards**: only the latest write to a line counts.

## Complexity

- Time: O(q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
