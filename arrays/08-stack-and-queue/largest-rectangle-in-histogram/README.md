# Largest Rectangle in Histogram

**Difficulty:** Hard · **Source:** [LeetCode 84](https://leetcode.com/problems/largest-rectangle-in-histogram/)

## Problem

Largest rectangle that fits in a histogram.

## Example

```text
input:  [2, 1, 5, 6, 2, 3]
output: 10
```

## Approach

Keep an **increasing stack**. When a lower bar arrives, each popped bar's rectangle spans from the new stack top to here.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
