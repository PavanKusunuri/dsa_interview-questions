# Make Array Non-decreasing or Non-increasing

**Difficulty:** Hard · **Source:** [LeetCode 2263](https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the least total change needed to make the array non-decreasing or non-increasing.

## Example

```text
input:  [3, 2, 4, 5, 0]
output: 4
```

## Approach

**Slope trick** with a max-heap: when a value drops below the current top, pay the difference and lower the top. Run both directions.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
