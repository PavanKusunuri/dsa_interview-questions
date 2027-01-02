# Max Value of Equation

**Difficulty:** Hard · **Source:** [LeetCode 1499](https://leetcode.com/problems/max-value-of-equation/)

## Problem

Maximise `y_i + y_j + |x_i - x_j|` over points at most `k` apart in x.

## Example

```text
input:  [[1, 3], [2, 0], [5, 10], [6, -10]], 1
output: 4
```

## Approach

It equals `(y_i - x_i) + (y_j + x_j)`: keep a **monotonic deque of the best `y - x`** in range.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
