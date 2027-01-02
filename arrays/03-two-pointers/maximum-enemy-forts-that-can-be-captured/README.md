# Maximum Enemy Forts That Can Be Captured

**Difficulty:** Easy · **Source:** [LeetCode 2511](https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/)

## Problem

Most enemy forts captured moving from your fort to an empty spot.

## Example

```text
input:  [1, 0, 0, -1, 0, 0, 0, 0, 1]
output: 4
```

## Approach

Look at **consecutive non-zero entries** of opposite sign; the zeros between them are captured.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
