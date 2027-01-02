# Subarray With Elements Greater Than Varying Threshold

**Difficulty:** Hard · **Source:** [LeetCode 2334](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/)

## Problem

Find a length `k` with a subarray whose elements all exceed `threshold / k`.

## Example

```text
input:  [1, 3, 4, 3, 1], 6
output: 3   (other answers may also be valid)
```

## Approach

For each element as the minimum, a **monotonic stack** gives the widest window; test `value * width > threshold`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
