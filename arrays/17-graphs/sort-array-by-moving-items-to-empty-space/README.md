# Sort Array by Moving Items to Empty Space

**Difficulty:** Hard · **Source:** [LeetCode 2459](https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Move items into the single empty slot (`0`) until the array is sorted with the gap first or last. Return the fewest moves.

## Example

```text
input:  [4, 2, 0, 3, 1]
output: 3
```

## Approach

Each **permutation cycle** of length L costs `L - 1` if it holds the gap, else `L + 1`; try both targets.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
