# Maximum Value of Concatenated Binary Segments

**Difficulty:** Hard · **Source:** [LeetCode 3897](https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/)

## Problem

Largest binary value from reordering `1...10...0` segments.

## Example

```text
input:  [1, 2], [1, 0]
output: 14
```

## Approach

All-ones segments first; then **more ones first, then fewer zeros**.

## Complexity

- Time: O(n log n + L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
