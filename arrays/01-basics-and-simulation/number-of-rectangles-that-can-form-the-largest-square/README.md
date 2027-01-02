# Number Of Rectangles That Can Form The Largest Square

**Difficulty:** Easy · **Source:** [LeetCode 1725](https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/)

## Problem

Count rectangles that yield the largest possible square.

## Example

```text
input:  [[5, 8], [3, 9], [5, 12], [16, 5]]
output: 3
```

## Approach

Each rectangle gives its **shorter side**; count the maximum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
