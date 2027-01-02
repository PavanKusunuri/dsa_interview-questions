# Score After Flipping Matrix

**Difficulty:** Medium · **Source:** [LeetCode 861](https://leetcode.com/problems/score-after-flipping-matrix/)

## Problem

Toggle rows and columns of a binary grid to maximise the sum of the row values.

## Example

```text
input:  [[0, 0, 1, 1], [1, 0, 1, 0], [1, 1, 0, 0]]
output: 39
```

## Approach

Make every **leading bit one**, then flip each other column if that gives more ones.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
