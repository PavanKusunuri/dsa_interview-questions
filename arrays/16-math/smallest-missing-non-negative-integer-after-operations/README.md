# Smallest Missing Non-negative Integer After Operations

**Difficulty:** Medium · **Source:** [LeetCode 2598](https://leetcode.com/problems/smallest-missing-non-negative-integer-after-operations/)

## Problem

Largest MEX reachable by adding or subtracting `value` any number of times.

## Example

```text
input:  [1, -10, 7, 13, 6, 8], 5
output: 4
```

## Approach

Only **remainders mod `value`** matter; hand them out to 0, 1, 2, ... until one runs dry.

## Complexity

- Time: O(n + value)
- Space: O(value)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
