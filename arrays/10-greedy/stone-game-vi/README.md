# Stone Game VI

**Difficulty:** Medium · **Source:** [LeetCode 1686](https://leetcode.com/problems/stone-game-vi/)

## Problem

Two players value stones differently. Who ends with more?

## Example

```text
input:  [1, 3], [2, 1]
output: 1
```

## Approach

Taking a stone gains your value and **denies the opponent theirs**, so take in order of the sum.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
