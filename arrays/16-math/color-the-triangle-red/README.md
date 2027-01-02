# Color the Triangle Red

**Difficulty:** Hard · **Source:** [LeetCode 2647](https://leetcode.com/problems/color-the-triangle-red/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A triangle of side `n` is split into unit triangles; row `i` has `2i - 1` of them. A white triangle with two red neighbours turns red. Return a smallest set of `[row, position]` to paint so all turn red.

## Example

```text
input:  1
output: [[[1, 1]]]
```

## Approach

The perimeter argument gives a lower bound of `ceil(n(n+3)/4)`, met by a **pattern repeating every four rows** from the bottom.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
