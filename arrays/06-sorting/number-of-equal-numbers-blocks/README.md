# Number of Equal Numbers Blocks

**Difficulty:** Medium · **Source:** [LeetCode 2936](https://leetcode.com/problems/number-of-equal-numbers-blocks/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Equal values in a huge array are contiguous. Using only `at(i)` and `size()`, count the blocks.

## Example

```text
input:  [3, 3, 3, 3, 3]
output: 1
```

## Approach

**Divide and conquer**: a range with equal ends is one block.

## Complexity

- Time: O(b log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
