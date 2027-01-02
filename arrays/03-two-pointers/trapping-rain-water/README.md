# Trapping Rain Water

**Difficulty:** Hard · **Source:** [LeetCode 42](https://leetcode.com/problems/trapping-rain-water/)

## Problem

How much rain water is trapped between the bars?

## Example

```text
input:  [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
output: 6
```

## Approach

Water above a bar is `min(tallest left, tallest right) - height`. Advance from the **lower side**, whose own running maximum is then the limit.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
