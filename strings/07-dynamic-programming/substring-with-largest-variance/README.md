# Substring With Largest Variance

**Difficulty:** Hard · **Source:** [LeetCode 2272](https://leetcode.com/problems/substring-with-largest-variance/)

## Problem

Variance is the largest difference between the counts of any two characters present in a substring. Maximise it.

## Example

```text
input:  "aababbb"
output: 3
```

## Approach

Fix an ordered pair `(a, b)` and run **Kadane** with `a = +1`, `b = -1`, requiring at least one `b`. Keep two values: the best sum of any substring ending here, and the best one that already contains a `b`.

## Complexity

- Time: O(26^2 * n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
