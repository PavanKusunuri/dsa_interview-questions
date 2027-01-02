# Minimize Manhattan Distances

**Difficulty:** Hard · **Source:** [LeetCode 3102](https://leetcode.com/problems/minimize-manhattan-distances/)

## Problem

Smallest possible maximum Manhattan distance after removing one point.

## Example

```text
input:  [[3, 10], [5, 15], [10, 2], [4, 4]]
output: 12
```

## Approach

Rotate to **`x + y` and `x - y`**; only an extreme point is worth removing.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
