# Sum of Remoteness of All Cells

**Difficulty:** Medium · **Source:** [LeetCode 2852](https://leetcode.com/problems/sum-of-remoteness-of-all-cells/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The remoteness of a free cell is the total value of free cells unreachable from it (`-1` is blocked). Return the sum over all cells.

## Example

```text
input:  [[-1, 1, -1], [5, -1, 4], [-1, 3, -1]]
output: 39
```

## Approach

Find **component sizes and sums**; each component contributes `size * (total - sum)`.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
