# Number of Adjacent Elements With the Same Color

**Difficulty:** Medium · **Source:** [LeetCode 2672](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/)

## Problem

After each recolouring, the number of adjacent equal-coloured pairs.

## Example

```text
input:  4, [[0, 2], [1, 2], [3, 1], [1, 1], [2, 1]]
output: [0, 1, 1, 0, 2]
```

## Approach

Only the **two pairs around the changed cell** can change.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
