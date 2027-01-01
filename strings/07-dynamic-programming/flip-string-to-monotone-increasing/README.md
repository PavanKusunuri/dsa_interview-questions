# Flip String to Monotone Increasing

**Difficulty:** Medium · **Source:** [LeetCode 926](https://leetcode.com/problems/flip-string-to-monotone-increasing/)

## Problem

Make a binary string into zeros followed by ones with the fewest flips.

## Example

```text
input:  "00110"
output: 1
```

## Approach

Scan once, tracking ones seen. At a `0`, either flip it to `1`, or flip all earlier ones to `0`: `flips = min(flips + 1, ones)`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
