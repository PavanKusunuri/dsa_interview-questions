# Minimize the Maximum Adjacent Element Difference

**Difficulty:** Hard · **Source:** [LeetCode 3357](https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/)

## Problem

Smallest possible maximum neighbour gap when blanks take one of two values.

## Example

```text
input:  [1, 2, -1, 10, 8]
output: 4
```

## Approach

**Binary search the gap `d`**; the best two values are then `min + d` and `max - d` of the numbers beside blanks.

## Complexity

- Time: O(n log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
