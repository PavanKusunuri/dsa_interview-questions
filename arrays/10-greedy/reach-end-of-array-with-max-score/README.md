# Reach End of Array With Max Score

**Difficulty:** Medium · **Source:** [LeetCode 3282](https://leetcode.com/problems/reach-end-of-array-with-max-score/)

## Problem

Best score jumping right, each jump scoring distance times the starting value.

## Example

```text
input:  [1, 3, 1, 5]
output: 7
```

## Approach

Each unit step is best paid at the **largest value seen so far**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
