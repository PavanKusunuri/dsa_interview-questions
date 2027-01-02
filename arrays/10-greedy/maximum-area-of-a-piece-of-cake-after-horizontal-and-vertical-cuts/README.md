# Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts

**Difficulty:** Medium · **Source:** [LeetCode 1465](https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/)

## Problem

Largest piece of a cake after all the cuts.

## Example

```text
input:  5, 4, [1, 2, 4], [1, 3]
output: 4
```

## Approach

The pieces form a grid, so multiply the **widest horizontal gap by the widest vertical gap**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
