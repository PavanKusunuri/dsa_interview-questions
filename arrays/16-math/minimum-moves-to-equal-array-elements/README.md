# Minimum Moves to Equal Array Elements

**Difficulty:** Medium · **Source:** [LeetCode 453](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/)

## Problem

Moves to make all equal, each move adding one to all elements but one.

## Example

```text
input:  [1, 2, 3]
output: 3
```

## Approach

Relatively, a move **lowers one element by one**, so sum the gaps to the minimum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
