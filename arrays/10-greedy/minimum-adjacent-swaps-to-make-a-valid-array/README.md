# Minimum Adjacent Swaps to Make a Valid Array

**Difficulty:** Medium · **Source:** [LeetCode 2340](https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Using adjacent swaps, put a smallest value first and a largest value last. Return the fewest swaps.

## Example

```text
input:  [3, 4, 5, 5, 3, 1]
output: 6
```

## Approach

Move the **leftmost minimum and rightmost maximum**; subtract one if they cross.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
